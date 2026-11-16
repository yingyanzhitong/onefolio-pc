use crate::files::{authorize, local_path, FileAccess};
use image::{DynamicImage, ImageReader};
use onefolio_image_core::{self as core, EncodedImage};
use serde_json::{json, Value};
use std::{
    fs,
    hash::{Hash, Hasher},
    io::{BufReader, Write},
    path::{Path, PathBuf},
};
use tauri::{AppHandle, Manager, State};
use tauri_plugin_dialog::DialogExt;

pub fn decode_image(path: &Path) -> Result<DynamicImage, String> {
    core::decode(ImageReader::open(path).map_err(|e| e.to_string())?)
}

fn exif_date(path: &Path) -> String {
    let Ok(file) = fs::File::open(path) else {
        return String::new();
    };
    core::shooting_time(&mut BufReader::new(file))
}

fn image_metadata(output: &EncodedImage, name: String, shooting_time: String) -> Value {
    let mut value = json!({"name":name,"width":output.width,"height":output.height,"size":output.bytes.len(),"format":"jpeg","shootingTime":shooting_time});
    if output.compressed {
        value["compressed"] = json!(true);
    }
    value
}

fn image_value(output: EncodedImage, name: String, shooting_time: String) -> Value {
    let mut value = image_metadata(&output, name, shooting_time);
    value["buffer"] = json!(output.bytes);
    value
}

fn binary_response(
    metadata: Value,
    mut bytes: Vec<u8>,
    on_chunk: Option<tauri::ipc::Channel<tauri::ipc::Response>>,
) -> Result<tauri::ipc::Response, String> {
    let metadata = serde_json::to_vec(&metadata).map_err(|e| e.to_string())?;
    let mut payload = Vec::with_capacity(4 + metadata.len() + bytes.len());
    payload.extend_from_slice(&(metadata.len() as u32).to_le_bytes());
    payload.extend_from_slice(&metadata);
    payload.append(&mut bytes);
    if let Some(channel) = on_chunk {
        if payload.len() > 512 * 1024 {
            for chunk in payload.chunks(512 * 1024) {
                channel
                    .send(tauri::ipc::Response::new(chunk.to_vec()))
                    .map_err(|e| e.to_string())?;
            }
            return Ok(tauri::ipc::Response::new(
                json!({"binaryBytes":payload.len()}).to_string(),
            ));
        }
    }
    Ok(tauri::ipc::Response::new(payload))
}

pub fn info(path: &Path, include_buffer: bool) -> Result<Value, String> {
    let metadata = fs::metadata(path).map_err(|e| e.to_string())?;
    if metadata.len() > 256 * 1024 * 1024 {
        return Err("图片超过 256 MB。".into());
    }
    let image = decode_image(path)?;
    let mut value = json!({ "name": path.file_name().unwrap_or_default().to_string_lossy(), "width": image.width(), "height": image.height(), "size": metadata.len(), "format": path.extension().unwrap_or_default().to_string_lossy().to_ascii_lowercase(), "lastModified": metadata.modified().ok().and_then(|t| t.duration_since(std::time::UNIX_EPOCH).ok()).map(|d| d.as_millis()), "shootingTime": exif_date(path) });
    if include_buffer {
        value["buffer"] = json!(fs::read(path).map_err(|e| e.to_string())?);
    }
    Ok(value)
}

#[tauri::command]
pub async fn image_info(
    app: AppHandle,
    access: State<'_, FileAccess>,
    path: String,
    include_buffer: bool,
    on_chunk: tauri::ipc::Channel<tauri::ipc::Response>,
) -> Result<tauri::ipc::Response, String> {
    let path = authorize(&app, &access, &path)?;
    tauri::async_runtime::spawn_blocking(move || {
        let metadata = info(&path, false)?;
        if include_buffer {
            binary_response(
                metadata,
                fs::read(path).map_err(|e| e.to_string())?,
                Some(on_chunk),
            )
        } else {
            Ok(tauri::ipc::Response::new(
                serde_json::to_string(&metadata).map_err(|e| e.to_string())?,
            ))
        }
    })
    .await
    .map_err(|e| e.to_string())?
}

#[tauri::command]
pub async fn create_thumbnail(
    app: AppHandle,
    access: State<'_, FileAccess>,
    path: String,
) -> Result<String, String> {
    let path = authorize(&app, &access, &path)?;
    let directory = app
        .path()
        .app_cache_dir()
        .map_err(|e| e.to_string())?
        .join("thumbnails");
    let output = tauri::async_runtime::spawn_blocking(move || -> Result<PathBuf, String> {
        fs::create_dir_all(&directory).map_err(|e| e.to_string())?;
        let metadata = fs::metadata(&path).map_err(|e| e.to_string())?;
        let mut hash = std::collections::hash_map::DefaultHasher::new();
        path.hash(&mut hash);
        metadata.len().hash(&mut hash);
        metadata.modified().ok().hash(&mut hash);
        let output = directory.join(format!("{:x}.jpg", hash.finish()));
        if !output.exists() {
            let thumbnail = core::thumbnail(decode_image(&path)?)?;
            fs::write(&output, thumbnail.bytes).map_err(|e| e.to_string())?;
        }
        Ok(output)
    })
    .await
    .map_err(|e| e.to_string())??;
    app.asset_protocol_scope()
        .allow_file(&output)
        .map_err(|e| e.to_string())?;
    Ok(output.to_string_lossy().into_owned())
}

pub fn compress(path: &Path, target_mb: f64) -> Result<Value, String> {
    let output = core::compress(decode_image(path)?, target_mb)?;
    let name = path
        .file_stem()
        .unwrap_or_default()
        .to_string_lossy()
        .to_string()
        + ".jpg";
    Ok(image_value(output, name, exif_date(path)))
}

#[tauri::command]
pub async fn compress_image(
    app: AppHandle,
    access: State<'_, FileAccess>,
    path: String,
    target_mb: Option<f64>,
    fixed_width: Option<u32>,
    quality: Option<u8>,
    on_chunk: tauri::ipc::Channel<tauri::ipc::Response>,
) -> Result<tauri::ipc::Response, String> {
    let path = authorize(&app, &access, &path)?;
    if crate::smoke_mode() {
        println!(
            "Smoke codec received: {}",
            path.file_name().unwrap_or_default().to_string_lossy()
        );
    }
    tauri::async_runtime::spawn_blocking(move || {
        let image = decode_image(&path)?;
        let output = match target_mb {
            Some(target) => core::compress(image, target)?,
            None => {
                core::resize_for_upload(image, fixed_width.unwrap_or(2000), quality.unwrap_or(90))?
            }
        };
        let name = if output.compressed {
            path.file_stem()
                .unwrap_or_default()
                .to_string_lossy()
                .to_string()
                + ".jpg"
        } else {
            path.file_name()
                .unwrap_or_default()
                .to_string_lossy()
                .into_owned()
        };
        if crate::smoke_mode() {
            println!("Smoke codec encoded: {name} {} bytes", output.bytes.len());
        }
        binary_response(
            image_metadata(&output, name, exif_date(&path)),
            output.bytes,
            Some(on_chunk),
        )
    })
    .await
    .map_err(|e| e.to_string())?
}

#[tauri::command]
pub async fn compress_buffer(
    bytes: Vec<u8>,
    name: String,
    fixed_width: u32,
    quality: u8,
    on_chunk: tauri::ipc::Channel<tauri::ipc::Response>,
) -> Result<tauri::ipc::Response, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let output = core::resize_for_upload(core::decode_bytes(&bytes)?, fixed_width, quality)?;
        let metadata = image_metadata(
            &output,
            name,
            core::shooting_time(&mut std::io::Cursor::new(&bytes)),
        );
        binary_response(metadata, output.bytes, Some(on_chunk))
    })
    .await
    .map_err(|e| e.to_string())?
}

pub fn render_export(
    source: &Path,
    max_dimension: u32,
    quality: u8,
    watermark: Option<&Path>,
) -> Result<Vec<u8>, String> {
    let image = decode_image(source)?;
    let watermark = watermark.map(decode_image).transpose()?;
    Ok(core::render_export(image, max_dimension, quality, watermark.as_ref())?.bytes)
}

pub fn export_unique(directory: &Path, name: &str, bytes: &[u8]) -> Result<PathBuf, String> {
    let name = Path::new(name)
        .file_stem()
        .unwrap_or_default()
        .to_string_lossy();
    for i in 0..10000 {
        let filename = if i == 0 {
            format!("{name}.jpg")
        } else {
            format!("{name}-{i}.jpg")
        };
        let target = directory.join(filename);
        match fs::OpenOptions::new()
            .write(true)
            .create_new(true)
            .open(&target)
        {
            Ok(mut file) => {
                if let Err(error) = file.write_all(bytes) {
                    let _ = fs::remove_file(&target);
                    return Err(error.to_string());
                }
                return Ok(target);
            }
            Err(error) if error.kind() == std::io::ErrorKind::AlreadyExists => continue,
            Err(error) => return Err(error.to_string()),
        }
    }
    Err("同名文件过多，请选择其他导出目录。".into())
}

#[tauri::command]
pub async fn export_images(
    app: AppHandle,
    access: State<'_, FileAccess>,
    paths: Vec<String>,
    max_dimension: u32,
    quality: u8,
    watermark_path: Option<String>,
) -> Result<Value, String> {
    if paths.is_empty() {
        return Err("请先选择图片。".into());
    }
    if !(128..=18000).contains(&max_dimension) || !(1..=100).contains(&quality) {
        return Err("导出尺寸或质量不在有效范围内。".into());
    }
    let sources: Vec<PathBuf> = paths
        .iter()
        .map(|path| authorize(&app, &access, path))
        .collect::<Result<_, _>>()?;
    let watermark = watermark_path
        .as_ref()
        .map(|path| authorize(&app, &access, path))
        .transpose()?;
    let Some(folder) = app
        .dialog()
        .file()
        .set_title("导出图片到文件夹")
        .blocking_pick_folder()
    else {
        return Ok(json!({"canceled":true,"exported":0,"failed":[]}));
    };
    let directory = local_path(folder)?;
    tauri::async_runtime::spawn_blocking(move || -> Result<Value, String> {
        let mut exported = 0;
        let mut failed = Vec::new();
        let mut outputs = Vec::new();
        for source in sources {
            let result = render_export(&source, max_dimension, quality, watermark.as_deref())
                .and_then(|bytes| {
                    export_unique(
                        &directory,
                        &source.file_stem().unwrap_or_default().to_string_lossy(),
                        &bytes,
                    )
                });
            match result {
                Ok(path) => {
                    exported += 1;
                    outputs.push(path.to_string_lossy().into_owned());
                }
                Err(error) => failed.push(format!(
                    "{}：{}",
                    source.file_name().unwrap_or_default().to_string_lossy(),
                    error
                )),
            }
        }
        Ok(json!({"canceled":false,"exported":exported,"failed":failed,"outputs":outputs}))
    })
    .await
    .map_err(|e| e.to_string())?
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn binary_reply_preserves_utf8_metadata_and_image_bytes() {
        use tauri::ipc::{InvokeResponseBody, IpcResponse};
        let metadata = json!({"name":"照片.jpg","width":320,"height":240,"size":4});
        let response =
            binary_response(metadata.clone(), vec![0xff, 0xd8, 0xff, 0xd9], None).unwrap();
        let InvokeResponseBody::Raw(bytes) = response.body().unwrap() else {
            panic!("图片应通过二进制返回");
        };
        let length = u32::from_le_bytes(bytes[..4].try_into().unwrap()) as usize;
        assert_eq!(
            serde_json::from_slice::<Value>(&bytes[4..4 + length]).unwrap(),
            metadata
        );
        assert_eq!(&bytes[4 + length..], &[0xff, 0xd8, 0xff, 0xd9]);
    }
    #[test]
    fn large_binary_reply_streams_bounded_chunks_in_order() {
        use std::sync::{Arc, Mutex};
        use tauri::ipc::{InvokeResponseBody, IpcResponse};
        let received = Arc::new(Mutex::new(Vec::new()));
        let lengths = Arc::new(Mutex::new(Vec::new()));
        let received_copy = received.clone();
        let lengths_copy = lengths.clone();
        let channel = tauri::ipc::Channel::new(move |body| {
            let InvokeResponseBody::Raw(bytes) = body else {
                panic!("分块应使用二进制");
            };
            lengths_copy.lock().unwrap().push(bytes.len());
            received_copy.lock().unwrap().extend_from_slice(&bytes);
            Ok(())
        });
        let original = vec![17; 1024 * 1024 + 37];
        let metadata = json!({"name":"分块.jpg","size":original.len()});
        let response = binary_response(metadata.clone(), original.clone(), Some(channel)).unwrap();
        let InvokeResponseBody::Json(manifest) = response.body().unwrap() else {
            panic!("应返回长度清单");
        };
        let received = received.lock().unwrap();
        assert_eq!(
            serde_json::from_str::<Value>(&manifest).unwrap()["binaryBytes"],
            json!(received.len())
        );
        assert_eq!(lengths.lock().unwrap().len(), 3);
        assert!(lengths
            .lock()
            .unwrap()
            .iter()
            .all(|length| *length <= 512 * 1024));
        let length = u32::from_le_bytes(received[..4].try_into().unwrap()) as usize;
        assert_eq!(
            serde_json::from_slice::<Value>(&received[4..4 + length]).unwrap(),
            metadata
        );
        assert_eq!(&received[4 + length..], original.as_slice());
    }
    #[test]
    fn export_resizes_watermarks_and_never_overwrites() {
        let dir = tempfile::tempdir().unwrap();
        let source = dir.path().join("source.png");
        let mark = dir.path().join("mark.png");
        image::RgbaImage::from_pixel(640, 480, image::Rgba([40, 80, 120, 255]))
            .save(&source)
            .unwrap();
        image::RgbaImage::from_pixel(30, 20, image::Rgba([255, 255, 255, 200]))
            .save(&mark)
            .unwrap();
        let before = fs::read(&source).unwrap();
        let bytes = render_export(&source, 320, 90, Some(&mark)).unwrap();
        let rendered = image::load_from_memory(&bytes).unwrap();
        assert_eq!((rendered.width(), rendered.height()), (320, 240));
        let first = export_unique(dir.path(), "export.jpg", &bytes).unwrap();
        let second = export_unique(dir.path(), "export.jpg", &bytes).unwrap();
        assert_ne!(first, second);
        assert_eq!(fs::read(&source).unwrap(), before);
        assert!(image::GenericImageView::get_pixel(&rendered, 300, 220)[0] > 100);
    }
    #[test]
    fn compression_obeys_target_and_reports_invalid_inputs() {
        let dir = tempfile::tempdir().unwrap();
        let source = dir.path().join("source.png");
        image::RgbImage::from_fn(600, 400, |x, y| {
            image::Rgb([(x % 256) as u8, (y % 256) as u8, ((x * y) % 256) as u8])
        })
        .save(&source)
        .unwrap();
        let result = compress(&source, 0.03).unwrap();
        assert!(result["size"].as_u64().unwrap() <= (0.03 * 1024.0 * 1024.0) as u64);
        assert!(compress(&source, -1.0).is_err());
        fs::write(dir.path().join("broken.png"), b"not an image").unwrap();
        assert!(decode_image(&dir.path().join("broken.png")).is_err());
    }
}

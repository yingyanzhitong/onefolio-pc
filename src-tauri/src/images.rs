use crate::files::{authorize, local_path, FileAccess};
use image::{codecs::jpeg::JpegEncoder, DynamicImage, ImageDecoder, ImageReader};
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
    let mut reader = ImageReader::open(path)
        .map_err(|e| e.to_string())?
        .with_guessed_format()
        .map_err(|e| e.to_string())?;
    let mut limits = image::Limits::default();
    limits.max_image_width = Some(18000);
    limits.max_image_height = Some(18000);
    limits.max_alloc = Some(512 * 1024 * 1024);
    reader.limits(limits);
    let mut decoder = reader
        .into_decoder()
        .map_err(|e| format!("无法解码图片：{e}"))?;
    let orientation = decoder.orientation().map_err(|e| e.to_string())?;
    let mut image = DynamicImage::from_decoder(decoder).map_err(|e| e.to_string())?;
    image.apply_orientation(orientation);
    Ok(image)
}

fn exif_date(path: &Path) -> String {
    let Ok(file) = fs::File::open(path) else {
        return String::new();
    };
    let Ok(exif) = exif::Reader::new().read_from_container(&mut BufReader::new(file)) else {
        return String::new();
    };
    exif.get_field(exif::Tag::DateTimeOriginal, exif::In::PRIMARY)
        .map(|f| f.display_value().to_string())
        .unwrap_or_default()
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
) -> Result<Value, String> {
    let path = authorize(&app, &access, &path)?;
    tauri::async_runtime::spawn_blocking(move || info(&path, include_buffer))
        .await
        .map_err(|e| e.to_string())?
}

fn jpeg_bytes(image: &DynamicImage, quality: u8) -> Result<Vec<u8>, String> {
    let mut bytes = Vec::new();
    JpegEncoder::new_with_quality(&mut bytes, quality)
        .encode_image(&image.to_rgb8())
        .map_err(|e| e.to_string())?;
    Ok(bytes)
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
            let image = decode_image(&path)?.thumbnail(480, 480);
            fs::write(&output, jpeg_bytes(&image, 75)?).map_err(|e| e.to_string())?;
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
    if !target_mb.is_finite() || !(0.01..=256.0).contains(&target_mb) {
        return Err("目标大小需为 0.01–256 MB。".into());
    }
    let mut image = decode_image(path)?;
    let target = (target_mb * 1024.0 * 1024.0) as usize;
    for _ in 0..8 {
        for quality in [95, 90, 85, 80, 70, 60, 45] {
            let bytes = jpeg_bytes(&image, quality)?;
            if bytes.len() <= target {
                return Ok(
                    json!({ "name": path.file_stem().unwrap_or_default().to_string_lossy().to_string() + ".jpg", "size":bytes.len(), "buffer":bytes, "width":image.width(), "height":image.height(), "format":"jpeg", "shootingTime":exif_date(path), "compressed":true }),
                );
            }
        }
        if image.width() < 128 || image.height() < 128 {
            break;
        }
        image = image.resize(
            (image.width() * 3 / 4).max(1),
            (image.height() * 3 / 4).max(1),
            image::imageops::FilterType::Lanczos3,
        );
    }
    Err("无法压缩至指定大小，请提高目标大小。".into())
}

#[tauri::command]
pub async fn compress_image(
    app: AppHandle,
    access: State<'_, FileAccess>,
    path: String,
    target_mb: Option<f64>,
    fixed_width: Option<u32>,
    quality: Option<u8>,
) -> Result<Value, String> {
    let path = authorize(&app, &access, &path)?;
    tauri::async_runtime::spawn_blocking(move || match target_mb {
        Some(target) => compress(&path, target),
        None => resize_for_upload(&path, fixed_width.unwrap_or(2000), quality.unwrap_or(90)),
    })
    .await
    .map_err(|e| e.to_string())?
}

pub fn resize_for_upload(path: &Path, fixed_width: u32, quality: u8) -> Result<Value, String> {
    if !(128..=18000).contains(&fixed_width) || !(1..=100).contains(&quality) {
        return Err("图片尺寸或质量不在有效范围内。".into());
    }
    let mut image = decode_image(path)?;
    let shorter_side = image.width().min(image.height());
    if shorter_side > fixed_width {
        let ratio = f64::from(fixed_width) / f64::from(shorter_side);
        image = image.resize(
            (f64::from(image.width()) * ratio).round() as u32,
            (f64::from(image.height()) * ratio).round() as u32,
            image::imageops::FilterType::Lanczos3,
        );
    }
    let bytes = jpeg_bytes(&image, quality)?;
    if bytes.len() > 30 * 1024 * 1024 {
        return compress(path, 30.0);
    }
    Ok(
        json!({"name":path.file_name().unwrap_or_default().to_string_lossy(),"width":image.width(),"height":image.height(),"buffer":bytes,"size":bytes.len(),"format":"jpeg","shootingTime":exif_date(path)}),
    )
}

#[tauri::command]
pub async fn compress_buffer(
    app: AppHandle,
    bytes: Vec<u8>,
    name: String,
    fixed_width: u32,
    quality: u8,
) -> Result<Value, String> {
    if bytes.len() > 256 * 1024 * 1024 {
        return Err("图片超过 256 MB。".into());
    }
    let directory = app
        .path()
        .app_cache_dir()
        .map_err(|e| e.to_string())?
        .join("image-buffers");
    fs::create_dir_all(&directory).map_err(|e| e.to_string())?;
    tauri::async_runtime::spawn_blocking(move || {
        let stamp = std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .map_err(|e| e.to_string())?
            .as_nanos();
        let path = directory.join(format!("{stamp}.tmp"));
        fs::write(&path, bytes).map_err(|e| e.to_string())?;
        let mut result = resize_for_upload(&path, fixed_width, quality);
        if let Ok(value) = &mut result {
            value["name"] = json!(name);
        }
        let _ = fs::remove_file(path);
        result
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
    if !(128..=18000).contains(&max_dimension) || !(1..=100).contains(&quality) {
        return Err("尺寸需为 128–18000 px，JPEG 质量需为 1–100。".into());
    }
    let mut image = decode_image(source)?;
    if image.width() > max_dimension || image.height() > max_dimension {
        image = image.resize(
            max_dimension,
            max_dimension,
            image::imageops::FilterType::Lanczos3,
        );
    }
    if let Some(path) = watermark {
        let original = decode_image(path)?;
        let width = (image.width() / 3).max(1);
        let height = (image.height() / 3).max(1);
        let mark = original.thumbnail(width, height);
        let margin = ((image.width().min(image.height()) as f32 * 0.03) as u32).max(4);
        let x = image.width().saturating_sub(mark.width() + margin);
        let y = image.height().saturating_sub(mark.height() + margin);
        image::imageops::overlay(&mut image, &mark, i64::from(x), i64::from(y));
    }
    jpeg_bytes(&image, quality)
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

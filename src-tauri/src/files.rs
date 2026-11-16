use serde_json::{json, Value};
use std::{
    collections::HashSet,
    fs,
    path::{Path, PathBuf},
    sync::Mutex,
};
use tauri::{AppHandle, Manager, State};
use tauri_plugin_dialog::{DialogExt, FilePath};
use walkdir::WalkDir;

#[derive(Default)]
pub struct FileAccess(pub Mutex<HashSet<PathBuf>>);

pub fn local_path(path: FilePath) -> Result<PathBuf, String> {
    path.into_path().map_err(|e| e.to_string())
}
pub fn grant(app: &AppHandle, access: &FileAccess, path: &Path) -> Result<PathBuf, String> {
    let canonical = fs::canonicalize(path).map_err(|e| format!("无法读取所选路径：{e}"))?;
    access
        .0
        .lock()
        .map_err(|e| e.to_string())?
        .insert(canonical.clone());
    if canonical.is_dir() {
        app.asset_protocol_scope()
            .allow_directory(&canonical, true)
            .map_err(|e| e.to_string())?;
    } else {
        app.asset_protocol_scope()
            .allow_file(&canonical)
            .map_err(|e| e.to_string())?;
    }
    Ok(canonical)
}
pub fn authorize(app: &AppHandle, access: &FileAccess, path: &str) -> Result<PathBuf, String> {
    let path = PathBuf::from(path.strip_prefix("file://").unwrap_or(path));
    let canonical = fs::canonicalize(&path).map_err(|e| format!("文件不可用：{e}"))?;
    let owned = [
        app.path().app_data_dir().map_err(|e| e.to_string())?,
        app.path().app_cache_dir().map_err(|e| e.to_string())?,
    ];
    let roots = access.0.lock().map_err(|e| e.to_string())?;
    if owned.iter().any(|root| canonical.starts_with(root))
        || roots
            .iter()
            .any(|root| &canonical == root || (root.is_dir() && canonical.starts_with(root)))
    {
        Ok(canonical)
    } else {
        Err("请先通过文件选择器选择此文件或目录。".into())
    }
}
pub fn file_entry(path: &Path) -> Result<Value, String> {
    let meta = fs::metadata(path).map_err(|e| e.to_string())?;
    if !meta.is_file() {
        return Err("选择的路径不是文件。".into());
    }
    Ok(
        json!({"path": path.to_string_lossy(), "name": path.file_name().unwrap_or_default().to_string_lossy(), "size": meta.len()}),
    )
}
fn is_image(path: &Path) -> bool {
    matches!(
        path.extension()
            .and_then(|v| v.to_str())
            .unwrap_or("")
            .to_ascii_lowercase()
            .as_str(),
        "jpg" | "jpeg" | "png" | "webp" | "gif" | "bmp" | "tif" | "tiff"
            | "raw" | "dng" | "cr2" | "cr3" | "crw" | "nef" | "nrw" | "arw" | "srf" | "sr2"
            | "raf" | "orf" | "rw2" | "rwl" | "pef" | "ptx" | "srw" | "3fr" | "fff" | "iiq"
            | "kdc" | "dcr" | "mos" | "mrw" | "x3f"
    )
}
pub fn scan(paths: &[PathBuf]) -> Vec<Value> {
    let mut files = Vec::new();
    let mut seen = HashSet::new();
    for path in paths {
        let candidates: Vec<PathBuf> = if path.is_dir() {
            WalkDir::new(path)
                .follow_links(false)
                .into_iter()
                .filter_map(Result::ok)
                .filter(|entry| entry.file_type().is_file())
                .map(|entry| entry.into_path())
                .collect()
        } else {
            vec![path.clone()]
        };
        for item in candidates {
            if is_image(&item) && seen.insert(item.clone()) {
                if let Ok(value) = file_entry(&item) {
                    files.push(value);
                }
            }
        }
    }
    files.sort_by(|a, b| a["path"].as_str().cmp(&b["path"].as_str()));
    files
}

#[tauri::command]
pub async fn choose_files(
    app: AppHandle,
    access: State<'_, FileAccess>,
    kind: String,
) -> Result<Value, String> {
    let dialog = app.dialog().file().set_title("选择本地文件");
    if kind == "folder" || kind == "work-folder" {
        let Some(folder) = dialog.blocking_pick_folder() else {
            return Ok(json!([]));
        };
        let path = grant(&app, &access, &local_path(folder)?)?;
        return Ok(json!(scan(&[path])));
    }
    if kind == "video" || kind == "watermark" {
        let extensions: &[&str] = if kind == "video" {
            &["mp4", "mov", "webm", "m4v"]
        } else {
            &["png"]
        };
        let Some(file) = dialog.add_filter("文件", extensions).blocking_pick_file() else {
            return Ok(Value::Null);
        };
        let path = grant(&app, &access, &local_path(file)?)?;
        if kind == "watermark" {
            crate::images::decode_image(&path)?;
        }
        return file_entry(&path);
    }
    let image_extensions: &[&str] = if kind == "work-images" {
        &[
            "jpg", "jpeg", "png", "webp", "gif", "bmp", "tif", "tiff", "raw", "dng", "cr2", "cr3",
            "crw", "nef", "nrw", "arw", "srf", "sr2", "raf", "orf", "rw2", "rwl", "pef", "ptx",
            "srw", "3fr", "fff", "iiq", "kdc", "dcr", "mos", "mrw", "x3f",
        ]
    } else {
        &["jpg", "jpeg", "png", "webp", "gif", "bmp", "tif", "tiff"]
    };
    let Some(files) = dialog
        .add_filter("图片", image_extensions)
        .blocking_pick_files()
    else {
        return Ok(json!([]));
    };
    let paths: Vec<PathBuf> = files
        .into_iter()
        .map(|f| local_path(f).and_then(|p| grant(&app, &access, &p)))
        .collect::<Result<_, _>>()?;
    Ok(json!(scan(&paths)))
}

#[tauri::command]
pub async fn scan_selected_paths(
    app: AppHandle,
    access: State<'_, FileAccess>,
    paths: Vec<String>,
) -> Result<Vec<Value>, String> {
    let paths: Vec<PathBuf> = paths
        .iter()
        .map(|p| authorize(&app, &access, p))
        .collect::<Result<_, _>>()?;
    Ok(scan(&paths))
}

#[tauri::command]
pub async fn read_selected_file(
    app: AppHandle,
    access: State<'_, FileAccess>,
    path: String,
) -> Result<Vec<u8>, String> {
    let path = authorize(&app, &access, &path)?;
    if fs::metadata(&path).map_err(|e| e.to_string())?.len() > 256 * 1024 * 1024 {
        return Err("文件超过 256 MB，当前版本暂不支持读取。".into());
    }
    fs::read(path).map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn choose_matching_folder(
    app: AppHandle,
    access: State<'_, FileAccess>,
) -> Result<Value, String> {
    let Some(folder) = app
        .dialog()
        .file()
        .set_title("选择用于匹配文件名的目录")
        .blocking_pick_folder()
    else {
        return Ok(json!({"success":false,"message":"已取消选择"}));
    };
    let path = grant(&app, &access, &local_path(folder)?)?;
    let files: Vec<String> = fs::read_dir(&path)
        .map_err(|e| e.to_string())?
        .filter_map(Result::ok)
        .filter(|entry| entry.path().is_file())
        .map(|entry| entry.file_name().to_string_lossy().into_owned())
        .collect();
    Ok(
        json!({"success":true,"folderName":path.file_name().unwrap_or_default().to_string_lossy(),"folderPath":path.to_string_lossy(),"files":files}),
    )
}

#[tauri::command]
pub async fn save_export_bytes(
    app: AppHandle,
    default_name: String,
    bytes: Vec<u8>,
) -> Result<bool, String> {
    let name = Path::new(&default_name)
        .file_name()
        .unwrap_or_default()
        .to_string_lossy();
    let Some(file) = app.dialog().file().set_file_name(name).blocking_save_file() else {
        return Ok(false);
    };
    fs::write(local_path(file)?, bytes).map_err(|e| format!("导出失败：{e}"))?;
    Ok(true)
}

pub fn atomic_write(path: &Path, bytes: &[u8]) -> Result<(), String> {
    let parent = path.parent().ok_or("目标目录无效。")?;
    fs::create_dir_all(parent).map_err(|e| e.to_string())?;
    let temporary = parent.join(format!(".workspace-{}.tmp", std::process::id()));
    let result = (|| {
        use std::io::Write;
        let mut file = fs::File::create(&temporary).map_err(|e| e.to_string())?;
        file.write_all(bytes)
            .and_then(|_| file.sync_all())
            .map_err(|e| e.to_string())?;
        fs::rename(&temporary, path).map_err(|e| e.to_string())
    })();
    if result.is_err() {
        let _ = fs::remove_file(&temporary);
    }
    result
}

#[tauri::command]
pub fn save_workspace(app: AppHandle, content: String) -> Result<(), String> {
    let value: Value = serde_json::from_str(&content).map_err(|e| e.to_string())?;
    if value["schema"] != 1 || !value["tables"].is_object() {
        return Err("工作区格式不正确。".into());
    }
    let directory = app.path().app_data_dir().map_err(|e| e.to_string())?;
    atomic_write(&directory.join("workspace.json"), content.as_bytes())
}

#[tauri::command]
pub fn store_media(app: AppHandle, name: String, bytes: Vec<u8>) -> Result<String, String> {
    use std::io::Write;
    if bytes.len() > 256 * 1024 * 1024 {
        return Err("文件超过 256 MB。".into());
    }
    let directory = app
        .path()
        .app_data_dir()
        .map_err(|e| e.to_string())?
        .join("media");
    fs::create_dir_all(&directory).map_err(|e| e.to_string())?;
    let ext = Path::new(&name)
        .extension()
        .and_then(|v| v.to_str())
        .filter(|s| s.len() <= 8 && s.chars().all(|c| c.is_ascii_alphanumeric()))
        .unwrap_or("bin");
    let timestamp = std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map_err(|e| e.to_string())?
        .as_nanos();
    let path = directory.join(format!("{}-{}.{}", timestamp, std::process::id(), ext));
    let mut file = fs::OpenOptions::new()
        .create_new(true)
        .write(true)
        .open(&path)
        .map_err(|e| e.to_string())?;
    file.write_all(&bytes).map_err(|e| e.to_string())?;
    app.asset_protocol_scope()
        .allow_file(&path)
        .map_err(|e| e.to_string())?;
    Ok(path.to_string_lossy().into_owned())
}

#[tauri::command]
pub fn open_media_directory(app: AppHandle) -> Result<(), String> {
    use tauri_plugin_opener::OpenerExt;
    let directory = app
        .path()
        .app_data_dir()
        .map_err(|e| e.to_string())?
        .join("media");
    fs::create_dir_all(&directory).map_err(|e| e.to_string())?;
    app.opener()
        .open_path(directory.to_string_lossy(), None::<&str>)
        .map_err(|e| e.to_string())
}

#[derive(serde::Deserialize)]
pub struct MatchFile {
    name: String,
    #[serde(default)]
    tag: String,
}

fn leaf_name(name: &str) -> Result<&str, String> {
    if name.is_empty() || name.contains(['/', '\\']) || matches!(name, "." | "..") {
        Err("文件名不能包含路径分隔符。".into())
    } else {
        Ok(name)
    }
}

pub fn transfer_one(
    source: &Path,
    directory: &Path,
    tag: &str,
    operation: &str,
) -> Result<Value, String> {
    use std::io::{copy, Write};
    if !tag.is_empty() {
        leaf_name(tag)?;
    }
    let stem = source.file_stem().unwrap_or_default().to_string_lossy();
    let extension = source
        .extension()
        .map(|s| format!(".{}", s.to_string_lossy()))
        .unwrap_or_default();
    for index in 0..10000 {
        let suffix = if index == 0 {
            String::new()
        } else {
            format!("-{index}")
        };
        let destination = directory.join(format!("{stem}{tag}{suffix}{extension}"));
        match fs::OpenOptions::new()
            .create_new(true)
            .write(true)
            .open(&destination)
        {
            Ok(mut output) => {
                let result = fs::File::open(source)
                    .and_then(|mut input| copy(&mut input, &mut output))
                    .and_then(|_| output.flush())
                    .and_then(|_| output.sync_all());
                if let Err(error) = result {
                    let _ = fs::remove_file(&destination);
                    return Err(error.to_string());
                }
                let action = if operation == "move" {
                    fs::remove_file(source)
                        .map_err(|e| format!("文件已复制，但原文件未能删除：{e}"))?;
                    "moved"
                } else {
                    "copied"
                };
                return Ok(json!({"originalPath":source,"newPath":destination,"action":action}));
            }
            Err(error) if error.kind() == std::io::ErrorKind::AlreadyExists => continue,
            Err(error) => return Err(error.to_string()),
        }
    }
    Err("同名文件过多。".into())
}

#[tauri::command]
pub async fn transfer_matched_files(
    app: AppHandle,
    access: State<'_, FileAccess>,
    source_files: Vec<MatchFile>,
    source_dir: String,
    target_dir: String,
    new_folder_name: String,
    operation_type: String,
) -> Result<Value, String> {
    if !matches!(operation_type.as_str(), "copy" | "move") {
        return Err("不支持的文件操作。".into());
    }
    leaf_name(&new_folder_name)?;
    let source = authorize(&app, &access, &source_dir)?;
    let target = authorize(&app, &access, &target_dir)?;
    let directory = target.join(&new_folder_name);
    if fs::symlink_metadata(&directory)
        .map(|m| m.file_type().is_symlink())
        .unwrap_or(false)
    {
        return Err("目标文件夹不能是符号链接。".into());
    }
    fs::create_dir_all(&directory).map_err(|e| e.to_string())?;
    let mut inputs = Vec::new();
    for file in source_files {
        leaf_name(&file.name)?;
        let path = authorize(&app, &access, &source.join(&file.name).to_string_lossy());
        inputs.push((file, path));
    }
    tauri::async_runtime::spawn_blocking(move || {
        let mut processed = Vec::new(); let mut failed = Vec::new();
        for (file, path) in inputs {
            match path.and_then(|path| transfer_one(&path, &directory, &file.tag, &operation_type)) {
                Ok(row) => processed.push(row),
                Err(error) => failed.push(json!({"filePath":file.name,"error":error})),
            }
        }
        json!({"success":failed.is_empty(),"message":format!("成功 {} 个，失败 {} 个",processed.len(),failed.len()),"newFolderPath":directory,"successCount":processed.len(),"failedCount":failed.len(),"processedFiles":processed,"failedFiles":failed})
    }).await.map_err(|e| e.to_string())
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn scan_ignores_non_images_and_deduplicates() {
        let dir = tempfile::tempdir().unwrap();
        fs::write(dir.path().join("IMG_2.JPG"), b"fixture").unwrap();
        fs::write(dir.path().join("notes.txt"), b"fixture").unwrap();
        assert_eq!(
            scan(&[dir.path().into(), dir.path().join("IMG_2.JPG")]).len(),
            1
        );
    }
    #[test]
    fn scan_keeps_raw_images_for_work_uploads() {
        let dir = tempfile::tempdir().unwrap();
        for name in ["a.ARW", "b.CR3", "c.NEF", "d.DNG", "notes.txt"] {
            fs::write(dir.path().join(name), b"fixture").unwrap();
        }
        assert_eq!(scan(&[dir.path().into()]).len(), 4);
    }
    #[test]
    fn atomic_workspace_write_replaces_only_destination() {
        let dir = tempfile::tempdir().unwrap();
        let target = dir.path().join("workspace.json");
        atomic_write(&target, b"first").unwrap();
        atomic_write(&target, b"second").unwrap();
        assert_eq!(fs::read(target).unwrap(), b"second");
        assert_eq!(fs::read_dir(dir.path()).unwrap().count(), 1);
    }
    #[test]
    fn matched_export_copies_raw_bytes_and_rejects_path_traversal() {
        let dir = tempfile::tempdir().unwrap();
        let source = dir.path().join("IMG_1234.CR3");
        let target = dir.path().join("selected");
        fs::write(&source, b"raw bytes are preserved").unwrap();
        fs::create_dir(&target).unwrap();
        let first = transfer_one(&source, &target, "-selected", "copy").unwrap();
        let second = transfer_one(&source, &target, "-selected", "copy").unwrap();
        assert_ne!(first["newPath"], second["newPath"]);
        assert!(source.exists());
        assert_eq!(
            fs::read(first["newPath"].as_str().unwrap()).unwrap(),
            b"raw bytes are preserved"
        );
        assert!(leaf_name("../escape").is_err());
        assert!(leaf_name(".").is_err());
    }
}

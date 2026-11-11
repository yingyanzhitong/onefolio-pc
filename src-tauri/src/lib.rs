mod files;
mod images;
use serde_json::{json, Value};
use std::fs;
use tauri::{menu::{Menu, MenuItemBuilder, Submenu}, Emitter, Manager, WindowEvent};

#[tauri::command]
fn platform() -> &'static str {
    if cfg!(target_os = "macos") {
        "darwin"
    } else if cfg!(target_os = "windows") {
        "win32"
    } else {
        "linux"
    }
}
#[tauri::command]
fn system_arch() -> &'static str {
    std::env::consts::ARCH
}
#[tauri::command]
fn smoke_mode() -> bool {
    std::env::args().any(|arg| arg == "--smoke-test")
}

#[tauri::command]
fn smoke_trace(message: String) -> Result<(), String> {
    if !smoke_mode() { return Err("仅供 --smoke-test 使用。".into()); }
    println!("Smoke trace: {message}");
    Ok(())
}

#[tauri::command]
async fn native_smoke_test(app: tauri::AppHandle) -> Result<Value, String> {
    if !smoke_mode() {
        return Err("仅供 --smoke-test 使用。".into());
    }
    let folder = app
        .path()
        .app_cache_dir()
        .map_err(|e| e.to_string())?
        .join("smoke-test");
    fs::create_dir_all(&folder).map_err(|e| e.to_string())?;
    let source = folder.join("fixture.png");
    image::RgbaImage::from_pixel(640, 480, image::Rgba([32, 64, 96, 255]))
        .save(&source)
        .map_err(|e| e.to_string())?;
    let info = images::info(&source, false)?;
    let bytes = images::render_export(&source, 320, 90, None)?;
    let output = images::export_unique(&folder, "smoke-output", &bytes)?;
    let mut result =
        json!({"image":info,"output":output,"compressed":images::compress(&source, 0.1)?["size"]});
    if let Some(directory) = std::env::var_os("ONEFOLIO_BENCHMARK_FIXTURES") {
        let directory = std::path::PathBuf::from(directory);
        let inputs = folder.join("benchmark-inputs");
        fs::create_dir_all(&inputs).map_err(|e| e.to_string())?;
        let mut fixtures = Vec::new();
        for name in ["small-jpeg.jpg", "medium-jpeg.jpg", "large-jpeg.jpg", "large-png.png", "huge-jpeg.jpg", "wide-jpeg.jpg"] {
            if let Ok(selected) = std::env::var("ONEFOLIO_BENCHMARK_CASE") {
                if selected != name { continue; }
            }
            let target = inputs.join(name);
            fs::copy(directory.join(name), &target).map_err(|e| e.to_string())?;
            fixtures.push(json!({"name":name,"path":target}));
        }
        result["benchmarkFixtures"] = json!(fixtures);
        result["benchmarkSamples"] = json!(6);
    }
    Ok(result)
}

#[tauri::command]
fn finish_smoke_test(app: tauri::AppHandle, result: Value) -> Result<(), String> {
    if !smoke_mode() {
        return Err("仅供 --smoke-test 使用。".into());
    }
    let path = app
        .path()
        .app_cache_dir()
        .map_err(|e| e.to_string())?
        .join("smoke-test-result.json");
    fs::create_dir_all(path.parent().unwrap()).map_err(|e| e.to_string())?;
    fs::write(
        &path,
        serde_json::to_vec_pretty(&result).map_err(|e| e.to_string())?,
    )
    .map_err(|e| e.to_string())?;
    if std::env::var_os("ONEFOLIO_BENCHMARK_FIXTURES").is_some() {
        let inputs = path.parent().ok_or("缓存目录无效")?.join("smoke-test/benchmark-inputs");
        if inputs.exists() { fs::remove_dir_all(inputs).map_err(|e| e.to_string())?; }
    }
    println!("Native smoke result: {}", path.display());
    app.exit(if result["error"].is_null() { 0 } else { 1 });
    Ok(())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .manage(files::FileAccess::default())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_clipboard_manager::init())
        .plugin(tauri_plugin_updater::Builder::new().build())
        .plugin(tauri_plugin_process::init())
        .setup(|app| {
            let menu = Menu::default(app.handle())?;
            let updates = MenuItemBuilder::with_id("check-updates", "检查更新…").build(app)?;
            menu.append(&Submenu::with_items(app, "更新", true, &[&updates])?)?;
            app.set_menu(menu)?;
            Ok(())
        })
        .on_menu_event(|app, event| {
            if event.id().as_ref() == "check-updates" {
                let _ = app.emit("check-app-update", ());
            }
        })
        .on_window_event(|window, event| {
            if let WindowEvent::DragDrop(tauri::DragDropEvent::Drop { paths, .. }) = event {
                let access = window.state::<files::FileAccess>();
                for path in paths {
                    let _ = files::grant(window.app_handle(), &access, path);
                }
            }
        })
        .invoke_handler(tauri::generate_handler![
            platform,
            system_arch,
            smoke_mode,
            smoke_trace,
            native_smoke_test,
            finish_smoke_test,
            files::choose_files,
            files::scan_selected_paths,
            files::read_selected_file,
            files::choose_matching_folder,
            files::save_export_bytes,
            files::save_workspace,
            files::store_media,
            files::open_media_directory,
            files::transfer_matched_files,
            images::image_info,
            images::create_thumbnail,
            images::compress_image,
            images::compress_buffer,
            images::export_images
        ])
        .run(tauri::generate_context!())
        .expect("客户端启动失败");
}

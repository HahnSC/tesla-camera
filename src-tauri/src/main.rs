// Prevents additional console window on Windows in release, DO NOT REMOVE!!
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use tauri::Manager;

#[tauri::command]
fn open_folder(path: String) -> Result<(), String> {
  let path = path.trim().trim_end_matches(&['/', '\\'][..]);
  if path.is_empty() {
    return Err("empty path".into());
  }
  #[cfg(target_os = "windows")]
  {
    std::process::Command::new("explorer")
      .arg(path)
      .spawn()
      .map_err(|err| err.to_string())?;
  }
  #[cfg(target_os = "macos")]
  {
    std::process::Command::new("open")
      .arg(path)
      .spawn()
      .map_err(|err| err.to_string())?;
  }
  #[cfg(all(unix, not(target_os = "macos")))]
  {
    std::process::Command::new("xdg-open")
      .arg(path)
      .spawn()
      .map_err(|err| err.to_string())?;
  }
  Ok(())
}

fn main() {
  tauri::Builder::default()
    .plugin(tauri_plugin_dialog::init())
    .plugin(tauri_plugin_fs::init())
    .plugin(tauri_plugin_shell::init())
    .plugin(tauri_plugin_notification::init())
    .plugin(tauri_plugin_updater::Builder::new().build())
    .invoke_handler(tauri::generate_handler![open_folder])
    .setup(|app| {
      let version = app.package_info().version.to_string();
      let title = format!("TeslaCamera v{version}");
      for (_, window) in app.webview_windows() {
        let _ = window.set_title(&title);
      }
      Ok(())
    })
    .run(tauri::generate_context!())
    .expect("error while running tauri application");
}

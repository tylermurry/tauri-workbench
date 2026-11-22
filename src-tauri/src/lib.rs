use std::process::Command;
use tauri::webview::{NewWindowResponse, WebviewWindowBuilder};

const COMPONENT_DOCS: &str = "https://ui.shadcn.com/docs/components/";

fn open_component_docs(url: &str) {
    let Some(component) = url.strip_prefix(COMPONENT_DOCS) else {
        return;
    };
    if component.is_empty()
        || !component
            .bytes()
            .all(|byte| byte.is_ascii_lowercase() || byte.is_ascii_digit() || byte == b'-')
    {
        return;
    }

    #[cfg(target_os = "macos")]
    let mut browser = Command::new("/usr/bin/open");
    #[cfg(target_os = "windows")]
    let mut browser = {
        let mut command = Command::new("rundll32.exe");
        command.arg("url.dll,FileProtocolHandler");
        command
    };
    #[cfg(not(any(target_os = "macos", target_os = "windows")))]
    let mut browser = Command::new("xdg-open");

    browser.arg(url);
    std::thread::spawn(move || match browser.status() {
        Ok(status) if status.success() => {}
        Ok(status) => eprintln!("Could not open component documentation: {status}"),
        Err(error) => eprintln!("Could not open component documentation: {error}"),
    });
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            let main = app
                .config()
                .app
                .windows
                .iter()
                .find(|window| window.label == "main")
                .ok_or_else(|| std::io::Error::other("Main window configuration is missing"))?;
            let window = WebviewWindowBuilder::from_config(app, main)?;

            #[cfg(target_os = "macos")]
            let window = window
                .transparent(true)
                .effects(
                    tauri::window::EffectsBuilder::new()
                        .effect(tauri::window::Effect::HudWindow)
                        .build(),
                )
                .title_bar_style(tauri::TitleBarStyle::Overlay)
                .hidden_title(true)
                .traffic_light_position(tauri::LogicalPosition::new(16.0, 26.0))
                .initialization_script("window.__WORKBENCH_OVERLAY_TITLEBAR__ = true;");

            window
                .on_new_window(|url, _features| {
                    open_component_docs(url.as_str());
                    NewWindowResponse::Deny
                })
                .build()?;
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("failed to run Tauri Workbench");
}

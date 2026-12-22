# Build Context Copilot on your Mac

Prereqs: Node 22+, Rust (rustup), Xcode Command Line Tools.
1. git clone <repo> && cd app && git checkout context-copilot
2. npm ci
3. npm run tauri dev   (run it live, hot reload)
4. npm run tauri build (produce .dmg in src-tauri/target/release/bundle/dmg/)
First run: macOS will ask for Microphone and Screen & System Audio Recording permissions. Grant both.
Unsigned build: right-click app -> Open to bypass Gatekeeper until we set up Apple Developer signing/notarization.
CI: .github/workflows/build-mac.yml builds a .dmg on GitHub's Mac runners once the repo is pushed.

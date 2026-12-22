# Context Copilot

Your prepared knowledge, surfaced live in calls.

Context Copilot listens to a call, detects the question being asked, and surfaces the answer you prepared in advance — full structured response first, supporting bullets below, and your own do-not-say guardrails in red. It freezes while you speak and stays silent when it is not confident, rather than guessing.

It also includes live captions with speaker labels (your mic vs. call audio), screen capture as context, and AI answer recommendations grounded in your own material.

## Status

Early build, macOS first. Forked from [OpenCluely](https://github.com/TechyCSR/OpenCluely) under the MIT license — see [NOTICE.md](NOTICE.md). Original copyright and license retained in [LICENSE](LICENSE).

## Build (macOS)

See [BUILD-MAC.md](BUILD-MAC.md). Short version: Node 22+, Rust, Xcode Command Line Tools, then `npm ci && npm run tauri dev`.

# Spud

A free mixing console for Windows: five hardware inputs, three virtual inputs,
eight output buses, with its own audio engine.

![Spud in the Expensive Hi-Fi theme, shown with sample data](docs/screenshot.jpg)

## Install

Download the installer from the
[latest release](https://github.com/emrisca/spud/releases/latest) and run it.
Spud offers later updates inside the app.

## Features

- Fader, mute, solo, mono and routing on every input
- Equaliser, denoiser, gate and compressor
- A limiter on every bus
- Per-app volume on the virtual inputs
- Eight themes, in Settings → Appearance

## Virtual inputs

Virtual inputs need [VB-CABLE](https://vb-audio.com/Cable/), which you install
yourself. The free cable gives one virtual input; the A+B pack adds two more.
Then set a program's output in Windows to the cable's **Input**.

To use Spud as a microphone, send your mic to **B1**, then pick
**CABLE Output** as the microphone in your other program.

## Build

Needs Node, Rust (MSVC) and WebView2.

```sh
npm install
npm run tauri dev      # run
npm run tauri build    # installer
```

To release, set the same version in `package.json`, `src-tauri/Cargo.toml` and
`src-tauri/tauri.conf.json`, then push a matching `v` tag.

## Credits

Some themes use art and cursors from Winamp skins. Sources are in each
`CREDITS.txt` under [`src/assets/skins`](src/assets/skins). That artwork and any
trademarks in it belong to their owners.

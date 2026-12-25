[README.md](https://github.com/user-attachments/files/36143153/README.md)
<div align="center">

<img src="assets/icon.png" alt="HyperGet" width="104">

# HyperGet

**A fast download manager for Windows that never makes you start over.**

Splits every file across up to 32 connections, rides out dropped Wi‑Fi, and picks up exactly where it stopped.

[![Latest release](https://img.shields.io/github/v/release/DX-NINJA/HyperGet?style=for-the-badge&color=21e8ff&labelColor=0a0c1c&label=latest)](https://github.com/DX-NINJA/HyperGet/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/DX-NINJA/HyperGet/total?style=for-the-badge&color=7c5cff&labelColor=0a0c1c)](https://github.com/DX-NINJA/HyperGet/releases)
![Windows 10 and 11](https://img.shields.io/badge/Windows-10%20%7C%2011-ff3fa4?style=for-the-badge&labelColor=0a0c1c)
![Free](https://img.shields.io/badge/price-free-a6ff4d?style=for-the-badge&labelColor=0a0c1c)

[**⬇ Download for Windows**](https://github.com/DX-NINJA/HyperGet/releases/latest) &nbsp;·&nbsp; [**🌐 Website**](https://dx-ninja.github.io/HyperGet/) &nbsp;·&nbsp; [**🐞 Report a problem**](https://github.com/DX-NINJA/HyperGet/issues/new)

<br>

<img src="assets/app-main.webp" alt="HyperGet showing a live speed gauge and a list of downloads" width="900">

</div>

<br>

## Why HyperGet

| | |
|---|---|
| ⚡ **Split** | Each file is cut into blocks and fetched over many connections at once. When one finishes early, it takes half of the slowest block, so one slow link never holds you back. |
| 🩹 **Heal** | A dropped connection, a server error or a Wi‑Fi blip? HyperGet reconnects by itself and keeps going, and backs off politely if a server pushes back. |
| ▶️ **Resume** | Progress is saved to disk as it happens. Close the app, lose power or crash, and the download continues from the exact byte. Files are checked, not trusted. |

## Everything you expect, none of the clutter

- 🧲 **Torrents and magnet links**, powered by **libtorrent** with `.resume` persistence, full-width inline tabs (Files, Peers, Trackers, Pieces, Details, Speed), live Peers filtering, DHT persistence, and a built-in **Torrent Creator**
- 🎬 **YouTube & Video Studio**: 16 parallel fragments via `aria2c` acceleration, **Clip / Trim**, **SponsorBlock** with per-video overrides, audio/subtitles, and playlists
- 🌐 **Built-in Browser with AdBlock**: prioritized site-specific cosmetic rules, Universal Media Sniffer (`.m3u8`, `.mpd`, `.mp4`, `.webm`, `.mkv`) with floating Download pill, Dark/Reader Mode, and one-click cookie sync
- 📦 **Auto-Extract `.zip` & Defender Scan**: Zip Slip protected auto-extraction and optional Windows Defender scanning
- 🗂️ **Queue you control**: drag to reorder, give a download priority, or press *Start now*
- 🚦 **Speed limits & 24h Schedule**: visual 24-hour schedule bar (supports overnight windows) plus live **System Tray speed tooltip**
- 🎨 **Four colour themes** (Christmas with Santa cap & snowfall, Cyan, Plasma, Lime) plus crisp Light mode contrast
- ⌨️ **Keyboard and screen‑reader friendly**, and it adapts to small windows and 125% / 150% Windows scaling
- 🔄 **Updates itself**: checks GitHub releases, verifies the SHA‑256 checksum, and only then installs
- 🙅 **No ads, no account, no tracking**, and nothing to unlock

<div align="center">
<img src="assets/app-detail.webp" alt="HyperGet showing every connection's speed inside one download" width="900">
</div>

## Install

1. Open the [latest release](https://github.com/DX-NINJA/HyperGet/releases/latest) and download **`HyperGet-Setup-<version>.exe`**.
2. Run it. It installs for your user account and needs no admin rights (about 80 MB).
3. Windows may show a blue **"Unknown publisher"** warning, because the installer isn't code‑signed yet (certificates cost money). Choose **More info**, then **Run anyway**.
4. Open HyperGet and paste a link.

<details>
<summary><b>Check that your download is genuine</b></summary>

<br>

Every release has a `.sha256` file next to the installer. In PowerShell, run:

```powershell
Get-FileHash .\HyperGet-Setup-*.exe
```

and compare the result with the text inside the `.sha256` file. They must match.

</details>

## Questions

<details>
<summary><b>Is it really free?</b></summary>

<br>

Yes. There are no ads, no account and no tracking.

</details>

<details>
<summary><b>Can every download be resumed?</b></summary>

<br>

Only if the server allows it, and most do. When one doesn't, HyperGet tells you while it downloads and warns you before you pause.

</details>

<details>
<summary><b>Does it do torrents or YouTube?</b></summary>

<br>

Yes to both. For torrents, paste a magnet link or open a `.torrent` file — torrents run on **libtorrent** (with `.resume` persistence, DHT state, inline tabs, and a built-in Torrent Creator). Windows may ask to let it through the firewall. For video, paste the link and pick a quality. HyperGet uses `yt-dlp` accelerated with `aria2c` (16 parallel fragments) and `ffmpeg` for Clip/Trim and SponsorBlock. The first time, HyperGet asks to download its video tools (about 110 MB, checked against published checksums) and then keeps them up to date.

Sites change often, so a video that works today can break until the tool updates. Please only download things you have the right to: YouTube's terms don't allow downloading videos unless you own them or have permission.

</details>

<details>
<summary><b>How do updates work?</b></summary>

<br>

HyperGet checks this project's GitHub releases, downloads the new installer, verifies its checksum and only then installs it. You can turn this off in **Settings**.

</details>

<details>
<summary><b>Something went wrong. How do I report it?</b></summary>

<br>

Open **Settings → About → Copy diagnostics**, then paste the result into a [new issue](https://github.com/DX-NINJA/HyperGet/issues/new). It includes your version, system and the last lines of the log, with links and your user name removed.

</details>

<br>

<div align="center">

Made by **[Ninja](https://github.com/DX-NINJA)** &nbsp;·&nbsp; If HyperGet saved you a restart, a ⭐ on this repo helps others find it.

</div>

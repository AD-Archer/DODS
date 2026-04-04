# DODS - Media Pipeline Runbook

![DODS Interface](https://dods.adarcher.app/dods.webp)

DODS is an interactive, step-by-step runbook built to help users seamlessly set up, automate, and serve personal media pipelines using foundational Linux CLI tools.

Whether you are ripping physical media or archiving digital content, DODS generates tailored copy-paste commands to build a robust, hands-off media architecture.

## Features

- **Modular Ingest Tracks:** Dynamically generated CLI instructions for ingesting from multiple sources:
  - Mounted Drives (`rsync`)
  - DVDs & Blu-rays (`makemkv`, `ffmpeg`)
  - CDs (`abcde`, `flac`)
  - Digital URLs & Playlists (`yt-dlp`)
- **Flexible Export Targets:**
  - Air-gapped USB syncing
  - Local Directories
  - Transcoding for Smartphones
  - DAP-friendly syncing
- **Automation Pipeline:** Automatically check for mounted media and download missing podcast/playlist files via RSS feeds using `systemd` timers and custom bash scripts.
- **Self-Hosted Media Server:** Auto-generates Docker Compose configurations to spin up a **Jellyfin** media server customized exactly to your library directories.
- **Remote Access:** Built-in guidance for installing **Tailscale** to securely access your Jellyfin server on-the-go.

## Tech Stack

This project is a static frontend application built with:

- **Svelte 4**
- **Vite**
- **TypeScript**
- **TailwindCSS**

## Getting Started

To run the DODS interface locally for development:

1. **Install dependencies:**

   ```bash
   pnpm install
   ```

2. **Start the development server:**

   ```bash
   pnpm run dev
   ```

3. **Build for production:**
   ```bash
   pnpm run build
   ```

## Project Structure

- `src/lib/runbook/commands.ts` - The core engine of DODS. Contains the parameterized CLI commands, tool mappings, and explanatory texts for every step of the matrix.
- `src/lib/components/` - Interactive UI tools (planners, terminal output cards, stack notes) allowing users to select their track and review generated runbooks.
- `src/lib/content.ts` - Content definitions for the various workflow tracks.

import type { InputKind, OutputKind } from "../content";

export type RunbookCommand = {
  id: string;
  command: string;
  explain: string;
};

export type RunbookStep = {
  title: string;
  summary: string;
  commands: RunbookCommand[];
};

export const setupStep: RunbookStep = {
  title: "Step 1: Workspace + UUID map",
  summary:
    "Build your workspace first, then map input/output UUIDs into ~/dods-device-map.txt so you never copy in the wrong direction.",
  commands: [
    {
      id: "setup-dependencies",
      command:
        "sudo apt update && sudo apt install -y rsync coreutils util-linux nano",
      explain:
        "Ensures the fundamental tools necessary for the DODS pipeline are available (some may already be installed by default).",
    },
    {
      id: "setup-workspace",
      command: "mkdir -p ~/dods/{incoming,library,export,logs}",
      explain:
        "Creates a stable folder layout for every track so all later commands can use predictable paths.",
    },
    {
      id: "setup-lsblk",
      command: "lsblk -e7 -o NAME,PATH,TRAN,SIZE,FSTYPE,LABEL,UUID,MOUNTPOINT",
      explain:
        "Shows connected storage devices with UUIDs, labels, and mountpoints. Use this to identify which device is input vs output.",
    },
    {
      id: "setup-blkid",
      command: "sudo blkid",
      explain:
        "Confirms filesystem UUID values straight from the block devices. Cross-check with lsblk before any mount or copy.",
    },
    {
      id: "setup-template",
      command: String.raw`cat <<'EOF' > ~/dods-device-map.txt
INPUT_DEVICE=/dev/replace-me
INPUT_UUID=replace-me
OUTPUT_DEVICE=/dev/replace-me
OUTPUT_UUID=replace-me
EOF`,
      explain:
        "Creates a device-map file in your home folder. Fill in real input/output IDs so everyone can verify direction before rsync.",
    },
    {
      id: "setup-edit-map",
      command: "nano ~/dods-device-map.txt",
      explain:
        "Edit the template with the real values from lsblk/blkid. Keep this file open while running ingest and export steps.",
    },
    {
      id: "setup-review-map",
      command: "cat ~/dods-device-map.txt",
      explain:
        "Final preflight check. Confirm input and output are different devices before copying anything.",
    },
  ],
};

export const setupStepNoMedia: RunbookStep = {
  title: "Step 1: yt-dlp workspace setup",
  summary:
    "No hardware mapping required. Prepare a download workspace and a tiny profile file so students can switch between MP4 and MP3 flows quickly.",
  commands: [
    {
      id: "none-setup-dependencies",
      command:
        "sudo apt update && sudo apt install -y yt-dlp ffmpeg python3 nano coreutils",
      explain:
        "Installs the core downloader tools needed to run yt-dlp and process media.",
    },
    {
      id: "none-setup-folders",
      command:
        "mkdir -p ~/dods/downloads/{video,audio} ~/dods/{library,export,logs}",
      explain:
        "Creates clean folders for video downloads, audio downloads, and final pipeline handoff.",
    },
    {
      id: "none-setup-tools",
      command: "yt-dlp --version && ffmpeg -version | head -n 1",
      explain:
        "Confirms yt-dlp and ffmpeg are available before downloading anything.",
    },
    {
      id: "none-setup-profile-template",
      command: String.raw`mkdir -p ~/.config/yt-dlp
cat <<'EOF' > ~/.config/yt-dlp/config
--format "bv*+ba/b"
--merge-output-format mp4
--output "~/dods/downloads/video/%(title)s.%(ext)s"
EOF`,
      explain:
        "Creates a global config file so you do not have to type out long options like quality and output paths every time.",
    },
    {
      id: "none-setup-profile-edit",
      command: "nano ~/.config/yt-dlp/config",
      explain:
        "Edit format settings in one place before running video or audio download commands.",
    },
    {
      id: "none-setup-output-map",
      command: String.raw`cat <<'EOF' > ~/dods-device-map.txt
OUTPUT_DEVICE=/dev/replace-me
OUTPUT_UUID=replace-me
EOF`,
      explain:
        "Only needed when your output is USB. This keeps Step 3 compatible without requiring device commands during yt-dlp setup.",
    },
  ],
};

export const ingestSteps: Record<InputKind, RunbookStep> = {
  drive: {
    title: "Step 2: Ingest mounted media",
    summary:
      "Mount the source drive and copy into ~/dods/incoming before normalization.",
    commands: [
      {
        id: "drive-dependencies",
        command: "sudo apt update && sudo apt install -y rsync",
        explain: "Ensure rsync is available to safely copy files.",
      },
      {
        id: "drive-mount-dir",
        command: "sudo mkdir -p /mnt/source-media",
        explain:
          "Creates a dedicated mountpoint so you do not mount over random paths.",
      },
      {
        id: "drive-mount",
        command: "sudo mount /dev/INPUT_DEVICE_PARTITION /mnt/source-media",
        explain:
          "Mounts the source drive identified in ~/dods-device-map.txt. Replace INPUT_DEVICE_PARTITION with the actual partition.",
      },
      {
        id: "drive-copy",
        command: "rsync -avh --progress /mnt/source-media/ ~/dods/incoming/",
        explain:
          "Copies source media into your controlled workspace with progress and repeatable behavior.",
      },
      {
        id: "drive-umount",
        command: "sudo umount /mnt/source-media",
        explain:
          "Cleanly detaches the input device after copy to avoid data corruption.",
      },
    ],
  },
  dvd: {
    title: "Step 2: Ingest DVD",
    summary:
      "Rip from optical media into ~/dods/incoming/dvd and verify output files.",
    commands: [
      {
        id: "dvd-dependencies",
        command: "sudo snap install makemkv || echo 'makemkv snap install'",
        explain:
          "Ensure makemkv is available for ripping DVDs (often installed via snap).",
      },
      {
        id: "dvd-folder",
        command: "mkdir -p ~/dods/incoming/dvd ~/dods/library/movies",
        explain: "Prepares incoming and library folders used by the DVD path.",
      },
      {
        id: "dvd-rip",
        command: "makemkvcon mkv disc:0 all ~/dods/incoming/dvd",
        explain:
          "Rips all DVD titles from disc 0 into MKV files inside your incoming folder.",
      },
      {
        id: "dvd-verify",
        command: "find ~/dods/incoming/dvd -type f -name '*.mkv'",
        explain:
          "Lists ripped MKV files so you can confirm the ingest step succeeded.",
      },
      {
        id: "dvd-stage-library",
        command:
          "rsync -avh --progress ~/dods/incoming/dvd/ ~/dods/library/movies/",
        explain:
          "Moves verified ripped files into the main library path used for final export.",
      },
    ],
  },
  cd: {
    title: "Step 2: Ingest CD audio",
    summary:
      "Rip tracks with abcde, then stage cleaned audio into ~/dods/library/music.",
    commands: [
      {
        id: "cd-dependencies",
        command: "sudo apt update && sudo apt install -y abcde flac rsync",
        explain: "Install the CD ripper natively and the FLAC encoder.",
      },
      {
        id: "cd-folder",
        command: "mkdir -p ~/dods/incoming/music ~/dods/library/music",
        explain:
          "Prepares deterministic folders for raw and final audio files.",
      },
      {
        id: "cd-rip",
        command: "abcde -o flac -d /dev/cdrom",
        explain:
          "Rips the audio CD to lossless FLAC files using the optical drive device.",
      },
      {
        id: "cd-verify",
        command:
          "find . -maxdepth 3 -type f \\( -name '*.flac' -o -name '*.mp3' \\)",
        explain:
          "Shows new audio files after ripping so you can verify output before export.",
      },
      {
        id: "cd-stage-library",
        command:
          "rsync -avh --progress ~/dods/incoming/music/ ~/dods/library/music/",
        explain:
          "Stages your cleaned music into the canonical library folder for final delivery.",
      },
    ],
  },
  bluray: {
    title: "Step 2: Ingest Blu-ray",
    summary:
      "Rip Blu-ray titles and verify them before placing files in the library.",
    commands: [
      {
        id: "bluray-dependencies",
        command: "sudo snap install makemkv ffmpeg || echo 'ensure installed'",
        explain:
          "Ensure makemkv is available for ripping and ffmpeg for ffprobe.",
      },
      {
        id: "bluray-folder",
        command: "mkdir -p ~/dods/incoming/bluray ~/dods/library/movies",
        explain:
          "Prepares folders for large Blu-ray assets and final movie organization.",
      },
      {
        id: "bluray-rip",
        command: "makemkvcon mkv disc:0 all ~/dods/incoming/bluray",
        explain:
          "Extracts Blu-ray titles from disc 0 into your incoming folder.",
      },
      {
        id: "bluray-verify",
        command: "ffprobe ~/dods/incoming/bluray/*.mkv | head",
        explain:
          "Quickly inspects metadata to confirm files are valid and readable.",
      },
      {
        id: "bluray-stage-library",
        command:
          "rsync -avh --progress ~/dods/incoming/bluray/ ~/dods/library/movies/",
        explain:
          "Copies selected Blu-ray files into the final library path for export.",
      },
    ],
  },
  none: {
    title: "Step 2: Ingest with yt-dlp",
    summary:
      "Teach both single-video and playlist workflows using your yt-dlp config for cleaner commands.",
    commands: [
      {
        id: "none-dependencies",
        command:
          "sudo apt update && sudo apt install -y yt-dlp ffmpeg python3 rsync",
        explain:
          "Ensures the video tools and rsync are explicitly installed before starting.",
      },
      {
        id: "none-show-formats",
        command: 'yt-dlp -F "https://example.com/watch?v=..."',
        explain:
          "Show available media formats for one URL before picking quality/container strategy.",
      },
      {
        id: "none-video-single-mp4",
        command: 'yt-dlp "https://example.com/watch?v=..."',
        explain:
          "Download one video as an MP4 directly out of the box using your default config.",
      },
      {
        id: "none-video-playlist-mp4",
        command:
          "yt-dlp --yes-playlist " +
          '-o "~/dods/downloads/video/%(playlist_title)s/%(playlist_index,autonumber)s-%(title)s.%(ext)s" ' +
          '"https://example.com/playlist?list=..."',
        explain:
          "Download a full playlist. We override the output path from your config to group them into a folder.",
      },
      {
        id: "none-audio-single-mp3",
        command:
          "yt-dlp -x --audio-format mp3 --audio-quality 0 " +
          '-o "~/dods/downloads/audio/%(title)s.%(ext)s" ' +
          '"https://example.com/watch?v=..."',
        explain:
          "Download one URL as an MP3 audio file, overriding your video config for this one command.",
      },
      {
        id: "none-audio-playlist-mp3",
        command:
          "yt-dlp --yes-playlist -x --audio-format mp3 --audio-quality 0 " +
          '-o "~/dods/downloads/audio/%(playlist_title)s/%(playlist_index,autonumber)s-%(title)s.%(ext)s" ' +
          '"https://example.com/playlist?list=..."',
        explain:
          "Download a playlist as MP3 files with stable ordering overriding your config.",
      },
      {
        id: "none-stage-library",
        command: "rsync -avh --progress ~/dods/downloads/ ~/dods/library/",
        explain:
          "Stage downloaded media into the library path so finalize/export commands stay consistent.",
      },
    ],
  },
};

export const finalizeSteps: Record<OutputKind, RunbookStep> = {
  usb: {
    title: "Step 3: Finalize to USB",
    summary:
      "Use your saved OUTPUT_* values to mount and sync to the correct removable drive.",
    commands: [
      {
        id: "usb-map-check",
        command: "cat ~/dods-device-map.txt",
        explain:
          "Re-check output device/UUID so you do not copy media onto the source drive by mistake.",
      },
      {
        id: "usb-mount-dir",
        command: "sudo mkdir -p /mnt/export-target",
        explain:
          "Creates a clean mountpoint dedicated to the final export drive.",
      },
      {
        id: "usb-mount",
        command: "sudo mount /dev/OUTPUT_DEVICE_PARTITION /mnt/export-target",
        explain: "Mounts the export target listed in your UUID map file.",
      },
      {
        id: "usb-sync",
        command: "rsync -avh --progress ~/dods/library/ /mnt/export-target/",
        explain:
          "Performs the final library sync to your output device with visible progress.",
      },
      {
        id: "usb-unmount",
        command: "sync && sudo umount /mnt/export-target",
        explain:
          "Flushes writes and unmounts safely before removing the USB drive.",
      },
    ],
  },
  directory: {
    title: "Step 3: Finalize to local directory",
    summary:
      "Export the finished library into a stable folder on local storage.",
    commands: [
      {
        id: "dir-export-folder",
        command: "mkdir -p ~/dods/export",
        explain:
          "Ensures there is a dedicated export folder separate from incoming/library.",
      },
      {
        id: "dir-sync",
        command: "rsync -avh --progress ~/dods/library/ ~/dods/export/",
        explain:
          "Copies your finalized library into the local export location.",
      },
      {
        id: "dir-verify",
        command: "find ~/dods/export -maxdepth 2 -type f | head",
        explain:
          "Quick sanity check that export files are present and browsable.",
      },
    ],
  },
  smartphone: {
    title: "Step 3: Finalize for smartphone playback",
    summary:
      "Create a phone-friendly export set before copying to mobile storage or apps.",
    commands: [
      {
        id: "phone-folder",
        command: "mkdir -p ~/dods/export/phone",
        explain:
          "Creates a dedicated folder for phone-safe transcodes and copies.",
      },
      {
        id: "phone-transcode",
        command:
          "ffmpeg -i ~/dods/library/input.mkv -c:v libx264 -preset medium -crf 23 -c:a aac ~/dods/export/phone/output.mp4",
        explain: "Builds a direct-play MP4/AAC file that works on most phones.",
      },
      {
        id: "phone-sync",
        command:
          "rsync -avh --progress ~/dods/export/phone/ ~/dods/export/mobile-ready/",
        explain:
          "Stages the phone-ready files in one folder for final transfer or app import.",
      },
    ],
  },
  dap: {
    title: "Step 3: Finalize for DAP",
    summary: "Build a tag-friendly music folder and copy it as plain files.",
    commands: [
      {
        id: "dap-folder",
        command: "mkdir -p ~/dods/export/dap",
        explain:
          "Prepares an export folder tailored to DAP-style library browsing.",
      },
      {
        id: "dap-sync",
        command:
          "rsync -avh --progress ~/dods/library/music/ ~/dods/export/dap/",
        explain:
          "Copies your cleaned music library into the DAP export location.",
      },
      {
        id: "dap-verify",
        command: "find ~/dods/export/dap -type f | head",
        explain:
          "Confirms tracks exist and folder structure is ready for device sync.",
      },
    ],
  },
};

export const automationStep: RunbookStep = {
  title: "Step 4: Automate RSS playlist downloads",
  summary:
    "Use playlist RSS feeds as source of truth. If output media is mounted, download there; if not, daily fallback downloads to local storage.",
  commands: [
    {
      id: "auto-dirs",
      command:
        "mkdir -p ~/dods/{scripts,automation,logs,downloads/{daily,output}} ~/.config/systemd/user",
      explain:
        "Creates folders for scripts, automation config, logs, and both output targets.",
    },
    {
      id: "auto-rss-feeds",
      command: String.raw`cat <<'EOF' > ~/dods/automation/rss-feeds.txt
# One feed URL per line
# YouTube playlist RSS format:
# https://www.youtube.com/feeds/videos.xml?playlist_id=PL_REPLACE_ME
https://www.youtube.com/feeds/videos.xml?playlist_id=PL_REPLACE_ME
EOF`,
      explain: "Add one or more playlist RSS feed URLs here.",
    },
    {
      id: "auto-rss-env",
      command: String.raw`cat <<'EOF' > ~/dods/automation/.env
DOWNLOAD_MODE="video"          # video | audio
AUDIO_FORMAT="mp3"
DEFAULT_DEST="$HOME/dods/downloads/daily"
OUTPUT_UUID="replace-me-if-using-usb-phone-dap"
FEED_FILE="$HOME/dods/automation/rss-feeds.txt"
ARCHIVE_FILE="$HOME/dods/automation/download-archive.txt"
LOG_FILE="$HOME/dods/logs/rss-download.log"
EOF`,
      explain:
        "Controls output mode and routing logic (mounted output UUID vs daily local destination).",
    },
    {
      id: "auto-rss-reader-script",
      command: String.raw`cat <<'EOF' > ~/dods/scripts/dods-rss-links.py
#!/usr/bin/env python3
import sys
import urllib.request
import xml.etree.ElementTree as ET

xml = urllib.request.urlopen(sys.argv[1], timeout=20).read()
root = ET.fromstring(xml)
atom = {'a': 'http://www.w3.org/2005/Atom'}

for entry in root.findall('a:entry', atom):
    link = entry.find('a:link', atom)
    if link is not None and link.attrib.get('href'):
        print(link.attrib['href'])
EOF`,
      explain:
        "Small RSS reader that emits per-video URLs from each playlist feed.",
    },
    {
      id: "auto-rss-download-script",
      command: String.raw`cat <<'EOF' > ~/dods/scripts/dods-rss-download.sh
#!/usr/bin/env bash
set -euo pipefail

source "$HOME/dods/automation/.env"
MODE="\${1:-auto}" # auto | output-only
mkdir -p "$(dirname "$LOG_FILE")" "$DEFAULT_DEST"

TARGET_BASE="$DEFAULT_DEST"
OUTPUT_MOUNT=""
if [[ -n "\${OUTPUT_UUID:-}" ]]; then
  OUTPUT_MOUNT="$(findmnt -nr -o TARGET "/dev/disk/by-uuid/$OUTPUT_UUID" || true)"
fi

if [[ "$MODE" == "output-only" ]]; then
  [[ -z "$OUTPUT_MOUNT" ]] && exit 0
  TARGET_BASE="$OUTPUT_MOUNT"
elif [[ -n "$OUTPUT_MOUNT" ]]; then
  TARGET_BASE="$OUTPUT_MOUNT"
fi

TARGET_DIR="$TARGET_BASE/dods-rss"
mkdir -p "$TARGET_DIR"

while IFS= read -r feed; do
  [[ -z "$feed" || "$feed" =~ ^# ]] && continue
  while IFS= read -r url; do
    [[ -z "$url" ]] && continue
    if [[ "\${DOWNLOAD_MODE:-video}" == "audio" ]]; then
      yt-dlp -x --audio-format "\${AUDIO_FORMAT:-mp3}" --audio-quality 0 \
        --download-archive "$ARCHIVE_FILE" \
        -o "$TARGET_DIR/%(title)s.%(ext)s" \
        "$url"
    else
      yt-dlp --download-archive "$ARCHIVE_FILE" \
        -o "$TARGET_DIR/%(title)s.%(ext)s" \
        "$url"
    fi
  done < <("$HOME/dods/scripts/dods-rss-links.py" "$feed")
done < "$FEED_FILE" >> "$LOG_FILE" 2>&1

echo "$(date -Is) rss download complete -> $TARGET_DIR" >> "$LOG_FILE"
EOF`,
      explain:
        "Core automation script: reads RSS items, deduplicates via archive file, and routes downloads by output availability.",
    },
    {
      id: "auto-rss-chmod",
      command:
        "chmod +x ~/dods/scripts/dods-rss-links.py ~/dods/scripts/dods-rss-download.sh",
      explain: "Marks RSS reader and downloader scripts executable.",
    },
    {
      id: "auto-systemd-services",
      command: String.raw`cat <<'EOF' > ~/.config/systemd/user/dods-rss-daily.service
[Unit]
Description=DODS RSS downloader (daily fallback)

[Service]
Type=oneshot
ExecStart=%h/dods/scripts/dods-rss-download.sh auto
EOF

cat <<'EOF' > ~/.config/systemd/user/dods-rss-output.service
[Unit]
Description=DODS RSS downloader (output-mounted check)

[Service]
Type=oneshot
ExecStart=%h/dods/scripts/dods-rss-download.sh output-only
EOF`,
      explain:
        "Defines separate services for daily fallback and output-mounted download checks.",
    },
    {
      id: "auto-systemd-timers",
      command: String.raw`cat <<'EOF' > ~/.config/systemd/user/dods-rss-daily.timer
[Unit]
Description=Run RSS downloader daily

[Timer]
OnCalendar=daily
Persistent=true

[Install]
WantedBy=timers.target
EOF

cat <<'EOF' > ~/.config/systemd/user/dods-rss-output.timer
[Unit]
Description=Check output media and download RSS items

[Timer]
OnBootSec=3min
OnUnitActiveSec=10min
Persistent=true

[Install]
WantedBy=timers.target
EOF`,
      explain:
        "Daily timer handles local fallback; 10-minute timer checks for mounted output and downloads there when present.",
    },
    {
      id: "auto-systemctl-enable",
      command: String.raw`systemctl --user daemon-reload
systemctl --user enable --now dods-rss-daily.timer dods-rss-output.timer
systemctl --user start dods-rss-daily.service`,
      explain: "Enables both timers and runs one immediate daily-mode test.",
    },
    {
      id: "auto-systemctl-verify",
      command: String.raw`systemctl --user status dods-rss-daily.timer dods-rss-output.timer --no-pager
tail -n 60 ~/dods/logs/rss-download.log`,
      explain: "Shows timer status and recent RSS download logs.",
    },
  ],
};

export const jellyfinSteps: Record<InputKind, RunbookStep> = {
  drive: {
    title: "Step 5: Media Server (Jellyfin)",
    summary:
      "Install Docker and run Jellyfin to serve your entire media library over the network.",
    commands: [], // Will fill dynamically below to avoid massive duplication
  },
  dvd: {
    title: "Step 5: Media Server (Jellyfin)",
    summary:
      "Install Docker and run Jellyfin to serve your ripped movies and TV shows over the network.",
    commands: [],
  },
  cd: {
    title: "Step 5: Media Server (Jellyfin)",
    summary:
      "Install Docker and run Jellyfin to serve your ripped music over the network.",
    commands: [],
  },
  bluray: {
    title: "Step 5: Media Server (Jellyfin)",
    summary:
      "Install Docker and run Jellyfin to serve your Blu-ray movies over the network.",
    commands: [],
  },
  none: {
    title: "Step 5: Media Server (Jellyfin)",
    summary:
      "Install Docker and run Jellyfin to serve both your yt-dlp video and audio over the network.",
    commands: [],
  },
};

const dockerInstallCommands: RunbookCommand[] = [
  {
    id: "jellyfin-docker-key",
    command: String.raw`sudo apt update
sudo apt install -y ca-certificates curl
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc`,
    explain: "Installs certificates and adds Docker's official GPG key.",
  },
  {
    id: "jellyfin-docker-repo",
    command: String.raw`sudo tee /etc/apt/sources.list.d/docker.sources <<EOF
Types: deb
URIs: https://download.docker.com/linux/ubuntu
Suites: $(. /etc/os-release && echo "\${UBUNTU_CODENAME:-$VERSION_CODENAME}")
Components: stable
Architectures: $(dpkg --print-architecture)
Signed-By: /etc/apt/keyrings/docker.asc
EOF
sudo apt update`,
    explain: "Adds the Docker repository to your package manager sources.",
  },
  {
    id: "jellyfin-docker-install",
    command:
      "sudo apt install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin",
    explain: "Installs Docker Engine and Docker Compose.",
  },
  {
    id: "jellyfin-mkdir",
    command: "mkdir -p ~/dods/jellyfin",
    explain: "Creates a dedicated folder to house your Jellyfin configuration.",
  },
];

function buildComposeCommand(volumes: string[]): RunbookCommand {
  const volumesYaml = volumes.map((v) => `      - ${v}`).join("\n");
  return {
    id: "jellyfin-compose-create",
    command: String.raw`cat <<'EOF' > ~/dods/jellyfin/docker-compose.yml
services:
  jellyfin:
    image: lscr.io/linuxserver/jellyfin:latest
    container_name: jellyfin
    environment:
      - PUID=1000
      - PGID=1000
      - TZ=Etc/UTC
    volumes:
      - ~/dods/jellyfin/config:/config
${volumesYaml}
    ports:
      - 8096:8096
      - 8920:8920
      - 7359:7359/udp
      - 1900:1900/udp
    restart: unless-stopped
EOF`,
    explain:
      "Generates docker-compose.yml mapping Jellyfin precisely to your DODS library paths.",
  };
}

const composeUpCommand: RunbookCommand = {
  id: "jellyfin-compose-up",
  command: "cd ~/dods/jellyfin && sudo docker compose up -d",
  explain:
    "Downloads and starts Jellyfin in the background. Visit http://YOUR_IP:8096 to finish setup.",
};

jellyfinSteps.drive.commands = [
  ...dockerInstallCommands,
  buildComposeCommand([
    "~/dods/library/movies:/data/movies",
    "~/dods/library/tvshows:/data/tvshows",
    "~/dods/library/music:/data/music",
  ]),
  composeUpCommand,
];

jellyfinSteps.dvd.commands = [
  ...dockerInstallCommands,
  buildComposeCommand([
    "~/dods/library/movies:/data/movies",
    "~/dods/library/tvshows:/data/tvshows",
  ]),
  composeUpCommand,
];

jellyfinSteps.bluray.commands = [
  ...dockerInstallCommands,
  buildComposeCommand(["~/dods/library/movies:/data/movies"]),
  composeUpCommand,
];

jellyfinSteps.cd.commands = [
  ...dockerInstallCommands,
  buildComposeCommand(["~/dods/library/music:/data/music"]),
  composeUpCommand,
];

jellyfinSteps.none.commands = [
  ...dockerInstallCommands,
  buildComposeCommand([
    "~/dods/downloads/video:/data/video",
    "~/dods/downloads/audio:/data/audio",
  ]),
  composeUpCommand,
];

export const tailscaleStep: RunbookStep = {
  title: "Step 6: Remote Access (Tailscale)",
  summary:
    "Install a secure, zero-config VPN mesh so you can watch your Jellyfin media securely from your phone or laptop anywhere in the world.",
  commands: [
    {
      id: "tailscale-install",
      command: "curl -fsSL https://tailscale.com/install.sh | sh",
      explain:
        "Downloads and runs the official Tailscale installer for Ubuntu/Linux.",
    },
    {
      id: "tailscale-up",
      command: "sudo tailscale up",
      explain:
        "Authenticates this machine to your Tailscale network. Click the link it provides to log in.",
    },
    {
      id: "tailscale-ip",
      command: "tailscale ip -4",
      explain:
        "Shows your server's new Tailscale IP. In Jellyfin, this is the IP address you will connect to on port 8096 (e.g., http://100.x.y.z:8096).",
    },
    {
      id: "tailscale-download",
      command:
        "# Now go to https://tailscale.com/download to download on your own device.",
      explain:
        "Install the Tailscale app on your phone, laptop, or whatever device you wish to watch on. Log in with the same account, and use the IP from above to connect to your Jellyfin server remotely.",
    },
  ],
};

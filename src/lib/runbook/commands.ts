import type { InputKind, OutputKind } from '../content'

export type RunbookCommand = {
  id: string
  command: string
  explain: string
}

export type RunbookStep = {
  title: string
  summary: string
  commands: RunbookCommand[]
}

export const setupStep: RunbookStep = {
  title: 'Step 1: Workspace + UUID map',
  summary:
    'Build your workspace first, then map input/output UUIDs into ~/dods-device-map.txt so you never copy in the wrong direction.',
  commands: [
    {
      id: 'setup-workspace',
      command: 'mkdir -p ~/dods/{incoming,library,export,logs}',
      explain: 'Creates a stable folder layout for every track so all later commands can use predictable paths.'
    },
    {
      id: 'setup-lsblk',
      command: 'lsblk -e7 -o NAME,PATH,TRAN,SIZE,FSTYPE,LABEL,UUID,MOUNTPOINT',
      explain:
        'Shows connected storage devices with UUIDs, labels, and mountpoints. Use this to identify which device is input vs output.'
    },
    {
      id: 'setup-blkid',
      command: 'sudo blkid',
      explain:
        'Confirms filesystem UUID values straight from the block devices. Cross-check with lsblk before any mount or copy.'
    },
    {
      id: 'setup-template',
      command: String.raw`cat <<'EOF' > ~/dods-device-map.txt
INPUT_DEVICE=/dev/replace-me
INPUT_UUID=replace-me
OUTPUT_DEVICE=/dev/replace-me
OUTPUT_UUID=replace-me
EOF`,
      explain:
        'Creates a device-map file in your home folder. Fill in real input/output IDs so everyone can verify direction before rsync.'
    },
    {
      id: 'setup-edit-map',
      command: 'nano ~/dods-device-map.txt',
      explain:
        'Edit the template with the real values from lsblk/blkid. Keep this file open while running ingest and export steps.'
    },
    {
      id: 'setup-review-map',
      command: 'cat ~/dods-device-map.txt',
      explain:
        'Final preflight check. Confirm input and output are different devices before copying anything.'
    }
  ]
}

export const ingestSteps: Record<InputKind, RunbookStep> = {
  drive: {
    title: 'Step 2: Ingest mounted media',
    summary: 'Mount the source drive and copy into ~/dods/incoming before normalization.',
    commands: [
      {
        id: 'drive-mount-dir',
        command: 'sudo mkdir -p /mnt/source-media',
        explain: 'Creates a dedicated mountpoint so you do not mount over random paths.'
      },
      {
        id: 'drive-mount',
        command: 'sudo mount /dev/INPUT_DEVICE_PARTITION /mnt/source-media',
        explain:
          'Mounts the source drive identified in ~/dods-device-map.txt. Replace INPUT_DEVICE_PARTITION with the actual partition.'
      },
      {
        id: 'drive-copy',
        command: 'rsync -avh --progress /mnt/source-media/ ~/dods/incoming/',
        explain: 'Copies source media into your controlled workspace with progress and repeatable behavior.'
      },
      {
        id: 'drive-umount',
        command: 'sudo umount /mnt/source-media',
        explain: 'Cleanly detaches the input device after copy to avoid data corruption.'
      }
    ]
  },
  dvd: {
    title: 'Step 2: Ingest DVD',
    summary: 'Rip from optical media into ~/dods/incoming/dvd and verify output files.',
    commands: [
      {
        id: 'dvd-folder',
        command: 'mkdir -p ~/dods/incoming/dvd ~/dods/library/movies',
        explain: 'Prepares incoming and library folders used by the DVD path.'
      },
      {
        id: 'dvd-rip',
        command: 'makemkvcon mkv disc:0 all ~/dods/incoming/dvd',
        explain: 'Rips all DVD titles from disc 0 into MKV files inside your incoming folder.'
      },
      {
        id: 'dvd-verify',
        command: "find ~/dods/incoming/dvd -type f -name '*.mkv'",
        explain: 'Lists ripped MKV files so you can confirm the ingest step succeeded.'
      },
      {
        id: 'dvd-stage-library',
        command: 'rsync -avh --progress ~/dods/incoming/dvd/ ~/dods/library/movies/',
        explain: 'Moves verified ripped files into the main library path used for final export.'
      }
    ]
  },
  cd: {
    title: 'Step 2: Ingest CD audio',
    summary: 'Rip tracks with abcde, then stage cleaned audio into ~/dods/library/music.',
    commands: [
      {
        id: 'cd-folder',
        command: 'mkdir -p ~/dods/incoming/music ~/dods/library/music',
        explain: 'Prepares deterministic folders for raw and final audio files.'
      },
      {
        id: 'cd-rip',
        command: 'abcde -o flac -d /dev/cdrom',
        explain: 'Rips the audio CD to lossless FLAC files using the optical drive device.'
      },
      {
        id: 'cd-verify',
        command: "find . -maxdepth 3 -type f \\( -name '*.flac' -o -name '*.mp3' \\)",
        explain: 'Shows new audio files after ripping so you can verify output before export.'
      },
      {
        id: 'cd-stage-library',
        command: 'rsync -avh --progress ~/dods/incoming/music/ ~/dods/library/music/',
        explain: 'Stages your cleaned music into the canonical library folder for final delivery.'
      }
    ]
  },
  bluray: {
    title: 'Step 2: Ingest Blu-ray',
    summary: 'Rip Blu-ray titles and verify them before placing files in the library.',
    commands: [
      {
        id: 'bluray-folder',
        command: 'mkdir -p ~/dods/incoming/bluray ~/dods/library/movies',
        explain: 'Prepares folders for large Blu-ray assets and final movie organization.'
      },
      {
        id: 'bluray-rip',
        command: 'makemkvcon mkv disc:0 all ~/dods/incoming/bluray',
        explain: 'Extracts Blu-ray titles from disc 0 into your incoming folder.'
      },
      {
        id: 'bluray-verify',
        command: 'ffprobe ~/dods/incoming/bluray/*.mkv | head',
        explain: 'Quickly inspects metadata to confirm files are valid and readable.'
      },
      {
        id: 'bluray-stage-library',
        command: 'rsync -avh --progress ~/dods/incoming/bluray/ ~/dods/library/movies/',
        explain: 'Copies selected Blu-ray files into the final library path for export.'
      }
    ]
  },
  none: {
    title: 'Step 2: Ingest with yt-dlp',
    summary: 'Download source media from URLs and organize under the same folder strategy.',
    commands: [
      {
        id: 'none-folder',
        command: 'mkdir -p ~/dods/incoming ~/dods/library',
        explain: 'Creates the same incoming/library structure used by physical-media tracks.'
      },
      {
        id: 'none-download',
        command: String.raw`yt-dlp -f "bv*+ba/b" --merge-output-format mp4 \
  -o "~/dods/incoming/%(uploader)s/%(title)s.%(ext)s" \
  "https://example.com/watch?v=..."`,
        explain: 'Downloads and merges media into MP4, organized by uploader/title inside ~/dods/incoming.'
      },
      {
        id: 'none-verify',
        command: 'find ~/dods/incoming -type f | head',
        explain: 'Confirms that files were downloaded and placed into incoming folders as expected.'
      },
      {
        id: 'none-stage-library',
        command: 'rsync -avh --progress ~/dods/incoming/ ~/dods/library/',
        explain: 'Promotes downloaded assets into the final library path before export.'
      }
    ]
  }
}

export const finalizeSteps: Record<OutputKind, RunbookStep> = {
  usb: {
    title: 'Step 3: Finalize to USB',
    summary: 'Use your saved OUTPUT_* values to mount and sync to the correct removable drive.',
    commands: [
      {
        id: 'usb-map-check',
        command: 'cat ~/dods-device-map.txt',
        explain: 'Re-check output device/UUID so you do not copy media onto the source drive by mistake.'
      },
      {
        id: 'usb-mount-dir',
        command: 'sudo mkdir -p /mnt/export-target',
        explain: 'Creates a clean mountpoint dedicated to the final export drive.'
      },
      {
        id: 'usb-mount',
        command: 'sudo mount /dev/OUTPUT_DEVICE_PARTITION /mnt/export-target',
        explain: 'Mounts the export target listed in your UUID map file.'
      },
      {
        id: 'usb-sync',
        command: 'rsync -avh --progress ~/dods/library/ /mnt/export-target/',
        explain: 'Performs the final library sync to your output device with visible progress.'
      },
      {
        id: 'usb-unmount',
        command: 'sync && sudo umount /mnt/export-target',
        explain: 'Flushes writes and unmounts safely before removing the USB drive.'
      }
    ]
  },
  directory: {
    title: 'Step 3: Finalize to local directory',
    summary: 'Export the finished library into a stable folder on local storage.',
    commands: [
      {
        id: 'dir-export-folder',
        command: 'mkdir -p ~/dods/export',
        explain: 'Ensures there is a dedicated export folder separate from incoming/library.'
      },
      {
        id: 'dir-sync',
        command: 'rsync -avh --progress ~/dods/library/ ~/dods/export/',
        explain: 'Copies your finalized library into the local export location.'
      },
      {
        id: 'dir-verify',
        command: 'find ~/dods/export -maxdepth 2 -type f | head',
        explain: 'Quick sanity check that export files are present and browsable.'
      }
    ]
  },
  smartphone: {
    title: 'Step 3: Finalize for smartphone playback',
    summary: 'Create a phone-friendly export set before copying to mobile storage or apps.',
    commands: [
      {
        id: 'phone-folder',
        command: 'mkdir -p ~/dods/export/phone',
        explain: 'Creates a dedicated folder for phone-safe transcodes and copies.'
      },
      {
        id: 'phone-transcode',
        command: 'ffmpeg -i ~/dods/library/input.mkv -c:v libx264 -preset medium -crf 23 -c:a aac ~/dods/export/phone/output.mp4',
        explain: 'Builds a direct-play MP4/AAC file that works on most phones.'
      },
      {
        id: 'phone-sync',
        command: 'rsync -avh --progress ~/dods/export/phone/ ~/dods/export/mobile-ready/',
        explain: 'Stages the phone-ready files in one folder for final transfer or app import.'
      }
    ]
  },
  dap: {
    title: 'Step 3: Finalize for DAP',
    summary: 'Build a tag-friendly music folder and copy it as plain files.',
    commands: [
      {
        id: 'dap-folder',
        command: 'mkdir -p ~/dods/export/dap',
        explain: 'Prepares an export folder tailored to DAP-style library browsing.'
      },
      {
        id: 'dap-sync',
        command: 'rsync -avh --progress ~/dods/library/music/ ~/dods/export/dap/',
        explain: 'Copies your cleaned music library into the DAP export location.'
      },
      {
        id: 'dap-verify',
        command: 'find ~/dods/export/dap -type f | head',
        explain: 'Confirms tracks exist and folder structure is ready for device sync.'
      }
    ]
  }
}

export const automationStep: RunbookStep = {
  title: 'Step 4: Automate ongoing sync',
  summary:
    'Build a reusable automation pipeline so exporting happens in the background instead of repeating manual commands.',
  commands: [
    {
      id: 'auto-dirs',
      command: 'mkdir -p ~/dods/{scripts,automation,logs,export/auto} ~/.config/systemd/user',
      explain: 'Creates folders for scripts, automation config, logs, and systemd user units.'
    },
    {
      id: 'auto-env',
      command: String.raw`cat <<'EOF' > ~/dods/automation/.env
SOURCE_DIR="$HOME/dods/library"
DEST_DIR="$HOME/dods/export/auto"
OUTPUT_UUID="replace-me-for-usb-or-leave-empty"
RSYNC_FLAGS="-avh --delete --progress"
EOF`,
      explain:
        'Defines the automation config. For USB automation, set OUTPUT_UUID from ~/dods-device-map.txt. For local directory automation, leave OUTPUT_UUID empty.'
    },
    {
      id: 'auto-script',
      command: String.raw`cat <<'EOF' > ~/dods/scripts/dods-auto-sync.sh
#!/usr/bin/env bash
set -euo pipefail

source "$HOME/dods/automation/.env"
LOG_FILE="$HOME/dods/logs/auto-sync.log"
mkdir -p "$(dirname "$LOG_FILE")"
TARGET_PATH="$DEST_DIR"

if [[ -n "\${OUTPUT_UUID:-}" ]]; then
  TARGET_PATH="$(findmnt -nr -o TARGET "/dev/disk/by-uuid/$OUTPUT_UUID" || true)"
  [[ -z "$TARGET_PATH" ]] && exit 0
fi

# shellcheck disable=SC2086
rsync $RSYNC_FLAGS "$SOURCE_DIR"/ "$TARGET_PATH"/ >> "$LOG_FILE" 2>&1
echo "$(date -Is) sync complete to $TARGET_PATH" >> "$LOG_FILE"
EOF`,
      explain:
        'Creates a compact sync script. It reads your config, resolves the mounted target (or exits if absent), then runs rsync with logging.'
    },
    {
      id: 'auto-chmod',
      command: 'chmod +x ~/dods/scripts/dods-auto-sync.sh',
      explain: 'Marks the automation script executable so systemd can run it.'
    },
    {
      id: 'auto-service',
      command: String.raw`cat <<'EOF' > ~/.config/systemd/user/dods-auto-sync.service
[Unit]
Description=DODS automatic media sync

[Service]
Type=oneshot
ExecStart=%h/dods/scripts/dods-auto-sync.sh
EOF`,
      explain: 'Defines a user-level systemd service that runs one sync job.'
    },
    {
      id: 'auto-timer',
      command: String.raw`cat <<'EOF' > ~/.config/systemd/user/dods-auto-sync.timer
[Unit]
Description=Run DODS automatic media sync every 3 minutes

[Timer]
OnBootSec=2min
OnUnitActiveSec=3min
Persistent=true

[Install]
WantedBy=timers.target
EOF`,
      explain: 'Defines a timer to run the sync service repeatedly and survive reboots.'
    },
    {
      id: 'auto-enable',
      command: String.raw`systemctl --user daemon-reload
systemctl --user enable --now dods-auto-sync.timer
systemctl --user start dods-auto-sync.service`,
      explain: 'Loads unit files, enables the recurring timer, and runs one immediate test sync.'
    },
    {
      id: 'auto-verify',
      command: String.raw`systemctl --user status dods-auto-sync.timer --no-pager
tail -n 40 ~/dods/logs/auto-sync.log`,
      explain: 'Confirms the timer is active and shows recent sync logs for troubleshooting.'
    }
  ]
}

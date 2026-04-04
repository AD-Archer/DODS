export type InputKind = 'drive' | 'dvd' | 'cd' | 'bluray' | 'none'
export type OutputKind = 'usb' | 'directory' | 'smartphone' | 'dap'

export type NavLink = {
  id: string
  label: string
}

export type PickerOption<T extends string> = {
  id: T
  label: string
  eyebrow: string
  detail: string
}

export type IngestPlan = {
  title: string
  summary: string
  tools: string[]
  workflow: string
  outputGoal: string
  commands: string
}

export type OutputPlan = {
  title: string
  summary: string
  workflow: string
  formatAdvice: string
  warning?: string
}

export type InfoCard = {
  title: string
  text: string
}

export type HeroStat = {
  label: string
  value: string
  text: string
}

export type TimelineMoment = {
  step: string
  title: string
  text: string
}

export type CliCard = {
  command: string
  title: string
  text: string
}

export const navLinks: NavLink[] = [
  { id: 'planner', label: 'Planner' },
  { id: 'workflow', label: 'Build flow' },
  { id: 'cli', label: 'CLI primer' },
  { id: 'timewarrior', label: 'Timewarrior' },
  { id: 'automation', label: 'Automation' }
]

export const heroStats: HeroStat[] = [
  {
    label: 'Focus',
    value: 'Advanced automation',
    text: 'Learn how udev, systemd, and media tools become one pipeline.'
  },
  {
    label: 'Inputs',
    value: 'Disc or URL',
    text: 'CD, DVD, Blu-ray, existing files, or yt-dlp if you have no physical media.'
  },
  {
    label: 'Ship',
    value: 'Files you can use',
    text: 'Leave with a working server plus a real folder of media you can browse.'
  }
]

export const inputOptions: PickerOption<InputKind>[] = [
  {
    id: 'drive',
    label: 'Drive with media',
    eyebrow: 'Mounted filesystem',
    detail: 'Copy existing files from a drive or camera-style storage.'
  },
  {
    id: 'dvd',
    label: 'DVD',
    eyebrow: 'Video disc',
    detail: 'Rip a movie disc into a clean folder of MKV files.'
  },
  {
    id: 'cd',
    label: 'CD',
    eyebrow: 'Audio disc',
    detail: 'Rip audio into tagged files with album folders.'
  },
  {
    id: 'bluray',
    label: 'Blu-ray',
    eyebrow: 'High-bitrate disc',
    detail: 'Use the Blu-ray path when you want the full disc workflow.'
  },
  {
    id: 'none',
    label: 'None',
    eyebrow: 'No physical media',
    detail: 'Default to yt-dlp and build the same ingest pipeline from URLs.'
  }
]

export const outputOptions: PickerOption<OutputKind>[] = [
  {
    id: 'usb',
    label: 'USB drive',
    eyebrow: 'Best ship target',
    detail: 'The safest workshop finish line: files land on removable storage.'
  },
  {
    id: 'directory',
    label: 'Local directory',
    eyebrow: 'No removable drive',
    detail: 'Keep the collection on-disk and treat the folder like the product.'
  },
  {
    id: 'smartphone',
    label: 'Smartphone',
    eyebrow: 'Playback device',
    detail: 'Plan for direct-play formats and treat Jellyfin as optional.'
  },
  {
    id: 'dap',
    label: 'DAP',
    eyebrow: 'Digital audio player',
    detail: 'Prioritize tags, folders, and direct file sync over fancy streaming.'
  }
]

export const inputPlans: Record<InputKind, IngestPlan> = {
  drive: {
    title: 'Mounted media copy',
    summary:
      'Start with storage you already own. Learn how Linux sees block devices, mount it safely, and copy the media into your working library.',
    tools: ['lsblk', 'blkid', 'mount', 'umount', 'rsync'],
    workflow:
      'Inspect the device, mount it to a predictable path, copy the files into ~/dods/incoming, and normalize the folder names before export.',
    outputGoal:
      'Best for students who already have videos or music on a drive and want to focus on Linux device management plus automation.',
    commands: String.raw`# Debian/Ubuntu-style example
mkdir -p ~/dods/{incoming,library,export,logs}
lsblk -f
sudo mkdir -p /mnt/source-media
sudo mount /dev/sdX1 /mnt/source-media
rsync -avh /mnt/source-media/ ~/dods/incoming/
sudo umount /mnt/source-media`
  },
  dvd: {
    title: 'DVD ripping path',
    summary:
      'Use makemkvcon for the disc ingest, then move the finished files into the same library layout everyone else uses.',
    tools: ['makemkvcon', 'lsblk', 'eject', 'ffmpeg'],
    workflow:
      'Confirm the optical drive, rip the disc into ~/dods/incoming/dvd, then rename and sort the results into a stable movie or show library.',
    outputGoal:
      'Best when the goal is video playback and the class wants the feel of a tiny self-hosted movie server.',
    commands: String.raw`# Install MakeMKV using your distro or vendor package first
mkdir -p ~/dods/{incoming/dvd,library/movies,export,logs}
lsblk
makemkvcon mkv disc:0 all ~/dods/incoming/dvd
find ~/dods/incoming/dvd -type f -name '*.mkv'`
  },
  cd: {
    title: 'CD ripping path',
    summary:
      'Use abcde to turn an audio disc into organized, tagged music files that can later sync to a USB drive, phone, or DAP.',
    tools: ['abcde', 'cdparanoia', 'flac', 'eject'],
    workflow:
      'Rip to lossless files first, check the album folder, then copy the cleaned library into your export target with readable filenames and tags.',
    outputGoal:
      'This path is the friendliest option for a DAP or offline music workflow because it ends in plain files, not a streaming dependency.',
    commands: String.raw`sudo apt update
sudo apt install abcde cdparanoia flac eject
mkdir -p ~/dods/{incoming/music,library/music,export,logs}
abcde -o flac -d /dev/cdrom
eject /dev/cdrom`
  },
  bluray: {
    title: 'Blu-ray ripping path',
    summary:
      'The Blu-ray route follows the same shape as DVD ripping, but students should expect larger files, longer runtimes, and more storage pressure.',
    tools: ['makemkvcon', 'lsblk', 'ffprobe', 'rsync'],
    workflow:
      'Rip first, inspect file sizes, then move only the titles you want into the final library so the export step stays manageable.',
    outputGoal:
      'Good for advanced students who want the full automation story and are comfortable with bigger media files.',
    commands: String.raw`# Install MakeMKV using your distro or vendor package first
mkdir -p ~/dods/{incoming/bluray,library/movies,export,logs}
lsblk -f
makemkvcon mkv disc:0 all ~/dods/incoming/bluray
ffprobe ~/dods/incoming/bluray/*.mkv | head`
  },
  none: {
    title: 'No disc? Use yt-dlp',
    summary:
      'If a student has no media or no drive, the workshop still works. Default to yt-dlp, download into the same incoming folder, and keep the rest of the pipeline identical.',
    tools: ['yt-dlp', 'ffmpeg', 'mkdir', 'rsync'],
    workflow:
      'Download into ~/dods/incoming, sort by channel or playlist, then export the cleaned files to a USB drive or local directory.',
    outputGoal:
      'This keeps the workshop inclusive: the same automation pipeline, just with URLs instead of physical media.',
    commands: String.raw`sudo apt update
sudo apt install yt-dlp ffmpeg
mkdir -p ~/dods/{incoming,library,export,logs}
yt-dlp -f "bv*+ba/b" --merge-output-format mp4 \
  -o "~/dods/incoming/%(uploader)s/%(title)s.%(ext)s" \
  "https://example.com/watch?v=..."`
  }
}

export const outputPlans: Record<OutputKind, OutputPlan> = {
  usb: {
    title: 'USB export',
    summary:
      'Treat the USB drive as the thing students physically leave with. It is the clearest demo of the ingest-to-export pipeline.',
    workflow:
      'Mount the drive, sync the final library into it, verify a few files open, and unmount cleanly.',
    formatAdvice: 'Use widely supported formats like MP4/H.264/AAC for video and MP3 or FLAC for music.'
  },
  directory: {
    title: 'Local directory export',
    summary:
      'If nobody brought removable storage, the project still ships as a clean folder on disk. That folder is the product.',
    workflow:
      'Export into ~/dods/export or /srv/media/export, then point Jellyfin or a web player at that path later.',
    formatAdvice: 'Keep folder names stable so future automation can re-run safely.'
  },
  smartphone: {
    title: 'Phone-first playback',
    summary:
      'A smartphone is a playback target, not the canonical storage layer. Build the pipeline around plain files first and sync or serve from there.',
    workflow:
      'Export to a USB drive or local folder, then copy or serve the finished files to the phone after you confirm direct-play formats.',
    formatAdvice: 'Prefer smaller MP4 files for video and MP3 or AAC for music unless you know the phone apps support more.',
    warning:
      'Jellyfin may not work the way students expect on phones during the workshop. Treat it as bonus points, not the definition of done.'
  },
  dap: {
    title: 'DAP-friendly music flow',
    summary:
      'Most digital audio players are happiest with straightforward folders, filenames, and metadata. Build for file sync first.',
    workflow:
      'Export a music library with artist and album folders, confirm tags, and copy directly to storage the DAP can read.',
    formatAdvice: 'FLAC is great when the device supports it; MP3 remains the safest universal fallback.',
    warning:
      'Jellyfin may not work well for a DAP workflow. The reliable goal is a browsable music folder that works without a server.'
  }
}

export const workshopMoments: TimelineMoment[] = [
  {
    step: '01',
    title: 'Detect what Linux sees',
    text: 'Students start with udevadm, lsblk, blkid, dmesg, mount, and umount so hardware stops feeling mysterious.'
  },
  {
    step: '02',
    title: 'Choose one ingest path',
    text: 'They pick exactly one media path: disc ripping with abcde or makemkvcon, or online ingest with yt-dlp.'
  },
  {
    step: '03',
    title: 'Create a clean library',
    text: 'Everything lands inside a predictable folder structure so later automation has a stable place to watch and copy from.'
  },
  {
    step: '04',
    title: 'Wire up automation',
    text: 'A systemd-driven script notices new destinations and syncs the finished media to a USB drive or target directory.'
  },
  {
    step: '05',
    title: 'Optional server mode',
    text: 'If time allows, students add Jellyfin and maybe Tailscale. If not, the project still ships as a real media archive.'
  }
]

export const cliCards: CliCard[] = [
  {
    command: 'lsblk -f',
    title: 'List drives and filesystems',
    text: 'Use this first whenever a USB drive or disc is plugged in and you want to know what device name Linux assigned.'
  },
  {
    command: 'blkid',
    title: 'Read filesystem labels and UUIDs',
    text: 'Helpful when you want stable identifiers instead of guessing based on /dev/sdX names.'
  },
  {
    command: 'dmesg | tail',
    title: 'See the latest hardware events',
    text: 'Great for checking whether the kernel noticed your USB drive, optical disc, or enclosure at all.'
  },
  {
    command: 'mount / umount',
    title: 'Attach and detach storage safely',
    text: 'Students should learn this early so copying files to removable media feels intentional rather than magical.'
  },
  {
    command: 'udevadm monitor',
    title: 'Watch device events live',
    text: 'This is the bridge between a thing getting plugged in and a service automatically running.'
  },
  {
    command: 'rsync -avh',
    title: 'Copy with progress and repeatability',
    text: 'A better fit than drag-and-drop when the goal is an automated, scriptable export step.'
  }
]

export const shipChecklist = [
  'A Linux box that can ingest one type of media reliably',
  'A ~/dods layout with incoming, library, export, and log folders',
  'One working media toolchain: abcde, makemkvcon, or yt-dlp',
  'A scripted export step that copies files to USB or a final directory',
  'Optional Jellyfin and Tailscale if the core pipeline is already done'
]

export const projectTree = String.raw`~/dods/
├── incoming/      # raw files right after rip/download
├── library/       # cleaned and renamed collection
├── export/        # final handoff folder or mounted destination
└── logs/          # sync logs, notes, and debugging output`

export const timewarriorSetup = String.raw`sudo apt update
sudo apt install timewarrior

timew start dods setup
timew stop

timew start dods ripping
timew stop

timew summary :week`

export const timewarriorNotes: InfoCard[] = [
  {
    title: 'Recommended tags',
    text: 'Use short tags like setup, ripping, download, sync, and debug so summaries stay readable.'
  },
  {
    title: 'Use it during context switches',
    text: 'Start a new timer when you move from device setup to ingest, or from ingest to automation. That makes the final recap useful.'
  },
  {
    title: 'Good enough is enough',
    text: 'This is not about perfect time tracking. It is about making the build feel intentional and helping students narrate their own process.'
  }
]

export const automationSnippet = String.raw`# /etc/udev/rules.d/99-dods.rules
ACTION=="add", SUBSYSTEM=="block", ENV{ID_FS_USAGE}=="filesystem", \
  TAG+="systemd", ENV{SYSTEMD_WANTS}+="dods-export@%k.service"

# /etc/systemd/system/dods-export@.service
[Unit]
Description=Sync DODS library when %I appears
After=local-fs.target

[Service]
Type=oneshot
# Replace "media" with your workshop username
User=media
ExecStart=/usr/local/bin/dods-sync.sh /dev/%I`

export const automationNotes: InfoCard[] = [
  {
    title: 'Keep the script tiny',
    text: 'dods-sync.sh should mostly validate the destination, create a mount point if needed, and call rsync with clear logging.'
  },
  {
    title: 'Define done before streaming',
    text: 'Students should leave with a working export pipeline even if Jellyfin or Tailscale never gets installed.'
  },
  {
    title: 'Use Jellyfin as the bonus round',
    text: 'If the core path is done early, point Jellyfin at ~/dods/library and frame remote access as a stretch goal rather than a requirement.'
  }
]

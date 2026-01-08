const MUSIC_EXTENSIONS = new Set([
  ".mp3", ".wav", ".flac", ".ogg", ".m4a", ".wma", ".aac", ".alac", ".aiff", ".ape", ".dts", ".dsf", ".mka", ".mpc", ".ofr", ".tta", ".wv"
]);

const audio = typeof window !== "undefined" ? new Audio() : null;
let currentFile: File | null = null;
let currentUrl: string | null = null;

export function isValidMusicFile(name: string): boolean {
  const dotIndex = name.lastIndexOf(".");
  if (dotIndex === -1) return false;
  return MUSIC_EXTENSIONS.has(name.slice(dotIndex).toLowerCase());
}

function ensureFileLoaded(file: File) {
  if (!audio) return;
  if (currentFile !== file) {
    if (currentUrl) {
      URL.revokeObjectURL(currentUrl);
    }
    currentUrl = URL.createObjectURL(file);
    audio.src = currentUrl;
    currentFile = file;
  }
}

export function playMusicFile(file: File) {
  ensureFileLoaded(file);
  audio?.play().catch(err => console.error("Playback error:", err));
}

export function pauseMusicFile() {
  audio?.pause();
}

export function stopMusicFile() {
  if (audio) {
    audio.pause();
    audio.currentTime = 0;
  }
}

export function resumeMusicFile() {
  audio?.play().catch(err => console.error("Resume error:", err));
}

export function getMusicFileDuration(): number {
  return audio?.duration || 0;
}

export function setMusicFileVolume(volume: number) {
  if (audio) {
    audio.volume = Math.max(0, Math.min(1, volume));
  }
}

export function setMusicFilePlaybackRate(playbackRate: number) {
  if (audio) {
    audio.playbackRate = playbackRate;
  }
}

export function setMusicFileMuted(muted: boolean) {
  if (audio) {
    audio.muted = muted;
  }
}

export function setMusicFileLoop(loop: boolean) {
  if (audio) {
    audio.loop = loop;
  }
}

export function setMusicFileCurrentTime(currentTime: number) {
  if (audio) {
    audio.currentTime = currentTime;
  }
}

export function getMusicFileCurrentTime(): number {
  return audio?.currentTime || 0;
}

class MusicUtils {
  private audio: HTMLAudioElement | null;
  private currentFile: File | null;
  private currentUrl: string | null;
  private volume: number;
  private playbackRate: number;
  private muted: boolean;
  private loop: boolean;
  private currentTime: number;
  private duration: number;
  private MUSIC_EXTENSIONS: Set<string>;
  private isPaused: boolean;
  private isPlaying: boolean;

  constructor() {
    this.audio = typeof window !== "undefined" ? new Audio() : null;
    this.currentFile = null;
    this.currentUrl = null;
    this.volume = 1;
    this.playbackRate = 1;
    this.muted = false;
    this.loop = false;
    this.currentTime = 0;
    this.duration = 0;
    this.MUSIC_EXTENSIONS = new Set([
      ".mp3", ".wav", ".flac", ".ogg", ".m4a", ".wma", ".aac", ".alac", ".aiff", ".ape", ".dts", ".dsf", ".mka", ".mpc", ".ofr", ".tta", ".wv"
    ]);
    this.isPaused = true;
    this.isPlaying = false;
  } 


  private ensureFileLoaded(file: File): void {
    if (!this.audio) {
      throw new Error("Audio element not initialized");
    }
    if (!this.currentFile || this.currentFile !== file) {
      this.currentFile = file;
      this.audio.src = URL.createObjectURL(file);
    }
  }

  playMusicFile(file: File): void {
    this.ensureFileLoaded(file);
    this.audio?.play().catch(err => console.error("Playback error:", err));
  }

  pauseMusicFile(): void {
    this.audio?.pause();
  }

  stopMusicFile(): void {
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
    }
  }

  resumeMusicFile(): void {
    this.audio?.play().catch(err => console.error("Resume error:", err));
  }

  getMusicFileDuration(): number {
    return this.audio?.duration || 0;
  }

  setMusicFileVolume(volume: number): void {
    if (this.audio) {
      this.audio.volume = Math.max(0, Math.min(1, volume));
    }
  }

  setMusicFilePlaybackRate(playbackRate: number): void {
    if (this.audio) {
      this.audio.playbackRate = playbackRate;
    }
  }

  setMusicFileMuted(muted: boolean): void {
    if (this.audio) {
      this.audio.muted = muted;
    }
   }

   setMusicFileLoop(loop: boolean): void {
     if (this.audio) {
       this.audio.loop = loop; 
     }
   }

   setMusicFileCurrentTime(currentTime: number): void { 
     if (this.audio) { 
       this.audio.currentTime = currentTime; 
     } 
   }

   getMusicFileCurrentTime(): number { 
     return this.audio?.currentTime || 0; 
   } 
}

export default MusicUtils;
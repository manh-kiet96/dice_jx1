/**
 * Bộ Âm Thanh Võ Lâm (tái sử dụng từ Vạn Ngã Tróc Ký):
 * - SFX thao tác: click.mp3, fail.mp3, nhan_loi_tuc.mp3
 * - SFX kỹ năng 5 hệ: kim.wav, moc.wav, thuy.wav, hoa.wav, tho.wav (có throttle tránh rè)
 * - Nhạc nền BGM: bgm_01.mp3 .. bgm_07.mp3
 */
export class SoundEngine {
  constructor() {
    this.muted = localStorage.getItem('jx1_muted') === '1';
    this.bgmMuted = localStorage.getItem('jx1_bgm_muted') === '1';
    this.lastElemTime = 0;
    this.bgmAudio = null;
    this.bgmIndex = 0;
    this.bgmTracks = [
      './assets/audio/bgm/bgm_01.mp3',
      './assets/audio/bgm/bgm_02.mp3',
      './assets/audio/bgm/bgm_03.mp3',
      './assets/audio/bgm/bgm_04.mp3',
      './assets/audio/bgm/bgm_05.mp3',
      './assets/audio/bgm/bgm_06.mp3',
      './assets/audio/bgm/bgm_07.mp3'
    ];
    this.sfxCache = {};
    this._preload();
  }

  _preload() {
    const paths = {
      click: './assets/audio/click.mp3',
      fail: './assets/audio/fail.mp3',
      reward: './assets/audio/nhan_loi_tuc.mp3',
      kim: './assets/audio/kim.wav',
      moc: './assets/audio/moc.wav',
      thuy: './assets/audio/thuy.wav',
      hoa: './assets/audio/hoa.wav',
      tho: './assets/audio/tho.wav'
    };
    for (const [k, src] of Object.entries(paths)) {
      const a = new Audio(src);
      a.preload = 'auto';
      this.sfxCache[k] = a;
    }
  }

  playSfx(key, volume = 0.45) {
    if (this.muted) return;
    const base = this.sfxCache[key];
    if (!base) return;
    try {
      const inst = base.cloneNode();
      inst.volume = volume;
      inst.play().catch(() => {});
    } catch {}
  }

  playElement(element) {
    if (this.muted) return;
    const now = performance.now();
    if (now - this.lastElemTime < 220) return;
    this.lastElemTime = now;
    if (this.sfxCache[element]) {
      this.playSfx(element, 0.28);
    }
  }

  startBgm() {
    if (this.bgmMuted) return;
    if (this.bgmAudio && !this.bgmAudio.paused) return;
    if (!this.bgmAudio) {
      this.bgmIndex = Math.floor(Math.random() * this.bgmTracks.length);
      this.bgmAudio = new Audio(this.bgmTracks[this.bgmIndex]);
      this.bgmAudio.volume = 0.25;
      const playNext = () => {
        this.bgmIndex = (this.bgmIndex + 1) % this.bgmTracks.length;
        this.bgmAudio.src = this.bgmTracks[this.bgmIndex];
        if (!this.bgmMuted) this.bgmAudio.play().catch(() => {});
      };
      this.bgmAudio.addEventListener('ended', playNext);
      this.bgmAudio.addEventListener('error', playNext);
      if (typeof document !== 'undefined') {
        document.addEventListener('visibilitychange', () => {
          if (!document.hidden && !this.bgmMuted && this.bgmAudio?.paused) {
            this.bgmAudio.play().catch(() => {});
          }
        });
        window.addEventListener('pointerdown', () => {
          if (!this.bgmMuted && this.bgmAudio?.paused) {
            this.bgmAudio.play().catch(() => {});
          }
        }, { passive: true });
      }
    }
    this.bgmAudio.play().catch(() => {});
  }

  toggleBgm() {
    this.bgmMuted = !this.bgmMuted;
    localStorage.setItem('jx1_bgm_muted', this.bgmMuted ? '1' : '0');
    if (this.bgmAudio) {
      if (this.bgmMuted) this.bgmAudio.pause();
      else this.bgmAudio.play().catch(() => {});
    } else if (!this.bgmMuted) {
      this.startBgm();
    }
    return this.bgmMuted;
  }

  toggleSfx() {
    this.muted = !this.muted;
    localStorage.setItem('jx1_muted', this.muted ? '1' : '0');
    return this.muted;
  }

  toggleMuteAll() {
    this.muted = !this.muted;
    this.bgmMuted = this.muted;
    localStorage.setItem('jx1_muted', this.muted ? '1' : '0');
    localStorage.setItem('jx1_bgm_muted', this.bgmMuted ? '1' : '0');
    if (this.bgmAudio) {
      if (this.bgmMuted) this.bgmAudio.pause();
      else this.bgmAudio.play().catch(() => {});
    } else if (!this.bgmMuted) {
      this.startBgm();
    }
    return this.muted;
  }

  toggleMute() {
    return this.toggleMuteAll();
  }
}

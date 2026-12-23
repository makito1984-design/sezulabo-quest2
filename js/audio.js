/* 高音質MP3 BGM + Web Audio SE + 音声読み上げマネージャー */
class GameAudio {
  constructor() {
    this.muted = false;
    this.currentKey = null;
    this.bgmAudio = new Audio();
    this.bgmAudio.loop = true;
    this.bgmAudio.volume = 0.42;
    this.tracks = {
      title:  "assets/bgm/bgm_01_title.mp3",
      town:   "assets/bgm/bgm_02_town.mp3",
      field:  "assets/bgm/bgm_03_field.mp3",
      battle: "assets/bgm/bgm_04_battle.mp3",
      boss:   "assets/bgm/bgm_05_boss.mp3",
      ending: "assets/bgm/bgm_06_ending.mp3",
    };
    this.ctx = null;
  }

  ensureCtx() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
  }

  playBGM(key) {
    if (!this.tracks[key]) return;
    if (this.currentKey === key) {
      if (!this.muted && this.bgmAudio.paused) {
        this.bgmAudio.play().catch(() => {});
      }
      return;
    }
    this.currentKey = key;
    this.bgmAudio.src = this.tracks[key];
    this.bgmAudio.currentTime = 0;
    this.bgmAudio.muted = this.muted;
    if (!this.muted) {
      this.bgmAudio.play().catch(() => {});
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    this.bgmAudio.muted = this.muted;
    if (!this.muted && this.currentKey) {
      this.bgmAudio.play().catch(() => {});
    }
    return this.muted;
  }

  tone(freq, dur = 0.12, type = "triangle", vol = 0.15, slideTo = null) {
    if (this.muted) return;
    this.ensureCtx();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  sfxConfirm() { this.tone(660, 0.08, "triangle", 0.12); setTimeout(() => this.tone(880, 0.1, "triangle", 0.12), 55); }
  sfxHit()     { this.tone(240, 0.12, "sawtooth", 0.16, 70); }
  sfxMagic()   { this.tone(520, 0.18, "sine", 0.14, 1040); setTimeout(() => this.tone(780, 0.22, "triangle", 0.14, 1320), 90); }
  sfxHeal()    { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => this.tone(f, 0.18, "sine", 0.11), i * 70)); }
  sfxCorrect() { this.tone(587, 0.1, "triangle", 0.15); setTimeout(() => this.tone(880, 0.22, "triangle", 0.16), 90); }
  sfxWrong()   { this.tone(220, 0.18, "sawtooth", 0.13, 150); }
  sfxBreak()   { this.tone(880, 0.09, "square", 0.14, 220); setTimeout(() => this.tone(1174, 0.28, "triangle", 0.18, 440), 70); }
  sfxFanfare() { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => this.tone(f, i === 3 ? 0.45 : 0.14, "triangle", 0.15), i * 110)); }

  speak(text) {
    if (!("speechSynthesis" in window) || !text) return;
    try {
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(text);
      utt.lang = "ja-JP";
      utt.rate = 0.96;
      utt.pitch = 1.08;
      window.speechSynthesis.speak(utt);
    } catch (_) {}
  }
}

window.gameAudio = new GameAudio();

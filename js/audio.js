/* 高音質MP3 BGM + Web Audio SE + 音声読み上げマネージャー */
class GameAudio {
  constructor() {
    this.muted = false;
    this.currentKey = null;
    this.bgmAudio = new Audio();
    this.bgmAudio.loop = true;
    this.bgmAudio.volume = 0.42;
    this.tracks = {
      title:  "assets/bgm/bgm_01_title.m4a",
      town:   "assets/bgm/bgm_02_town.m4a",
      field:  "assets/bgm/bgm_03_field.m4a",
      battle: "assets/bgm/bgm_04_battle.m4a",
      boss:   "assets/bgm/bgm_05_boss.m4a",
      ending: "assets/bgm/bgm_06_ending.m4a",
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

  pauseBGM() {
    try {
      this.bgmAudio.pause();
    } catch (_) {}
  }

  resumeBGM() {
    if (!this.muted && this.currentKey) {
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
  sfxEnemyDefeat() {
    this.tone(360, 0.14, "sawtooth", 0.16, 110);
    setTimeout(() => this.tone(620, 0.24, "sine", 0.13, 1280), 90);
    setTimeout(() => this.tone(980, 0.30, "triangle", 0.11, 1760), 190);
  }
  sfxBossDefeat() {
    [0, 180, 360].forEach((t, idx) => {
      setTimeout(() => {
        this.tone(180 - idx * 25, 0.22, "sawtooth", 0.18, 45);
        this.tone(420 + idx * 140, 0.18, "square", 0.10, 90);
      }, t);
    });
    setTimeout(() => {
      this.tone(523, 0.45, "sine", 0.14, 1568);
      this.tone(784, 0.50, "triangle", 0.12, 2093);
    }, 540);
  }
  sfxLevelUp() {
    const notes = [
      [523, 0, 0.11], [659, 95, 0.11], [784, 190, 0.11],
      [1046, 285, 0.16], [880, 420, 0.12], [1046, 520, 0.22],
      [1318, 660, 0.48]
    ];
    notes.forEach(([f, t, d]) => setTimeout(() => this.tone(f, d, "triangle", 0.17), t));
    setTimeout(() => {
      this.tone(523, 0.45, "sine", 0.10);
      this.tone(784, 0.45, "sine", 0.10);
      this.tone(1046, 0.48, "sine", 0.11);
    }, 660);
  }
  sfxInnStay() {
    // 懐かしのRPG宿屋風・おやすみジングル（約2.7秒）
    const melody = [
      [659.25, 0,    0.20], // E5
      [587.33, 220,  0.20], // D5
      [523.25, 440,  0.22], // C5
      [392.00, 680,  0.34], // G4
      [440.00, 1080, 0.22], // A4
      [523.25, 1320, 0.22], // C5
      [587.33, 1560, 0.24], // D5
      [659.25, 1840, 0.30], // E5
      [523.25, 2180, 0.62], // C5
    ];
    const bass = [
      [261.63, 0,    0.60], // C4
      [196.00, 680,  0.38], // G3
      [220.00, 1080, 0.44], // A3
      [293.66, 1560, 0.56], // D4
      [261.63, 2180, 0.65], // C4
      [392.00, 2180, 0.65], // G4
    ];
    melody.forEach(([f, t, d]) => setTimeout(() => this.tone(f, d, "triangle", 0.16), t));
    bass.forEach(([f, t, d]) => setTimeout(() => this.tone(f, d, "sine", 0.09), t));
    return 2850;
  }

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

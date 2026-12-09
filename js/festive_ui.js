// ====================================================
// Deutschreise 6 v4.1 - Snowfall, Jingle Bells, Theme, Ads & Settings
// ====================================================

class FestiveSnowEngine {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.flakes = [];
    this.running = false;
    this.rafId = null;
  }

  init() {
    if (this.canvas) return;
    const cvs = document.createElement('canvas');
    cvs.id = 'snow-overlay-canvas';
    cvs.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:880;';
    document.body.appendChild(cvs);
    this.canvas = cvs;
    this.ctx = cvs.getContext('2d');
    this.resize();
    window.addEventListener('resize', () => this.resize());
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      } else if (!document.hidden && this.running && !this.rafId) {
        this.loop();
      }
    });
  }

  resize() {
    if (!this.canvas) return;
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  start() {
    this.init();
    if (this.running) return;
    this.running = true;
    this.canvas.style.display = 'block';
    const count = Math.min(55, Math.max(25, Math.floor(window.innerWidth / 28)));
    this.flakes = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 1.5 + Math.random() * 2.8,
      vy: 0.55 + Math.random() * 1.15,
      vx: -0.35 + Math.random() * 0.7,
      alpha: 0.35 + Math.random() * 0.5
    }));
    this.loop();
  }

  stop() {
    this.running = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.canvas) {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      this.canvas.style.display = 'none';
    }
  }

  loop() {
    if (!this.running || document.hidden) return;
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    ctx.clearRect(0, 0, w, h);

    const isLight = document.body.classList.contains('light-mode');
    for (let i = 0; i < this.flakes.length; i++) {
      const f = this.flakes[i];
      f.y += f.vy;
      f.x += f.vx + Math.sin(f.y * 0.015) * 0.25;
      if (f.y > h + 6) {
        f.y = -6;
        f.x = Math.random() * w;
      }
      if (f.x > w + 6) f.x = -6;
      else if (f.x < -6) f.x = w + 6;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = isLight ? `rgba(99, 102, 241, ${f.alpha * 0.55})` : `rgba(255, 255, 255, ${f.alpha})`;
      ctx.fill();
    }
    this.rafId = requestAnimationFrame(() => this.loop());
  }
}

class JingleBellsMusic {
  constructor() {
    this.playing = false;
    this.timer = null;
    this.step = 0;
    this.ctx = null;
    this.volume = 0.08;
    // Soft music-box Jingle Bells melody [freqHz, durationBeats]
    this.melody = [
      [659.25, 1], [659.25, 1], [659.25, 2],
      [659.25, 1], [659.25, 1], [659.25, 2],
      [659.25, 1], [783.99, 1], [523.25, 1.5], [587.33, 0.5], [659.25, 3], [0, 1],
      [698.46, 1], [698.46, 1], [698.46, 1.5], [698.46, 0.5],
      [698.46, 1], [659.25, 1], [659.25, 1], [659.25, 0.5], [659.25, 0.5],
      [659.25, 1], [587.33, 1], [587.33, 1], [659.25, 1], [587.33, 2], [783.99, 2],
      [659.25, 1], [659.25, 1], [659.25, 2],
      [659.25, 1], [659.25, 1], [659.25, 2],
      [659.25, 1], [783.99, 1], [523.25, 1.5], [587.33, 0.5], [659.25, 3], [0, 1],
      [698.46, 1], [698.46, 1], [698.46, 1.5], [698.46, 0.5],
      [698.46, 1], [659.25, 1], [659.25, 1], [659.25, 0.5], [659.25, 0.5],
      [783.99, 1], [783.99, 1], [698.46, 1], [587.33, 1], [523.25, 3], [0, 2]
    ];
  }

  ensureCtx() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  playNote(freq, durSec) {
    if (!freq || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc2.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2, now); // soft bell chime overtone
    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.18, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(this.volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0005, now + Math.max(0.25, durSec * 0.95));

    osc.connect(gain);
    osc2.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + durSec);
    osc2.stop(now + durSec);
  }

  scheduleNext() {
    if (!this.playing) return;
    const [freq, beats] = this.melody[this.step % this.melody.length];
    const beatMs = 340;
    const durMs = beats * beatMs;
    if (!document.hidden && freq > 0) {
      this.playNote(freq, durMs / 1000);
    }
    this.step++;
    this.timer = setTimeout(() => this.scheduleNext(), durMs);
  }

  start() {
    if (this.playing) return;
    this.ensureCtx();
    this.playing = true;
    this.scheduleNext();
  }

  stop() {
    this.playing = false;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }
}

window.snowEngine = new FestiveSnowEngine();
window.jingleMusic = new JingleBellsMusic();

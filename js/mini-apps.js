/**
 * Google AI Learning Hub - Built-in Break Mini-Apps
 * 1. Space Dot Dodge Arcade Game
 * 2. Zen Mindfulness Breath Guide
 * 3. AI Speed Typer Challenge
 * 4. Pomodoro Focus & Break Timer
 */

window.GoogleAIHub = window.GoogleAIHub || {};

(function (ns) {
  const sound = ns.Sound;

  // =========================================================================
  // 1. SPACE DOT DODGE ARCADE GAME
  // =========================================================================
  class SpaceDodgeGame {
    constructor(canvasId) {
      this.canvas = document.getElementById(canvasId);
      if (!this.canvas) return;
      this.ctx = this.canvas.getContext('2d');
      this.isRunning = false;
      this.score = 0;
      this.highScore = parseInt(localStorage.getItem('space_dodge_high') || '0', 10);

      this.player = {
        x: 150,
        y: 200,
        radius: 12,
        speed: 5,
        color: '#6366f1'
      };

      this.asteroids = [];
      this.particles = [];
      this.spawnTimer = 0;
      this.keys = {};
      this.mousePos = { x: 150, y: 200 };
      this.useMouse = true;

      this.initEvents();
    }

    initEvents() {
      window.addEventListener('keydown', (e) => {
        this.keys[e.key] = true;
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
          this.useMouse = false;
        }
      });
      window.addEventListener('keyup', (e) => {
        this.keys[e.key] = false;
      });

      this.canvas.addEventListener('mousemove', (e) => {
        const rect = this.canvas.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const scaleX = this.canvas.width / rect.width;
          const scaleY = this.canvas.height / rect.height;
          this.mousePos.x = (e.clientX - rect.left) * scaleX;
          this.mousePos.y = (e.clientY - rect.top) * scaleY;
        }
        this.useMouse = true;
      });

      this.canvas.addEventListener('touchmove', (e) => {
        e.preventDefault();
        const rect = this.canvas.getBoundingClientRect();
        if (e.touches[0] && rect.width > 0 && rect.height > 0) {
          const scaleX = this.canvas.width / rect.width;
          const scaleY = this.canvas.height / rect.height;
          this.mousePos.x = (e.touches[0].clientX - rect.left) * scaleX;
          this.mousePos.y = (e.touches[0].clientY - rect.top) * scaleY;
          this.useMouse = true;
        }
      }, { passive: false });
    }

    start() {
      if (this.isRunning) return;
      this.isRunning = true;
      this.score = 0;
      this.asteroids = [];
      this.particles = [];
      this.player.x = this.canvas.width / 2;
      this.player.y = this.canvas.height / 2;
      this.useMouse = true;
      this.loop();
      sound.pop();
    }

    stop() {
      this.isRunning = false;
    }

    gameOver() {
      this.isRunning = false;
      sound.hit();
      if (this.score > this.highScore) {
        this.highScore = Math.floor(this.score);
        localStorage.setItem('space_dodge_high', this.highScore);
        sound.fanfare();
      }
      this.renderGameOver();
    }

    spawnAsteroid() {
      const side = Math.floor(Math.random() * 4);
      let x, y, vx, vy;
      const speed = 1.8 + Math.min(this.score / 250, 4);
      const radius = 6 + Math.random() * 10;
      const colors = ['#f43f5e', '#ec4899', '#f59e0b', '#38bdf8', '#a855f7'];
      const color = colors[Math.floor(Math.random() * colors.length)];

      if (side === 0) { // top
        x = Math.random() * this.canvas.width;
        y = -20;
        vx = (Math.random() - 0.5) * 2;
        vy = Math.random() * speed + 1;
      } else if (side === 1) { // right
        x = this.canvas.width + 20;
        y = Math.random() * this.canvas.height;
        vx = -(Math.random() * speed + 1);
        vy = (Math.random() - 0.5) * 2;
      } else if (side === 2) { // bottom
        x = Math.random() * this.canvas.width;
        y = this.canvas.height + 20;
        vx = (Math.random() - 0.5) * 2;
        vy = -(Math.random() * speed + 1);
      } else { // left
        x = -20;
        y = Math.random() * this.canvas.height;
        vx = Math.random() * speed + 1;
        vy = (Math.random() - 0.5) * 2;
      }

      this.asteroids.push({ x, y, vx, vy, radius, color });
    }

    addExplosion(x, y, color) {
      for (let i = 0; i < 20; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4 + 1;
        this.particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: Math.random() * 3 + 1,
          color,
          alpha: 1,
          life: 0.95
        });
      }
    }

    loop() {
      if (!this.isRunning) return;

      const w = this.canvas.width;
      const h = this.canvas.height;
      this.ctx.clearRect(0, 0, w, h);

      // Score increment
      this.score += 0.15;
      const currentScoreEl = document.getElementById('game-current-score');
      const highScoreEl = document.getElementById('game-high-score');
      if (currentScoreEl) currentScoreEl.textContent = Math.floor(this.score);
      if (highScoreEl) highScoreEl.textContent = this.highScore;

      // Spawn asteroids
      this.spawnTimer++;
      const spawnInterval = Math.max(12, 45 - Math.floor(this.score / 60));
      if (this.spawnTimer % spawnInterval === 0) {
        this.spawnAsteroid();
      }

      // Update Player
      if (this.useMouse) {
        this.player.x += (this.mousePos.x - this.player.x) * 0.15;
        this.player.y += (this.mousePos.y - this.player.y) * 0.15;
      } else {
        if (this.keys['ArrowUp'] || this.keys['w']) this.player.y -= this.player.speed;
        if (this.keys['ArrowDown'] || this.keys['s']) this.player.y += this.player.speed;
        if (this.keys['ArrowLeft'] || this.keys['a']) this.player.x -= this.player.speed;
        if (this.keys['ArrowRight'] || this.keys['d']) this.player.x += this.player.speed;
      }

      // Clamp player within canvas
      this.player.x = Math.max(this.player.radius, Math.min(w - this.player.radius, this.player.x));
      this.player.y = Math.max(this.player.radius, Math.min(h - this.player.radius, this.player.y));

      // Draw Player (Gemini Probe)
      this.ctx.save();
      this.ctx.translate(this.player.x, this.player.y);
      this.ctx.shadowBlur = 15;
      this.ctx.shadowColor = '#6366f1';
      this.ctx.fillStyle = '#6366f1';
      this.ctx.beginPath();
      this.ctx.arc(0, 0, this.player.radius, 0, Math.PI * 2);
      this.ctx.fill();

      // Probe Core
      this.ctx.fillStyle = '#38bdf8';
      this.ctx.beginPath();
      this.ctx.arc(0, 0, this.player.radius * 0.45, 0, Math.PI * 2);
      this.ctx.fill();
      this.ctx.restore();

      // Update & Draw Asteroids
      for (let i = this.asteroids.length - 1; i >= 0; i--) {
        const a = this.asteroids[i];
        a.x += a.vx;
        a.y += a.vy;

        // Draw Asteroid
        this.ctx.save();
        this.ctx.fillStyle = a.color;
        this.ctx.shadowBlur = 8;
        this.ctx.shadowColor = a.color;
        this.ctx.beginPath();
        this.ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.restore();

        // Check Collision with Player
        const dist = Math.hypot(this.player.x - a.x, this.player.y - a.y);
        if (dist < this.player.radius + a.radius) {
          this.addExplosion(this.player.x, this.player.y, '#f43f5e');
          this.gameOver();
          return;
        }

        // Out of bounds cleanup
        if (a.x < -40 || a.x > w + 40 || a.y < -40 || a.y > h + 40) {
          this.asteroids.splice(i, 1);
        }
      }

      // Update & Draw Particles
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha *= p.life;

        this.ctx.save();
        this.ctx.globalAlpha = p.alpha;
        this.ctx.fillStyle = p.color;
        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.restore();

        if (p.alpha < 0.05) {
          this.particles.splice(i, 1);
        }
      }

      requestAnimationFrame(() => this.loop());
    }

    renderGameOver() {
      const w = this.canvas.width;
      const h = this.canvas.height;
      this.ctx.fillStyle = 'rgba(15, 23, 42, 0.75)';
      this.ctx.fillRect(0, 0, w, h);

      this.ctx.fillStyle = '#ffffff';
      this.ctx.font = 'bold 22px Pretendard, sans-serif';
      this.ctx.textAlign = 'center';
      this.ctx.fillText('미션 종료!', w / 2, h / 2 - 25);

      this.ctx.font = '15px Pretendard, sans-serif';
      this.ctx.fillStyle = '#cbd5e1';
      this.ctx.fillText(`최종 점수: ${Math.floor(this.score)}점 (최고: ${this.highScore}점)`, w / 2, h / 2 + 5);

      this.ctx.font = '13px Pretendard, sans-serif';
      this.ctx.fillStyle = '#818cf8';
      this.ctx.fillText('[게임 시작] 버튼을 눌러 다시 도전하세요', w / 2, h / 2 + 35);

      const startBtn = document.getElementById('game-start-btn');
      if (startBtn) {
        startBtn.textContent = '다시 시작하기 🚀';
        startBtn.classList.remove('opacity-50');
      }
    }
  }

  // =========================================================================
  // 2. ZEN MINDFULNESS BREATH GUIDE
  // =========================================================================
  class ZenBreather {
    constructor() {
      this.timerId = null;
      this.secondsRemaining = 120; // 2 minutes
      this.phaseIndex = 0;
      this.phases = [
        { name: '천천히 들이쉬기', duration: 4, action: 'expand' },
        { name: '숨 멈추기', duration: 4, action: 'hold' },
        { name: '천천히 내쉬기', duration: 4, action: 'shrink' },
        { name: '잠시 편안히 멈추기', duration: 4, action: 'hold' }
      ];
      this.phaseTimer = 4;
      this.isRunning = false;
    }

    start() {
      if (this.isRunning) return;
      this.isRunning = true;
      this.secondsRemaining = 120;
      this.phaseIndex = 0;
      this.phaseTimer = this.phases[0].duration;

      const toggleBtn = document.getElementById('zen-toggle-btn');
      if (toggleBtn) toggleBtn.textContent = '일시 정지 ⏸️';

      this.applyPhase(0);

      this.timerId = setInterval(() => {
        this.phaseTimer--;
        this.secondsRemaining--;

        const timeDisplay = document.getElementById('zen-time');
        if (timeDisplay) {
          const m = Math.floor(this.secondsRemaining / 60);
          const s = this.secondsRemaining % 60;
          timeDisplay.textContent = `${m}:${s < 10 ? '0' : ''}${s}`;
        }

        if (this.phaseTimer <= 0) {
          this.phaseIndex = (this.phaseIndex + 1) % this.phases.length;
          this.applyPhase(this.phaseIndex);
        }

        if (this.secondsRemaining <= 0) {
          this.stop();
          sound.fanfare();
          const text = document.getElementById('zen-phase-text');
          if (text) text.textContent = '2분 멍때리기 완료! 맑아진 머리로 다시 시작해보세요 ✨';
        }
      }, 1000);
    }

    applyPhase(idx) {
      const current = this.phases[idx];
      this.phaseTimer = current.duration;
      const text = document.getElementById('zen-phase-text');
      const circle = document.getElementById('zen-circle');

      if (text) text.textContent = current.name;
      if (circle) {
        circle.style.transition = `transform ${current.duration}s cubic-bezier(0.4, 0, 0.2, 1)`;
        if (current.action === 'expand') {
          circle.style.transform = 'scale(1.4)';
          circle.style.background = 'radial-gradient(circle, rgba(99,102,241,0.3) 0%, rgba(56,189,248,0.15) 100%)';
        } else if (current.action === 'shrink') {
          circle.style.transform = 'scale(0.85)';
          circle.style.background = 'radial-gradient(circle, rgba(16,185,129,0.2) 0%, rgba(99,102,241,0.1) 100%)';
        } else {
          circle.style.transform = 'scale(1.1)';
          circle.style.background = 'radial-gradient(circle, rgba(245,158,11,0.2) 0%, rgba(99,102,241,0.1) 100%)';
        }
      }
      sound.softBeep();
    }

    stop() {
      this.isRunning = false;
      clearInterval(this.timerId);
      const toggleBtn = document.getElementById('zen-toggle-btn');
      if (toggleBtn) toggleBtn.textContent = '호흡 시작하기 🧘';
      const circle = document.getElementById('zen-circle');
      if (circle) {
        circle.style.transform = 'scale(1)';
      }
    }

    toggle() {
      if (this.isRunning) {
        this.stop();
      } else {
        this.start();
      }
    }
  }

  // =========================================================================
  // 3. AI SPEED TYPER CHALLENGE
  // =========================================================================
  class AISpeedTyper {
    constructor() {
      this.words = [
        'GeminiLive', 'DeepResearch', 'DeepThink', 'GeminiOmni', 'NanoBanana',
        'Canvas', 'ThinkingLevel', 'DailyBrief', 'Workspace', 'Multimodal',
        'Hydrogen', 'Argon', 'Carbon', 'AudioOverview', 'Prompting',
        'ContextWindow', 'Grounding', 'Agentic', 'FlashLite', 'GeminiSpark'
      ];
      this.currentIndex = 0;
      this.score = 0;
      this.startTime = null;
      this.timerId = null;
      this.timeLeft = 30; // 30s challenge
      this.isRunning = false;
    }

    init() {
      const input = document.getElementById('typer-input');
      if (!input) return;

      input.addEventListener('input', (e) => {
        if (!this.isRunning) return;
        const currentTarget = this.words[this.currentIndex];
        const val = e.target.value.trim();

        if (val.toLowerCase() === currentTarget.toLowerCase()) {
          this.score++;
          sound.pop();
          e.target.value = '';
          this.nextWord();
          this.updateDisplay();
        }
      });
    }

    start() {
      this.isRunning = true;
      this.score = 0;
      this.timeLeft = 30;
      this.currentIndex = Math.floor(Math.random() * this.words.length);
      this.startTime = Date.now();

      const input = document.getElementById('typer-input');
      const startBtn = document.getElementById('typer-start-btn');
      if (input) {
        input.disabled = false;
        input.value = '';
        input.focus();
      }
      if (startBtn) startBtn.textContent = '진행 중...';

      this.updateDisplay();

      clearInterval(this.timerId);
      this.timerId = setInterval(() => {
        this.timeLeft--;
        const timeEl = document.getElementById('typer-time');
        if (timeEl) timeEl.textContent = `${this.timeLeft}s`;

        if (this.timeLeft <= 0) {
          this.endGame();
        }
      }, 1000);
    }

    nextWord() {
      this.currentIndex = (this.currentIndex + 1) % this.words.length;
    }

    updateDisplay() {
      const targetEl = document.getElementById('typer-target-word');
      const scoreEl = document.getElementById('typer-score');
      const wpmEl = document.getElementById('typer-wpm');

      if (targetEl) targetEl.textContent = this.words[this.currentIndex];
      if (scoreEl) scoreEl.textContent = this.score;

      if (this.startTime) {
        const elapsedMin = (Date.now() - this.startTime) / 1000 / 60;
        const wpm = elapsedMin > 0 ? Math.round(this.score / elapsedMin) : 0;
        if (wpmEl) wpmEl.textContent = wpm;
      }
    }

    endGame() {
      this.isRunning = false;
      clearInterval(this.timerId);
      sound.fanfare();

      const input = document.getElementById('typer-input');
      const startBtn = document.getElementById('typer-start-btn');
      const targetEl = document.getElementById('typer-target-word');

      if (input) input.disabled = true;
      if (startBtn) startBtn.textContent = '다시 도전 ⚡';
      if (targetEl) targetEl.textContent = `축하합니다! 총 ${this.score}단어 완성! 🎉`;
    }
  }

  // =========================================================================
  // 4. POMODORO FOCUS & BREAK TIMER
  // =========================================================================
  class PomodoroTimer {
    constructor() {
      this.modes = {
        work: 25 * 60,
        break: 5 * 60
      };
      this.currentMode = 'work';
      this.timeLeft = this.modes.work;
      this.isRunning = false;
      this.timerId = null;
    }

    setMode(mode) {
      this.currentMode = mode;
      this.timeLeft = this.modes[mode];
      this.updateDisplay();
      this.updateModeUI();
      if (this.isRunning) this.pause();
      sound.pop();
    }

    updateModeUI() {
      document.querySelectorAll('[data-action="set-pomo-mode"]').forEach(btn => {
        const isCurrent = btn.getAttribute('data-mode') === this.currentMode;
        if (isCurrent) {
          btn.className = 'text-[10px] px-2 py-0.5 rounded-lg bg-rose-500 text-white font-bold shadow-xs';
        } else {
          btn.className = 'text-[10px] px-2 py-0.5 rounded-lg bg-slate-100 text-slate-600 font-medium hover:bg-slate-200';
        }
      });
      const subLabel = document.querySelector('#pomo-display + span');
      if (subLabel) {
        subLabel.textContent = this.currentMode === 'work' ? '집중 모드 (25분)' : '휴식 모드 (5분)';
      }
    }

    start() {
      if (this.isRunning) return;
      this.isRunning = true;
      sound.softBeep();

      const toggleBtn = document.getElementById('pomo-toggle-btn');
      if (toggleBtn) toggleBtn.textContent = '일시 정지 ⏸️';

      this.timerId = setInterval(() => {
        this.timeLeft--;
        this.updateDisplay();

        if (this.timeLeft <= 0) {
          clearInterval(this.timerId);
          this.isRunning = false;
          sound.fanfare();
          const toggleBtn = document.getElementById('pomo-toggle-btn');
          if (toggleBtn) toggleBtn.textContent = '시작하기 ▶️';

          if (window.GoogleAIHub && window.GoogleAIHub.App) {
            window.GoogleAIHub.App.showToast(this.currentMode === 'work' ? '🔔 25분 집중 완료! 5분간 편안하게 쉬어가세요.' : '🔔 5분 휴식 종료! 다시 힘차게 AI 학습을 이어가볼까요?');
            window.GoogleAIHub.App.triggerConfetti(false);
          }
          this.setMode(this.currentMode === 'work' ? 'break' : 'work');
        }
      }, 1000);
    }

    pause() {
      this.isRunning = false;
      clearInterval(this.timerId);
      const toggleBtn = document.getElementById('pomo-toggle-btn');
      if (toggleBtn) toggleBtn.textContent = '계속 집중하기 ▶️';
    }

    toggle() {
      if (this.isRunning) {
        this.pause();
      } else {
        this.start();
      }
    }

    reset() {
      this.pause();
      this.timeLeft = this.modes[this.currentMode];
      this.updateDisplay();
      const toggleBtn = document.getElementById('pomo-toggle-btn');
      if (toggleBtn) toggleBtn.textContent = '시작하기 ▶️';
      sound.pop();
    }

    updateDisplay() {
      const displayEl = document.getElementById('pomo-display');
      if (!displayEl) return;
      const m = Math.floor(this.timeLeft / 60);
      const s = this.timeLeft % 60;
      displayEl.textContent = `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
    }
  }

  ns.MiniApps = {
    SpaceDodgeGame,
    ZenBreather,
    AISpeedTyper,
    PomodoroTimer
  };

})(window.GoogleAIHub);

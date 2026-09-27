/**
 * Google AI Learning Hub - Particle Canvas Engine
 * Optimized zero-dependency floating particles with Google AI & Gemini Themes
 */

window.GoogleAIHub = window.GoogleAIHub || {};

(function(ns) {
  const THEME_PALETTES = {
    'google-clean': ['rgba(66, 133, 244, 0.45)', 'rgba(234, 67, 53, 0.4)', 'rgba(251, 188, 5, 0.45)', 'rgba(52, 168, 83, 0.45)', 'rgba(129, 140, 248, 0.4)'],
    'gemini-dark': ['rgba(96, 165, 250, 0.5)', 'rgba(167, 139, 250, 0.45)', 'rgba(244, 114, 182, 0.4)', 'rgba(56, 189, 248, 0.4)'],
    'coral': ['rgba(249, 115, 22, 0.4)', 'rgba(251, 113, 133, 0.4)', 'rgba(244, 63, 94, 0.35)', 'rgba(251, 191, 36, 0.4)'],
    'emerald': ['rgba(16, 185, 129, 0.4)', 'rgba(6, 182, 212, 0.4)', 'rgba(59, 130, 246, 0.35)', 'rgba(52, 211, 153, 0.4)']
  };

  class Particle {
    constructor(width, height, colors) {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 3.2 + 1.2;
      this.density = Math.random() * 20 + 5;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.speedY = (Math.random() - 0.5) * 0.4;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.shape = Math.random() > 0.4 ? 'circle' : 'star';
    }

    draw(ctx) {
      ctx.fillStyle = this.color;
      ctx.beginPath();
      if (this.shape === 'circle') {
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(this.x - this.size, this.y - 0.5, this.size * 2, 1);
        ctx.fillRect(this.x - 0.5, this.y - this.size, 1, this.size * 2);
      }
    }

    update(width, height, mouse, radiusSq) {
      this.x += this.speedX;
      this.y += this.speedY;

      if (this.x < 0) this.x = width;
      if (this.x > width) this.x = 0;
      if (this.y < 0) this.y = height;
      if (this.y > height) this.y = 0;

      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const distSq = dx * dx + dy * dy;

      if (distSq < radiusSq && distSq > 0.001) {
        const distance = Math.sqrt(distSq);
        const force = (mouse.radius - distance) / mouse.radius;
        const forceFactor = force * this.density * 0.35;
        this.x -= (dx / distance) * forceFactor;
        this.y -= (dy / distance) * forceFactor;
      }
    }
  }

  class ParticleBackground {
    constructor(canvasId = 'antigravity-canvas') {
      this.canvas = document.getElementById(canvasId);
      if (!this.canvas) return;

      this.ctx = this.canvas.getContext('2d');
      this.particles = [];
      this.mouse = { x: -1000, y: -1000, radius: 120 };
      this.radiusSq = this.mouse.radius * this.mouse.radius;
      this.currentTheme = document.body.getAttribute('data-theme') || 'google-clean';
      this.colors = THEME_PALETTES[this.currentTheme] || THEME_PALETTES['google-clean'];

      this.animationFrameId = null;
      this.isRunning = false;
      this.resizeTimeout = null;

      this.init();
    }

    init() {
      this.resize();
      this.bindEvents();
      this.start();
    }

    bindEvents() {
      window.addEventListener('mousemove', (e) => {
        this.mouse.x = e.clientX;
        this.mouse.y = e.clientY;
      }, { passive: true });

      window.addEventListener('mouseleave', () => {
        this.mouse.x = -1000;
        this.mouse.y = -1000;
      });

      window.addEventListener('resize', () => {
        clearTimeout(this.resizeTimeout);
        this.resizeTimeout = setTimeout(() => {
          this.resize();
        }, 150);
      });

      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          this.stop();
        } else {
          this.start();
        }
      });
    }

    resize() {
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
      this.createParticles();
    }

    createParticles() {
      this.particles = [];
      const particleCount = Math.floor((this.canvas.width * this.canvas.height) / 22000);
      const count = Math.min(Math.max(particleCount, 25), 80);

      this.currentTheme = document.body.getAttribute('data-theme') || 'google-clean';
      this.colors = THEME_PALETTES[this.currentTheme] || THEME_PALETTES['google-clean'];

      for (let i = 0; i < count; i++) {
        this.particles.push(new Particle(this.canvas.width, this.canvas.height, this.colors));
      }
    }

    setTheme(themeName) {
      this.currentTheme = themeName;
      this.colors = THEME_PALETTES[themeName] || THEME_PALETTES['google-clean'];
      this.particles.forEach(p => {
        p.color = this.colors[Math.floor(Math.random() * this.colors.length)];
      });
    }

    animate() {
      if (!this.isRunning) return;

      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      for (let i = 0; i < this.particles.length; i++) {
        this.particles[i].update(this.canvas.width, this.canvas.height, this.mouse, this.radiusSq);
        this.particles[i].draw(this.ctx);
      }

      this.animationFrameId = requestAnimationFrame(() => this.animate());
    }

    start() {
      if (!this.isRunning) {
        this.isRunning = true;
        this.animate();
      }
    }

    stop() {
      this.isRunning = false;
      if (this.animationFrameId) {
        cancelAnimationFrame(this.animationFrameId);
        this.animationFrameId = null;
      }
    }
  }

  ns.Particles = ParticleBackground;
})(window.GoogleAIHub);

/**
 * Google AI Learning Hub & Break Apps - Application Orchestrator
 * Clean Architecture & Event Delegation
 */

window.GoogleAIHub = window.GoogleAIHub || {};

(function(ns) {
  const { LEARNING_TRACKS, PROMPT_TEMPLATES, AI_QUIZ_DATA, DEFAULT_APPS, APP_PRESETS, DEFAULT_QUESTS } = ns.Data;
  const sound = ns.Sound;
  const ParticleBackground = ns.Particles;
  const { SpaceDodgeGame, ZenBreather, AISpeedTyper, PomodoroTimer } = ns.MiniApps;

  class App {
    constructor() {
      // Storage State: Strictly respect user's saved modifications in localStorage
      const savedApps = localStorage.getItem('googleai_custom_apps');
      this.apps = savedApps !== null ? JSON.parse(savedApps) : [...DEFAULT_APPS];

      this.quests = JSON.parse(localStorage.getItem('googleai_quests')) || DEFAULT_QUESTS;
      this.completedTracks = JSON.parse(localStorage.getItem('googleai_completed_tracks')) || [];
      this.appFilter = 'all';
      this.currentQuizIndex = 0;
      this.quizScore = 0;
      this.quizAnswered = {};

      // Mini-App Instances
      this.spaceGame = null;
      this.zenBreather = null;
      this.speedTyper = null;
      this.pomodoro = null;

      this.init();
    }

    init() {
      // 1. Initialize Particles Background
      this.particles = new ParticleBackground('antigravity-canvas');

      // 2. Initialize Theme & Sound Status
      this.initTheme();
      this.updateSoundButton();

      // 3. Render Learning Tracks
      this.renderLearningTracks();
      this.updateLearningProgress();

      // 4. Initialize Prompt Lab
      this.initPromptLab();

      // 5. Initialize Daily Quiz
      this.renderQuiz();

      // 6. Initialize Mini Apps
      this.initMiniApps();

      // 7. Render Custom Apps & Presets
      this.renderAppStore();
      this.renderPresetRecommendations();

      // 8. Render Quests & Memo
      this.renderQuests();
      this.initMemo();

      // 9. Real-time Clock
      this.initClock();

      // 10. Bind Delegated Event Handlers
      this.bindEvents();

      // 11. Initial Icons
      if (window.lucide) {
        window.lucide.createIcons();
      }

      // Welcome Confetti
      setTimeout(() => {
        this.triggerConfetti(false);
      }, 500);
    }

    // ==========================================
    // UTILITIES & UI FEEDBACK
    // ==========================================
    escapeHTML(str) {
      if (!str) return '';
      const div = document.createElement('div');
      div.textContent = str;
      return div.innerHTML;
    }

    showToast(message) {
      const toast = document.getElementById('toast');
      const toastMsg = document.getElementById('toast-message');
      if (!toast || !toastMsg) return;

      toastMsg.textContent = message;
      toast.classList.remove('translate-y-20', 'opacity-0', 'pointer-events-none');
      toast.classList.add('translate-y-0', 'opacity-100');

      clearTimeout(this.toastTimeout);
      this.toastTimeout = setTimeout(() => {
        toast.classList.remove('translate-y-0', 'opacity-100');
        toast.classList.add('translate-y-20', 'opacity-0', 'pointer-events-none');
      }, 2500);
    }

    copyText(text, label = '텍스트') {
      sound.pop();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          this.showToast(`${label}이(가) 클립보드에 복사되었습니다!`);
        }).catch(() => this.fallbackCopy(text, label));
      } else {
        this.fallbackCopy(text, label);
      }
    }

    fallbackCopy(text, label) {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      this.showToast(`${label}이(가) 복사되었습니다!`);
    }

    triggerConfetti(playSound = true) {
      if (playSound) sound.fanfare();
      if (typeof confetti === 'function') {
        confetti({
          particleCount: 50,
          spread: 70,
          origin: { y: 0.7 },
          colors: ['#4285F4', '#EA4335', '#FBBC05', '#34A853', '#818cf8', '#c084fc']
        });
      }
    }

    // ==========================================
    // THEME & SOUND MANAGEMENT
    // ==========================================
    initTheme() {
      const savedTheme = localStorage.getItem('googleai_theme') || 'google-clean';
      document.body.setAttribute('data-theme', savedTheme);
      this.updateActiveThemeButton(savedTheme);
    }

    setTheme(themeName) {
      document.body.setAttribute('data-theme', themeName);
      localStorage.setItem('googleai_theme', themeName);
      this.updateActiveThemeButton(themeName);
      sound.pop();
      this.showToast(`테마가 '${themeName}'(으)로 변경되었습니다.`);
    }

    updateActiveThemeButton(themeName) {
      document.querySelectorAll('[data-action="set-theme"]').forEach(btn => {
        if (btn.getAttribute('data-theme') === themeName) {
          btn.classList.add('ring-2', 'ring-offset-2', 'ring-indigo-500');
        } else {
          btn.classList.remove('ring-2', 'ring-offset-2', 'ring-indigo-500');
        }
      });
    }

    toggleSound() {
      const isMuted = sound.toggleMute();
      this.updateSoundButton();
      this.showToast(isMuted ? '효과음이 꺼졌습니다.' : '효과음이 켜졌습니다! 🔊');
    }

    updateSoundButton() {
      const soundBtn = document.getElementById('sound-btn');
      const soundIcon = document.getElementById('sound-icon');
      const soundText = document.getElementById('sound-text');
      if (!soundBtn || !soundIcon || !soundText) return;

      if (sound.isMuted) {
        soundIcon.textContent = '🔇';
        soundText.textContent = '효과음 OFF';
        soundBtn.classList.add('opacity-70');
      } else {
        soundIcon.textContent = '🔊';
        soundText.textContent = '효과음 ON';
        soundBtn.classList.remove('opacity-70');
      }
    }

    initClock() {
      const clockEl = document.getElementById('live-clock');
      if (!clockEl) return;
      const update = () => {
        const now = new Date();
        clockEl.textContent = now.toLocaleTimeString('ko-KR', { hour12: false });
      };
      update();
      setInterval(update, 1000);
    }

    // ==========================================
    // 1. GOOGLE AI LEARNING TRACKS
    // ==========================================
    renderLearningTracks() {
      const container = document.getElementById('learning-tracks-grid');
      if (!container) return;

      container.innerHTML = LEARNING_TRACKS.map(track => {
        const isDone = this.completedTracks.includes(track.id);
        const specialBtn = track.hasSpecialPage ? `
          <a href="${track.specialPageUrl}" class="w-full py-2.5 px-3 rounded-xl text-xs font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-md hover:opacity-95 flex items-center justify-center gap-1.5 transition-transform hover:scale-[1.02]">
            <span>✨ 제미나이 전용 실습 교실 가기</span>
            <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </a>
        ` : '';

        return `
          <div class="glass-card glass-card-hover rounded-3xl p-6 sm:p-7 flex flex-col justify-between relative group border border-white/80 transition-all ${isDone ? 'ring-2 ring-emerald-400/50 bg-emerald-50/20' : ''}" data-track-id="${track.id}">
            <div>
              <div class="flex items-center justify-between gap-2 mb-3">
                <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold border ${track.badgeColor}">
                  ${track.badge}
                </span>
                <div class="flex items-center gap-1.5">
                  <span class="text-[11px] font-medium text-slate-400 bg-slate-100/80 px-2 py-0.5 rounded-lg">${track.estimatedHours}</span>
                  <button data-action="toggle-track-done" data-track-id="${track.id}" class="w-7 h-7 rounded-xl flex items-center justify-center transition-all ${isDone ? 'bg-emerald-500 text-white shadow-sm' : 'bg-slate-100 hover:bg-slate-200 text-slate-400'}" title="${isDone ? '학습 완료됨 (클릭하여 취소)' : '학습 완료 표시'}">
                    <i data-lucide="${isDone ? 'check' : 'circle'}" class="w-4 h-4"></i>
                  </button>
                </div>
              </div>

              <div class="flex items-start gap-3.5 mb-3">
                <div class="w-11 h-11 rounded-2xl bg-gradient-to-tr ${track.iconBg} text-white flex items-center justify-center shadow-md shadow-indigo-300/30 shrink-0">
                  <i data-lucide="${track.icon}" class="w-5 h-5"></i>
                </div>
                <div>
                  <h3 class="text-base sm:text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors leading-snug">
                    ${track.title}
                  </h3>
                  <span class="text-xs text-indigo-500 font-medium">${track.level}</span>
                </div>
              </div>

              <p class="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">
                ${track.shortDesc}
              </p>

              <!-- Easy Analogy Box for Beginners -->
              ${track.easyAnalogy ? `
                <div class="p-3 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-[11px] sm:text-xs text-amber-900 leading-relaxed mb-3.5">
                  ${track.easyAnalogy}
                </div>
              ` : ''}

              <div class="flex flex-wrap gap-1.5 mb-4">
                ${track.tags.map(t => `<span class="text-[11px] px-2 py-0.5 rounded-lg bg-slate-100/90 text-slate-600 font-medium">#${t}</span>`).join('')}
              </div>
            </div>

            <div class="pt-3 border-t border-slate-100 space-y-2">
              ${specialBtn}
              <div class="flex items-center gap-2">
                <button data-action="open-track-modal" data-track-id="${track.id}" class="btn-gradient flex-1 py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5">
                  <i data-lucide="book-open" class="w-3.5 h-3.5"></i>
                  <span>상세 가이드 보기</span>
                </button>
                ${track.youtube ? `
                  <a href="${track.youtube.url}" target="_blank" rel="noopener noreferrer" class="py-2 px-3 rounded-xl text-xs font-bold bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 transition-colors flex items-center gap-1 shrink-0" title="유튜브 교육 영상 보기">
                    <i data-lucide="play-circle" class="w-3.5 h-3.5"></i>
                    <span>유튜브 강좌</span>
                  </a>
                ` : ''}
              </div>
            </div>
          </div>
        `;
      }).join('');

      if (window.lucide) window.lucide.createIcons();
    }

    toggleTrackDone(trackId) {
      if (this.completedTracks.includes(trackId)) {
        this.completedTracks = this.completedTracks.filter(id => id !== trackId);
        sound.pop();
        this.showToast('학습 상태가 미완료로 변경되었습니다.');
      } else {
        this.completedTracks.push(trackId);
        sound.success();
        this.showToast('🎉 트랙 학습 완료! 대단합니다!');
        if (this.completedTracks.length === LEARNING_TRACKS.length) {
          this.triggerConfetti(true);
        }
      }
      localStorage.setItem('googleai_completed_tracks', JSON.stringify(this.completedTracks));
      this.renderLearningTracks();
      this.updateLearningProgress();
    }

    updateLearningProgress() {
      const total = LEARNING_TRACKS.length;
      const completed = this.completedTracks.length;
      const percent = Math.round((completed / total) * 100);

      const countEl = document.getElementById('learning-progress-count');
      const barEl = document.getElementById('learning-progress-bar');
      if (countEl) countEl.textContent = `${completed} / ${total} 트랙 (${percent}%)`;
      if (barEl) barEl.style.width = `${percent}%`;
    }

    openTrackModal(trackId) {
      const track = LEARNING_TRACKS.find(t => t.id === trackId);
      if (!track) return;

      const modal = document.getElementById('learning-detail-modal');
      const titleEl = document.getElementById('modal-track-title');
      const descEl = document.getElementById('modal-track-intro');
      const pointsEl = document.getElementById('modal-track-points');
      const codeEl = document.getElementById('modal-track-code');
      const refsEl = document.getElementById('modal-track-refs');

      if (!modal) return;

      if (titleEl) titleEl.textContent = track.title;
      
      // Intro with Easy Analogy
      if (descEl) {
        let content = `<p class="mb-2">${track.fullContent.intro}</p>`;
        if (track.easyAnalogy) {
          content += `<div class="mt-2.5 p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 font-medium text-xs sm:text-sm">${track.easyAnalogy}</div>`;
        }
        if (track.youtube) {
          content += `
            <div class="mt-3 p-3.5 rounded-2xl bg-red-50 border border-red-200 flex items-center justify-between gap-3">
              <div class="flex items-center gap-2">
                <span class="text-xl">📺</span>
                <div>
                  <div class="text-xs font-bold text-red-700">추천 교육 유튜브 영상</div>
                  <div class="text-[11px] text-red-600">${track.youtube.title}</div>
                </div>
              </div>
              <a href="${track.youtube.url}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center gap-1 shrink-0 shadow-xs">
                <span>영상 보기</span>
                <i data-lucide="external-link" class="w-3 h-3"></i>
              </a>
            </div>
          `;
        }
        descEl.innerHTML = content;
      }

      if (pointsEl) {
        pointsEl.innerHTML = track.fullContent.keyPoints.map(p => {
          const formatted = p.replace(/\*\*(.*?)\*\*/g, '<strong class="text-slate-900 font-bold">$1</strong>');
          return `
            <li class="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
              <span class="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 shrink-0"></span>
              <span>${formatted}</span>
            </li>
          `;
        }).join('');
      }

      if (codeEl) {
        codeEl.textContent = track.fullContent.easyExample || track.fullContent.codeSnippet || '// 준비된 예제가 곧 업데이트됩니다.';
      }

      if (refsEl) {
        refsEl.innerHTML = track.fullContent.references.map(r => `
          <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-indigo-50 text-indigo-600 text-xs font-medium border border-slate-200 hover:border-indigo-200 transition-colors">
            <span>${r.name}</span>
            <i data-lucide="external-link" class="w-3 h-3"></i>
          </a>
        `).join('');
      }

      modal.classList.remove('hidden');
      modal.classList.add('flex');
      sound.pop();
      if (window.lucide) window.lucide.createIcons();
    }

    closeTrackModal() {
      const modal = document.getElementById('learning-detail-modal');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }

    // ==========================================
    // 2. INTERACTIVE PROMPT LAB
    // ==========================================
    initPromptLab() {
      const templateSelector = document.getElementById('prompt-template-list');
      if (templateSelector) {
        templateSelector.innerHTML = PROMPT_TEMPLATES.map((tmpl, idx) => `
          <button data-action="load-template" data-template-id="${tmpl.id}" class="template-chip px-3.5 py-1.5 text-xs font-semibold rounded-xl border border-slate-200 bg-white/80 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition-all flex items-center gap-1.5 ${idx === 0 ? 'active-template bg-indigo-600 text-white border-indigo-600 hover:text-white' : 'text-slate-600'}">
            <i data-lucide="${tmpl.icon}" class="w-3.5 h-3.5"></i>
            <span>${tmpl.name}</span>
          </button>
        `).join('');
      }

      // Load first template as default
      if (PROMPT_TEMPLATES.length > 0) {
        this.loadTemplate(PROMPT_TEMPLATES[0].id);
      }

      // Temperature slider
      const tempSlider = document.getElementById('prompt-temp');
      const tempVal = document.getElementById('temp-val');
      if (tempSlider && tempVal) {
        tempSlider.addEventListener('input', (e) => {
          tempVal.textContent = e.target.value;
        });
      }
    }

    loadTemplate(templateId) {
      const tmpl = PROMPT_TEMPLATES.find(t => t.id === templateId);
      if (!tmpl) return;

      const systemInput = document.getElementById('prompt-system');
      const userInput = document.getElementById('prompt-user');
      const tempSlider = document.getElementById('prompt-temp');
      const tempVal = document.getElementById('temp-val');

      if (systemInput) systemInput.value = tmpl.system;
      if (userInput) userInput.value = tmpl.user;
      if (tempSlider) tempSlider.value = tmpl.temp;
      if (tempVal) tempVal.textContent = tmpl.temp;

      document.querySelectorAll('.template-chip').forEach(chip => {
        if (chip.getAttribute('data-template-id') === templateId) {
          chip.className = 'template-chip active-template px-3.5 py-1.5 text-xs font-semibold rounded-xl bg-indigo-600 text-white border border-indigo-600 transition-all flex items-center gap-1.5';
        } else {
          chip.className = 'template-chip px-3.5 py-1.5 text-xs font-semibold rounded-xl border border-slate-200 bg-white/80 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition-all flex items-center gap-1.5';
        }
      });

      sound.pop();
    }

    runPromptSimulation() {
      const systemVal = document.getElementById('prompt-system')?.value.trim();
      const userVal = document.getElementById('prompt-user')?.value.trim();
      const outputContainer = document.getElementById('prompt-output');
      const runBtn = document.getElementById('run-prompt-btn');

      if (!userVal) {
        this.showToast('프롬프트 내용을 입력해주세요!');
        return;
      }

      sound.softBeep();
      if (runBtn) {
        runBtn.disabled = true;
        runBtn.innerHTML = `<i data-lucide="loader-2" class="w-4 h-4 animate-spin"></i><span>Gemini 추론 중...</span>`;
        if (window.lucide) window.lucide.createIcons();
      }

      outputContainer.innerHTML = `
        <div class="flex items-center gap-2 text-indigo-600 text-xs font-medium animate-pulse py-4">
          <span class="w-2 h-2 rounded-full bg-indigo-500 animate-ping"></span>
          <span>Google Gemini 신경망 모델이 다단계 추론을 수행 중입니다...</span>
        </div>
      `;

      // Realistic response simulation based on context
      setTimeout(() => {
        let simulatedReply = '';
        if (userVal.includes('calculateTotal') || userVal.includes('코드')) {
          simulatedReply = `### 🌟 Google AI 시니어 엔지니어 코드 리뷰 결과

**1. 분석된 주요 개선점:**
- **불변성 및 함수형 프로그래밍 미준수**: \`for\` 루프와 \`total\` 변수 재할당 대신 \`reduce\`를 사용하면 부수 효과(Side-effect) 없는 순수 함수로 작성할 수 있습니다.
- **예외 처리 & 안전성**: \`items\`가 비어있거나 \`null\`일 때의 방어 로직(\`Array.isArray\`)이 권장됩니다.
- **기본 세율 처리**: 기본 세율 10%(\`1.1\`)를 매직 넘버 대신 명시적 상수로 분리하는 것이 유지보수에 유리합니다.

**2. 모던 ES6+ 리팩토링 제안 코드:**
\`\`\`javascript
/**
 * 장바구니 아이템의 총 결제 금액을 계산합니다.
 * @param {Array<{price: number, taxRate?: number}>} items
 * @returns {number} 총 금액
 */
const DEFAULT_TAX_RATE = 1.1;

export const calculateTotal = (items = []) => {
  if (!Array.isArray(items)) return 0;

  return items.reduce((acc, item) => {
    if (!item || item.price <= 0) return acc;
    const taxRate = item.taxRate ?? DEFAULT_TAX_RATE;
    return acc + (item.price * taxRate);
  }, 0);
};
\`\`\`
> **Gemini 추론 소요 시간:** 280ms (Flash 초저지연 모드)`;
        } else if (userVal.includes('Gemini 2.0') || userVal.includes('혁신')) {
          simulatedReply = `### 🚀 Google Gemini 2.0 핵심 혁신 3가지

1. **실시간 멀티모달 오디오 & 비디오 스트리밍 대화**:
   - 지연 시간 없는(sub-second) 자연스러운 실시간 음성/화상 양방향 대화 지원 (Project Astra 기술 탑재)
2. **에이전틱(Agentic) 자율 도구 실행 및 코드 인터프리터**:
   - 단순 텍스트 생성을 넘어 웹 브라우징, 컴퓨터 화면 제어, 다단계 자율 작업 수행
3. **Gemini Flash 2.0의 혁신적 가성비**:
   - 1.5 Pro 수준의 높은 벤치마크 지능을 유지하면서 3배 빠른 처리 속도와 파격적인 저렴한 토큰 비용 달성

> **Grounding 출처:** Google DeepMind / Google I/O 공식 발표 세션`;
        } else if (userVal.includes('JSON')) {
          simulatedReply = `\`\`\`json
[
  {
    "name": "네이버 (NAVER)",
    "ai_service": "하이퍼클로바X (HyperCLOVA X)",
    "established_year": 1999
  }
]
\`\`\``;
        } else if (userVal.includes('팟캐스트') || userVal.includes('NotebookLM')) {
          simulatedReply = `### 🎙️ NotebookLM Audio Overview: AI 팟캐스트 스크립트

**[시그널 음악: 통통 튀는 경쾌한 로파이 인트로 (3초)]**

**진행자 A (차분하고 호기심 많은 톤):**  
"여러분, 안녕하세요! 오늘 딥다이브 토크에서는 요즘 개발자 커뮤니티를 완전히 뒤흔들고 있는 구글의 'Gemini 2.0'과 'Antigravity(AGY)'에 대해 이야기해 보려고 합니다. B님, 사실 개발자들 예전에는 하루 종일 오타 잡고 환경설정 하느라 밤샜잖아요?"

**진행자 B (열정적이고 유쾌한 톤):**  
"아, 말도 마세요! 패키지 버전 충돌 한 번 나면 주말이 통째로 날아갔죠. 그런데 이번에 나온 Antigravity를 보면... 이건 단순한 자동 완성이 아니라, 옆자리에 24시간 안 지치는 천재 시니어 개발자가 딱 붙어서 '이 버그는 내가 백그라운드에서 고쳐둘 테니 넌 설계에 집중해!'라고 말해주는 느낌이에요!"

**진행자 A:**  
"맞아요! 특히 200만 토큰의 초장문맥을 가진 Gemini와 결합되니까, 몇 년 치 레거시 코드베이스를 통째로 던져줘도 1초 만에 전체 구조를 파악하고 리팩토링 계획을 세우더라고요."

**진행자 B:**  
"결국 인간 개발자는 '아이디어와 창의적 방향'을 제시하고, 복잡하고 지루한 구현의 무게감은 AI가 무중력(Antigravity)으로 띄워주는 시대가 열린 거죠! 자, 그럼 세부 아키텍처를 하나씩 뜯어볼까요?"

> **Grounding 출처:** Google DeepMind Research & NotebookLM Audio Engine`;
        } else {
          simulatedReply = `### 💡 Google Gemini 맞춤형 답변

제공해주신 시스템 인스트럭션에 맞춰 분석한 결과입니다:

> **"트랜스포머의 어텐션(Attention) 메커니즘"**은 쉽게 말해 **'문맥 돋보기'**입니다!
> 
> 예를 들어 *"사과를 먹었다"*와 *"사과를 했다"*라는 문장이 있을 때, 
> 우리 뇌는 '사과'라는 단어를 볼 때 뒤에 오는 '먹었다(과일)'와 '했다(미안함)'를 돋보기로 함께 살피며 진짜 뜻을 알아차리죠!
> 
> 트랜스포머 모델도 마찬가지로 모든 단어들 사이의 '친밀도 점수'를 계산해서, 지금 단어와 가장 중요한 짝꿍 단어에 시선(Attention)을 집중시키는 마법 같은 알고리즘이랍니다! 🍎🔍`;
        }

        outputContainer.innerHTML = `
          <div class="prose prose-sm max-w-none text-slate-800 space-y-3 leading-relaxed">
            ${simulatedReply.replace(/```(javascript|json)?([\s\S]*?)```/g, '<pre class="bg-slate-900 text-slate-100 p-3.5 rounded-xl text-xs font-mono overflow-x-auto my-2"><code>$2</code></pre>').replace(/\n\n/g, '<p></p>')}
          </div>
        `;

        sound.fanfare();
        if (runBtn) {
          runBtn.disabled = false;
          runBtn.innerHTML = `<i data-lucide="play" class="w-4 h-4"></i><span>Gemini 시뮬레이션 실행</span>`;
          if (window.lucide) window.lucide.createIcons();
        }
      }, 700);
    }

    // ==========================================
    // 3. DAILY AI KNOWLEDGE QUIZ
    // ==========================================
    renderQuiz() {
      const q = AI_QUIZ_DATA[this.currentQuizIndex];
      const qIndexEl = document.getElementById('quiz-index');
      const qTotalEl = document.getElementById('quiz-total');
      const qTextEl = document.getElementById('quiz-question');
      const optionsContainer = document.getElementById('quiz-options');
      const feedbackEl = document.getElementById('quiz-feedback');
      const nextBtn = document.getElementById('quiz-next-btn');

      if (!qTextEl || !optionsContainer) return;

      if (qIndexEl) qIndexEl.textContent = this.currentQuizIndex + 1;
      if (qTotalEl) qTotalEl.textContent = AI_QUIZ_DATA.length;
      qTextEl.textContent = q.question;

      if (feedbackEl) feedbackEl.classList.add('hidden');
      if (nextBtn) nextBtn.classList.add('hidden');

      const isAnswered = this.quizAnswered[q.id] !== undefined;

      optionsContainer.innerHTML = q.options.map((opt, idx) => {
        let btnClasses = 'w-full text-left p-3.5 sm:p-4 rounded-2xl border text-xs sm:text-sm font-medium transition-all flex items-center justify-between ';
        if (!isAnswered) {
          btnClasses += 'bg-white/80 hover:bg-indigo-50 border-slate-200/80 hover:border-indigo-300 text-slate-800';
        } else {
          if (idx === q.answer) {
            btnClasses += 'bg-emerald-50 border-emerald-400 text-emerald-800 font-bold';
          } else if (idx === this.quizAnswered[q.id]) {
            btnClasses += 'bg-rose-50 border-rose-400 text-rose-800';
          } else {
            btnClasses += 'bg-slate-50 border-slate-200 text-slate-400 opacity-60';
          }
        }

        return `
          <button data-action="answer-quiz" data-option-idx="${idx}" class="${btnClasses}" ${isAnswered ? 'disabled' : ''}>
            <span>${idx + 1}. ${opt}</span>
            ${isAnswered && idx === q.answer ? '<span class="text-emerald-600 font-bold text-base">✓</span>' : ''}
            ${isAnswered && idx === this.quizAnswered[q.id] && idx !== q.answer ? '<span class="text-rose-500 font-bold text-base">✗</span>' : ''}
          </button>
        `;
      }).join('');

      if (isAnswered && feedbackEl) {
        feedbackEl.classList.remove('hidden');
        feedbackEl.innerHTML = `
          <div class="p-3.5 rounded-2xl ${this.quizAnswered[q.id] === q.answer ? 'bg-emerald-100/70 border border-emerald-200 text-emerald-900' : 'bg-amber-100/70 border border-amber-200 text-amber-900'} text-xs sm:text-sm space-y-1">
            <div class="font-bold flex items-center gap-1.5">
              <span>${this.quizAnswered[q.id] === q.answer ? '🎉 정답입니다!' : '💡 아쉽네요! 정답 및 해설:'}</span>
            </div>
            <p>${q.explanation}</p>
          </div>
        `;
        if (nextBtn) nextBtn.classList.remove('hidden');
      }
    }

    answerQuiz(optionIdx) {
      const q = AI_QUIZ_DATA[this.currentQuizIndex];
      this.quizAnswered[q.id] = optionIdx;

      if (optionIdx === q.answer) {
        this.quizScore++;
        sound.fanfare();
      } else {
        sound.buzz();
      }

      this.renderQuiz();
    }

    nextQuiz() {
      if (this.currentQuizIndex < AI_QUIZ_DATA.length - 1) {
        this.currentQuizIndex++;
        sound.pop();
        this.renderQuiz();
      } else {
        // Quiz completed
        sound.fanfare();
        this.triggerConfetti(true);
        const container = document.getElementById('quiz-box');
        if (container) {
          container.innerHTML = `
            <div class="text-center py-8 space-y-4">
              <div class="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center text-3xl">
                🏆
              </div>
              <h3 class="text-xl font-bold text-slate-900">오늘의 AI 퀴즈 마스터 완료!</h3>
              <p class="text-sm text-slate-600">
                총 ${AI_QUIZ_DATA.length}문제 중 <strong class="text-indigo-600 font-bold">${this.quizScore}문제</strong>를 맞히셨습니다!
              </p>
              <button data-action="reset-quiz" class="btn-gradient px-6 py-2.5 rounded-2xl text-xs font-semibold">
                퀴즈 다시 풀기
              </button>
            </div>
          `;
        }
      }
    }

    resetQuiz() {
      this.currentQuizIndex = 0;
      this.quizScore = 0;
      this.quizAnswered = {};
      sound.pop();
      location.reload(); // Quick reset
    }

    // ==========================================
    // 4. BUILT-IN BREAK MINI APPS
    // ==========================================
    initMiniApps() {
      // 1. Space Dodge
      this.spaceGame = new SpaceDodgeGame('space-dodge-canvas');

      // 2. Zen Breather
      this.zenBreather = new ZenBreather();

      // 3. AI Speed Typer
      this.speedTyper = new AISpeedTyper();
      this.speedTyper.init();

      // 4. Pomodoro
      this.pomodoro = new PomodoroTimer();
      this.pomodoro.updateDisplay();
    }

    // ==========================================
    // 5. CUSTOM APP LAUNCHER & STORE
    // ==========================================
    renderAppStore() {
      const grid = document.getElementById('apps-grid');
      if (!grid) return;

      const filtered = this.apps.filter(app => {
        if (this.appFilter === 'all') return true;
        return app.category === this.appFilter;
      });

      if (filtered.length === 0) {
        grid.innerHTML = `
          <div class="col-span-full text-center py-12 text-slate-400 glass-card rounded-3xl p-8">
            <i data-lucide="package-open" class="w-10 h-10 mx-auto mb-2 text-slate-300"></i>
            <p class="text-sm font-medium">등록된 앱이 없습니다.</p>
            <p class="text-xs text-slate-400 mt-1">상단의 '+ 새 앱 추가' 버튼을 눌러 나만의 사이트나 도구를 등록해보세요!</p>
          </div>
        `;
        if (window.lucide) window.lucide.createIcons();
        return;
      }

      grid.innerHTML = filtered.map(app => {
        const categoryLabels = {
          study: { text: '학습 도구', class: 'bg-blue-50 text-blue-600 border-blue-200' },
          game: { text: '미니 게임', class: 'bg-emerald-50 text-emerald-600 border-emerald-200' },
          relax: { text: '휴식/힐링', class: 'bg-amber-50 text-amber-600 border-amber-200' },
          music: { text: '음악/ASMR', class: 'bg-purple-50 text-purple-600 border-purple-200' },
          tool: { text: '생산성 툴', class: 'bg-slate-100 text-slate-600 border-slate-200' }
        };
        const catInfo = categoryLabels[app.category] || categoryLabels.tool;

        return `
          <div class="glass-card glass-card-hover rounded-3xl p-5 flex flex-col justify-between border border-white/80 group relative transition-all">
            <div>
              <div class="flex items-center justify-between gap-2 mb-3">
                <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border ${catInfo.class}">
                  ${catInfo.text}
                </span>
                
                <div class="flex items-center gap-1">
                  ${app.pinned ? '<span class="text-xs" title="고정됨">📌</span>' : ''}
                  <button data-action="delete-app" data-app-id="${app.id}" class="w-6 h-6 rounded-lg text-slate-300 hover:text-rose-500 hover:bg-rose-50 flex items-center justify-center transition-colors" title="앱 삭제">
                    <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                  </button>
                </div>
              </div>

              <div class="flex items-center gap-3 mb-2.5">
                <div class="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500/10 to-sky-500/10 border border-indigo-100 text-xl flex items-center justify-center shadow-xs">
                  ${app.emoji || '🚀'}
                </div>
                <div>
                  <h4 class="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    ${this.escapeHTML(app.name)}
                  </h4>
                  <span class="text-[11px] text-slate-400 font-mono truncate block max-w-[170px]">${app.openMode === 'modal' ? '인앱 뷰어로 실행' : '새 창으로 실행'}</span>
                </div>
              </div>

              <p class="text-xs text-slate-500 leading-relaxed mb-4 line-clamp-2">
                ${this.escapeHTML(app.desc || '편리하게 바로 접속하는 맞춤형 앱')}
              </p>
            </div>

            <div class="pt-3 border-t border-slate-100 flex items-center gap-2">
              <button data-action="launch-app" data-app-id="${app.id}" class="w-full py-2 rounded-xl text-xs font-semibold bg-white hover:bg-indigo-600 text-indigo-600 hover:text-white border border-indigo-200 hover:border-transparent transition-all shadow-xs flex items-center justify-center gap-1.5">
                <i data-lucide="${app.openMode === 'modal' ? 'play-circle' : 'external-link'}" class="w-3.5 h-3.5"></i>
                <span>앱 실행하기</span>
              </button>
            </div>
          </div>
        `;
      }).join('');

      if (window.lucide) window.lucide.createIcons();
    }

    renderPresetRecommendations() {
      const container = document.getElementById('preset-apps-container');
      if (!container) return;

      container.innerHTML = APP_PRESETS.map((preset, idx) => `
        <div class="flex items-center justify-between p-3 rounded-2xl bg-white/70 border border-slate-100 hover:border-indigo-200 transition-all text-xs">
          <div class="flex items-center gap-2.5">
            <span class="text-xl">${preset.emoji}</span>
            <div>
              <div class="font-bold text-slate-800">${preset.name}</div>
              <div class="text-[11px] text-slate-400">${preset.desc}</div>
            </div>
          </div>
          <button data-action="add-preset-app" data-preset-idx="${idx}" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-indigo-600 hover:text-white text-slate-700 font-medium transition-all flex items-center gap-1 shrink-0">
            <i data-lucide="plus" class="w-3 h-3"></i>
            <span>추가</span>
          </button>
        </div>
      `).join('');

      if (window.lucide) window.lucide.createIcons();
    }

    addPresetApp(idx) {
      const preset = APP_PRESETS[idx];
      if (!preset) return;

      const newApp = {
        id: 'app-' + Date.now(),
        name: preset.name,
        category: preset.category,
        emoji: preset.emoji,
        url: preset.url,
        openMode: preset.openMode,
        desc: preset.desc,
        builtin: false,
        pinned: false
      };

      this.apps.unshift(newApp);
      this.saveApps();
      this.renderAppStore();
      this.triggerConfetti(true);
      this.showToast(`'${preset.name}' 앱이 보관함에 추가되었습니다!`);
    }

    addNewCustomApp(formData) {
      const { name, url, emoji, category, openMode, desc } = formData;
      if (!name || !url) {
        this.showToast('앱 이름과 URL을 모두 입력해주세요.');
        return false;
      }

      let formattedUrl = url.trim();
      if (!formattedUrl.startsWith('http://') && !formattedUrl.startsWith('https://')) {
        formattedUrl = 'https://' + formattedUrl;
      }

      const newApp = {
        id: 'app-' + Date.now(),
        name: name.trim(),
        url: formattedUrl,
        emoji: emoji || '🚀',
        category: category || 'study',
        openMode: openMode || 'newtab',
        desc: desc ? desc.trim() : '직접 등록한 바로가기 앱',
        builtin: false,
        pinned: false
      };

      this.apps.unshift(newApp);
      this.saveApps();
      this.renderAppStore();
      this.triggerConfetti(true);
      this.showToast(`🎉 새로운 앱 '${name}'이(가) 추가되었습니다!`);
      return true;
    }

    deleteApp(appId) {
      const target = this.apps.find(a => a.id === appId);
      if (!target) return;

      if (confirm(`'${target.name}' 앱을 삭제하시겠습니까?`)) {
        this.apps = this.apps.filter(a => a.id !== appId);
        this.saveApps();
        this.renderAppStore();
        sound.pop();
        this.showToast(`'${target.name}' 앱이 삭제되었습니다.`);
      }
    }

    resetDefaultApps() {
      if (confirm('기본 앱 목록으로 복원하시겠습니까? (직접 추가한 앱은 유지됩니다)')) {
        const userCustomApps = this.apps.filter(a => !a.builtin);
        this.apps = [...DEFAULT_APPS, ...userCustomApps];
        this.saveApps();
        this.renderAppStore();
        sound.pop();
        this.showToast('기본 앱 목록이 복원되었습니다.');
      }
    }

    launchApp(appId) {
      const app = this.apps.find(a => a.id === appId);
      if (!app) return;

      sound.pop();
      if (app.openMode === 'modal') {
        const modal = document.getElementById('in-app-viewer-modal');
        const frame = document.getElementById('in-app-frame');
        const title = document.getElementById('in-app-modal-title');
        const externalLink = document.getElementById('in-app-external-link');

        if (modal && frame) {
          if (title) title.textContent = `${app.emoji} ${app.name}`;
          if (externalLink) externalLink.href = app.url;
          frame.src = app.url;
          modal.classList.remove('hidden');
          modal.classList.add('flex');
        }
      } else {
        window.open(app.url, '_blank', 'noopener,noreferrer');
      }
    }

    closeInAppModal() {
      const modal = document.getElementById('in-app-viewer-modal');
      const frame = document.getElementById('in-app-frame');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
      if (frame) {
        frame.src = 'about:blank'; // stop audio/video
      }
    }

    saveApps() {
      localStorage.setItem('googleai_custom_apps', JSON.stringify(this.apps));
    }

    exportApps() {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(this.apps, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", `my_google_ai_apps_${new Date().toISOString().slice(0,10)}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      sound.success();
      this.showToast('내 앱 목록이 안전하게 파일로 저장되었습니다! 💾');
    }

    importApps(file) {
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const imported = JSON.parse(e.target.result);
          if (Array.isArray(imported)) {
            this.apps = imported;
            this.saveApps();
            this.renderAppStore();
            sound.fanfare();
            this.triggerConfetti(true);
            this.showToast('백업 파일에서 내 앱 목록을 성공적으로 복원했습니다! 🎉');
          } else {
            alert('올바른 백업 파일 형식이 아닙니다.');
          }
        } catch(err) {
          alert('파일을 읽는 도중 오류가 발생했습니다.');
        }
      };
      reader.readAsText(file);
    }

    // ==========================================
    // 6. QUESTS & SCRATCHPAD
    // ==========================================
    renderQuests() {
      const listEl = document.getElementById('quest-list');
      const countEl = document.getElementById('quest-count');
      const progressEl = document.getElementById('quest-progress');

      if (!listEl) return;

      const total = this.quests.length;
      const completed = this.quests.filter(q => q.completed).length;
      const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

      if (countEl) countEl.textContent = `${completed} / ${total} 완료`;
      if (progressEl) progressEl.style.width = `${percent}%`;

      listEl.innerHTML = this.quests.map(quest => `
        <div data-action="toggle-quest" data-quest-id="${quest.id}" class="flex items-center justify-between p-3 rounded-2xl bg-white/80 border border-slate-100 hover:border-indigo-200 cursor-pointer select-none transition-all group ${quest.completed ? 'opacity-65 bg-slate-50' : ''}">
          <div class="flex items-center gap-3">
            <div class="w-5 h-5 rounded-lg border flex items-center justify-center transition-all ${quest.completed ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-300 group-hover:border-indigo-400'}">
              ${quest.completed ? '<i data-lucide="check" class="w-3.5 h-3.5"></i>' : ''}
            </div>
            <span class="text-xs sm:text-sm font-medium ${quest.completed ? 'line-through text-slate-400' : 'text-slate-800'}">
              ${this.escapeHTML(quest.text)}
            </span>
          </div>
          <button data-action="delete-quest" data-quest-id="${quest.id}" class="text-slate-300 hover:text-rose-500 p-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity" title="퀘스트 삭제">
            <i data-lucide="x" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      `).join('');

      if (window.lucide) window.lucide.createIcons();
    }

    toggleQuest(questId) {
      const quest = this.quests.find(q => q.id === questId);
      if (!quest) return;

      quest.completed = !quest.completed;
      if (quest.completed) {
        sound.success();
      } else {
        sound.pop();
      }

      this.saveQuests();
      this.renderQuests();

      if (this.quests.every(q => q.completed)) {
        this.triggerConfetti(true);
        this.showToast('모든 퀘스트를 완료하셨습니다! 대단해요! 🎉');
      }
    }

    addQuest(text) {
      if (!text.trim()) return;
      const newQuest = {
        id: 'q-' + Date.now(),
        text: text.trim(),
        completed: false
      };
      this.quests.push(newQuest);
      this.saveQuests();
      this.renderQuests();
      sound.pop();
      this.showToast('새 퀘스트가 등록되었습니다.');
    }

    deleteQuest(questId) {
      this.quests = this.quests.filter(q => q.id !== questId);
      this.saveQuests();
      this.renderQuests();
      sound.pop();
    }

    resetQuests() {
      if (confirm('기본 학습 퀘스트 목록으로 복원하시겠습니까?')) {
        this.quests = [...DEFAULT_QUESTS];
        this.saveQuests();
        this.renderQuests();
        sound.pop();
        this.showToast('퀘스트가 초기화되었습니다.');
      }
    }

    saveQuests() {
      localStorage.setItem('googleai_quests', JSON.stringify(this.quests));
    }

    initMemo() {
      const memo = document.getElementById('quick-memo');
      const countEl = document.getElementById('memo-char-count');
      const statusEl = document.getElementById('memo-status');
      if (!memo) return;

      memo.value = localStorage.getItem('googleai_quick_memo') || '';
      if (countEl) countEl.textContent = `${memo.value.length}자 작성됨`;

      memo.addEventListener('input', () => {
        if (countEl) countEl.textContent = `${memo.value.length}자 작성됨`;
        if (statusEl) statusEl.textContent = '저장 중...';

        clearTimeout(this.memoSaveTimeout);
        this.memoSaveTimeout = setTimeout(() => {
          localStorage.setItem('googleai_quick_memo', memo.value);
          if (statusEl) statusEl.textContent = '자동 저장됨';
        }, 500);
      });
    }

    // ==========================================
    // 7. EVENT DELEGATION
    // ==========================================
    bindEvents() {
      document.addEventListener('click', (e) => {
        const actionBtn = e.target.closest('[data-action]');
        if (!actionBtn) return;

        const action = actionBtn.getAttribute('data-action');

        switch (action) {
          // Theme & UI
          case 'set-theme':
            this.setTheme(actionBtn.getAttribute('data-theme'));
            break;
          case 'toggle-sound':
            this.toggleSound();
            break;
          case 'confetti':
            this.triggerConfetti(true);
            break;

          // Learning Tracks
          case 'open-track-modal':
            this.openTrackModal(actionBtn.getAttribute('data-track-id'));
            break;
          case 'close-track-modal':
            this.closeTrackModal();
            break;
          case 'toggle-track-done':
            e.stopPropagation();
            this.toggleTrackDone(actionBtn.getAttribute('data-track-id'));
            break;
          case 'copy-code':
            const codeEl = document.getElementById('modal-track-code');
            if (codeEl) this.copyText(codeEl.textContent, '코드 스니펫');
            break;

          // Prompt Lab
          case 'load-template':
            this.loadTemplate(actionBtn.getAttribute('data-template-id'));
            break;
          case 'run-prompt':
            this.runPromptSimulation();
            break;
          case 'copy-prompt-result':
            const outEl = document.getElementById('prompt-output');
            if (outEl) this.copyText(outEl.innerText, 'Gemini 결과');
            break;

          // Quiz
          case 'answer-quiz':
            this.answerQuiz(parseInt(actionBtn.getAttribute('data-option-idx'), 10));
            break;
          case 'next-quiz':
            this.nextQuiz();
            break;
          case 'reset-quiz':
            this.resetQuiz();
            break;

          // Mini Apps
          case 'start-space-game':
            if (this.spaceGame) this.spaceGame.start();
            break;
          case 'toggle-zen':
            if (this.zenBreather) this.zenBreather.toggle();
            break;
          case 'start-typer':
            if (this.speedTyper) this.speedTyper.start();
            break;
          case 'toggle-pomo':
            if (this.pomodoro) this.pomodoro.toggle();
            break;
          case 'reset-pomo':
            if (this.pomodoro) this.pomodoro.reset();
            break;
          case 'set-pomo-mode':
            if (this.pomodoro) this.pomodoro.setMode(actionBtn.getAttribute('data-mode'));
            break;

          // Ambient Sounds
          case 'toggle-ambient-rain':
            const rainActive = sound.toggleRainAmbient(!sound.ambientNodes.rain);
            actionBtn.classList.toggle('bg-sky-500', rainActive);
            actionBtn.classList.toggle('text-white', rainActive);
            this.showToast(rainActive ? '빗소리 앰비언트 ON 🌧️' : '빗소리 OFF');
            break;
          case 'toggle-ambient-synth':
            const synthActive = sound.toggleSynthAmbient(!sound.ambientNodes.synth);
            actionBtn.classList.toggle('bg-purple-500', synthActive);
            actionBtn.classList.toggle('text-white', synthActive);
            this.showToast(synthActive ? '신스 패드 앰비언트 ON 🎵' : '신스 패드 OFF');
            break;

          // Custom Apps
          case 'filter-apps':
            this.appFilter = actionBtn.getAttribute('data-category');
            document.querySelectorAll('[data-action="filter-apps"]').forEach(btn => {
              btn.classList.toggle('bg-slate-900', btn.getAttribute('data-category') === this.appFilter);
              btn.classList.toggle('text-white', btn.getAttribute('data-category') === this.appFilter);
              btn.classList.toggle('text-slate-600', btn.getAttribute('data-category') !== this.appFilter);
            });
            sound.pop();
            this.renderAppStore();
            break;
          case 'launch-app':
            this.launchApp(actionBtn.getAttribute('data-app-id'));
            break;
          case 'delete-app':
            e.stopPropagation();
            this.deleteApp(actionBtn.getAttribute('data-app-id'));
            break;
          case 'add-preset-app':
            this.addPresetApp(parseInt(actionBtn.getAttribute('data-preset-idx'), 10));
            break;
          case 'open-add-app-modal':
            const addModal = document.getElementById('add-app-modal');
            if (addModal) {
              addModal.classList.remove('hidden');
              addModal.classList.add('flex');
            }
            sound.pop();
            break;
          case 'close-add-app-modal':
            const addM = document.getElementById('add-app-modal');
            if (addM) {
              addM.classList.add('hidden');
              addM.classList.remove('flex');
            }
            break;
          case 'close-in-app-modal':
            this.closeInAppModal();
            break;
          case 'reset-default-apps':
            this.resetDefaultApps();
            break;
          case 'export-apps':
            this.exportApps();
            break;
          case 'trigger-import-apps':
            const fileInput = document.getElementById('import-apps-file-input');
            if (fileInput) fileInput.click();
            break;

          // Quests & Memo
          case 'toggle-quest':
            this.toggleQuest(actionBtn.getAttribute('data-quest-id'));
            break;
          case 'delete-quest':
            e.stopPropagation();
            this.deleteQuest(actionBtn.getAttribute('data-quest-id'));
            break;
          case 'reset-quests':
            this.resetQuests();
            break;
          case 'copy-memo':
            const memoEl = document.getElementById('quick-memo');
            if (memoEl) this.copyText(memoEl.value, '메모');
            break;
          case 'clear-memo':
            if (confirm('메모를 모두 지우시겠습니까?')) {
              const memoInput = document.getElementById('quick-memo');
              if (memoInput) memoInput.value = '';
              localStorage.removeItem('googleai_quick_memo');
              this.showToast('메모가 삭제되었습니다.');
            }
            break;
        }
      });

      // Add Quest Form
      const addQuestForm = document.getElementById('add-quest-form');
      if (addQuestForm) {
        addQuestForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const input = document.getElementById('quest-input');
          if (input && input.value.trim()) {
            this.addQuest(input.value);
            input.value = '';
          }
        });
      }

      // Add App Form Modal Submission
      const addAppForm = document.getElementById('add-app-form');
      if (addAppForm) {
        addAppForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const name = document.getElementById('new-app-name')?.value;
          const url = document.getElementById('new-app-url')?.value;
          const emoji = document.getElementById('new-app-emoji')?.value;
          const category = document.getElementById('new-app-category')?.value;
          const openMode = document.getElementById('new-app-mode')?.value;
          const desc = document.getElementById('new-app-desc')?.value;

          const success = this.addNewCustomApp({ name, url, emoji, category, openMode, desc });
          if (success) {
            addAppForm.reset();
            const modal = document.getElementById('add-app-modal');
            if (modal) {
              modal.classList.add('hidden');
              modal.classList.remove('flex');
            }
          }
        });
      }

      // Import Apps File Input Listener
      const importInput = document.getElementById('import-apps-file-input');
      if (importInput) {
        importInput.addEventListener('change', (e) => {
          if (e.target.files && e.target.files[0]) {
            this.importApps(e.target.files[0]);
            e.target.value = ''; // Reset input
          }
        });
      }
    }
  }

  // Instantiate application when DOM is ready
  document.addEventListener('DOMContentLoaded', () => {
    window.GoogleAIHub.App = new App();
  });

})(window.GoogleAIHub);

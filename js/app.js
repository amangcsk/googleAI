/**
 * Google AI Learning Hub & Break Apps - Application Orchestrator
 * Clean Architecture & Event Delegation
 */

window.GoogleAIHub = window.GoogleAIHub || {};

(function (ns) {
  const { LEARNING_TRACKS, PROMPT_TEMPLATES, AI_QUIZ_DATA, DEFAULT_APPS, APP_PRESETS, DEFAULT_QUESTS } = ns.Data;
  const sound = ns.Sound;
  const ParticleBackground = ns.Particles || null;
  const { SpaceDodgeGame, ZenBreather, AISpeedTyper, PomodoroTimer } = ns.MiniApps;

  class App {
    constructor() {
      // Storage State: Strictly respect user's saved modifications in localStorage
      const savedApps = localStorage.getItem('gemini_hub_apps_v2');
      if (savedApps !== null) {
        try {
          this.apps = JSON.parse(savedApps);
          this.apps.forEach(app => {
            if (app.builtin && (app.id === 'app-quick-draw' || app.id === 'app-2048')) {
              app.openMode = 'newtab';
            }
          });
        } catch (e) {
          this.apps = [...DEFAULT_APPS];
        }
      } else {
        this.apps = [...DEFAULT_APPS];
      }

      this.quests = JSON.parse(localStorage.getItem('gemini_hub_quests_v2')) || [...DEFAULT_QUESTS];
      this.completedTracks = JSON.parse(localStorage.getItem('gemini_hub_completed_tracks_v2')) || [];
      this.appFilter = 'all';
      this.currentQuizIndex = 0;
      this.quizScore = 0;
      this.quizAnswered = {};
      this.initialQuizHTML = null;

      // Mini-App Instances
      this.spaceGame = null;
      this.zenBreather = null;
      this.speedTyper = null;
      this.pomodoro = null;

      this.init();
    }

    init() {
      // 1. Initialize Particles Background
      this.particles = (ParticleBackground && document.getElementById('antigravity-canvas'))
        ? new ParticleBackground('antigravity-canvas') : null;

      // 2. Initialize Theme & Sound Status
      this.initTheme();
      this.updateSoundButton();

      // 3. Render Learning Tracks
      this.renderLearningTracks();
      this.updateLearningProgress();

      // 4. Initialize Prompt Lab
      this.initPromptLab();

      // 5. Initialize Daily Quiz
      const quizBox = document.getElementById('quiz-box');
      if (quizBox) {
        this.initialQuizHTML = quizBox.innerHTML;
      }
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
      const savedTheme = 'google-clean';
      document.body.setAttribute('data-theme', savedTheme);
      this.updateActiveThemeButton(savedTheme);
    }

    setTheme(themeName) {
      document.body.setAttribute('data-theme', themeName);
      localStorage.setItem('googleai_theme', themeName);
      this.updateActiveThemeButton(themeName);
      if (this.particles) {
        this.particles.setTheme(themeName);
      }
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
      if (isMuted) {
        document.querySelector('[data-action="toggle-ambient-rain"]')?.classList.remove('bg-sky-500', 'text-white');
        document.querySelector('[data-action="toggle-ambient-synth"]')?.classList.remove('bg-purple-500', 'text-white');
      }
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
          <a href="${track.specialPageUrl}" class="w-full py-2.5 px-3 rounded-xl text-sm font-bold bg-blue-50 text-blue-800 border border-blue-200 hover:bg-blue-100 flex items-center justify-center gap-1.5">
            <span>처음 배우기 교실로 가기</span>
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
                <div class="w-11 h-11 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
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
      localStorage.setItem('gemini_hub_completed_tracks_v2', JSON.stringify(this.completedTracks));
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

      // Realistic response simulation based on Gemini latest features context
      setTimeout(() => {
        let simulatedReply = '';
        if (userVal.includes('Deep Research') || userVal.includes('Gemini 4') || userVal.includes('3.8 Flash') || userVal.includes('심층 보고서')) {
          simulatedReply = `### 📑 Gemini Deep Research 심층 비교 보고서

**1. 핵심 모델 라인업 비교 (2026 기준)**
- **Gemini 4 (Carbon · Argon · Hydrogen 4)**: 고난도 추론, 대형 코드 아키텍처, 사이버 보안 분석, 64K~초대규모 장문 출력 및 자율 작업(Tasks)에 최적화된 프론티어 모델군입니다.
- **Gemini 3.8 Flash & Live**: 일상 대화·실시간 요약·멀티모달 처리에 특화된 초고속 모델로, 작업 난이도에 맞춰 **Thinking Level(사고 깊이)**을 유연하게 조절합니다.

**2. 사용자 유형별 최적 신기능 조합 제안**
- **일반 사용자·학습자**: \`Gemini 3.8 Flash\` + \`Gemini Live (카메라/화면 공유)\` + \`Nano Banana (직관적 이미지 편집)\` + \`Tasks in Gemini (주간 요약 자동화)\`
- **직장인·연구원**: \`Deep Research (웹 + Drive 교차 분석)\` → \`Canvas (인터랙티브 문서/발표 초안 편집)\` → \`Workspace 통합\`
- **개발자·엔지니어**: \`Gemini 4 Argon/Carbon\` + \`Deep Think (복잡한 버그·알고리즘 검증)\` + \`AI Studio API (Thinking Level 제어)\`

> **Deep Research 검증 요약:** 총 48개 공식 릴리스 노트 및 기술 문서 교차 검토 완료 · Canvas로 즉시 내보내기 가능`;
        } else if (userVal.includes('Canvas') || userVal.includes('Nano Banana') || userVal.includes('설명서') || userVal.includes('부모님')) {
          simulatedReply = `### 🎨 Gemini Canvas 공동 작업 초안: 부모님용 1장 가이드

**[제목] 손가락 하나로 쓰는 마법 같은 제미나이 신기능 2가지**

**① Gemini Live 카메라로 물어보기 (글자 칠 필요 없어요!)**
1. 제미나이 앱 오른쪽 아래 **파형(Live) 버튼**을 톡 누릅니다.
2. **카메라 모양**을 켜고 궁금한 꽃, 약봉지, 세탁기 버튼을 비춥니다.
3. 전화하듯 *"이 버튼은 무슨 기능이야?"*라고 편하게 물어보세요!

**② Nano Banana로 사진 3초 만에 고치기**
1. 제미나이에 사진을 올린 뒤, 바꾸고 싶은 곳에 **손가락으로 동그라미**를 그립니다.
2. *"이 배경을 화사한 벚꽃길로 바꿔줘"*라고 말하면 끝!

**📝 함께 풀어보는 초간단 OX 퀴즈**
- **Q1.** Gemini Live는 말을 끊고 중간에 다시 질문해도 알아듣는다. (**정답: O**)
- **Q2.** Nano Banana는 복잡한 영어를 외워야만 사진을 고칠 수 있다. (**정답: X** - 동그라미만 그리면 됩니다!)
- **Q3.** 제미나이 대화 기록을 남겨도 AI 학습 제외(Opt-out)를 설정할 수 있다. (**정답: O**)

> **Canvas 편집 팁:** 위 문서를 드래그해 [더 짧은 버전] 또는 [큰 글씨 카드뉴스]로 즉시 변환할 수 있습니다.`;
        } else if (userVal.includes('Tasks') || userVal.includes('자동화') || userVal.includes('캘린더') || userVal.includes('일요일')) {
          simulatedReply = `### 🚀 Tasks in Gemini 자동화 워크플로우 설계 (Hydrogen 4)

**[작업 이름]** 매주 일요일 주간 IT 브리핑 & 다음 주 일정 체크리스트

**1단계: 예약 트리거 (Schedule Trigger)**
- 매주 일요일 오후 8:00 (KST) 자동 백그라운드 실행

**2단계: 정보 수집 및 교차 분석**
- **웹 리서치**: 지난 7일간 발표된 공식 Google Gemini 및 핵심 AI 신기능 소식 중 실무 영향도가 높은 3건 선별
- **Workspace 연동**: \`@Google Calendar\`에서 다가오는 월~금 주요 미팅·약속·마감일 조회

**3단계: 결과물 생성 & 알림 발송**
- 핵심 뉴스 3줄 요약 + 다음 주 요일별 준비물 체크리스트를 스마트폰 푸시 알림과 **Daily Brief** 카드로 전달

**4단계: 안전 가드레일 (Human-in-the-loop)**
- 일정 변경이나 외부 메일 발송이 필요한 항목은 자동 실행하지 않고 **사용자 1-탭 승인 버튼**으로 최종 확인 요청

> **상태:** Tasks in Gemini 무료 티어(한국 지원)에서 즉시 활성화 가능한 표준 워크플로우입니다.`;
        } else if (userVal.includes('Deep Think') || userVal.includes('다중 가설') || userVal.includes('주간 보고서') || userVal.includes('검증')) {
          simulatedReply = `### 🧠 Gemini Deep Think 다중 가설 검증 리포트

**[목표]** 하루 30분 투자로 주간 보고서 작성 시간 50% 단축 전략 검증

**🔍 병렬 가설 탐색 (3가지 시나리오 비교)**
- **가설 A (단순 텍스트 복사·요약)**: 진입 장벽은 낮으나, 매주 프롬프트를 새로 써야 하고 톤앤매너가 들쑥날쑥함. *(예상 단축률: 20%)*
- **가설 B (완전 자동화 스크립트 구축)**: 장기 효율은 높으나 초기 설정에 며칠이 걸려 하루 30분 조건에서 중도 포기 위험 높음. *(실패 위험: 높음)*
- **가설 C (Workspace 연동 + 전용 Gem + Canvas 템플릿)**: \`@Drive/@Gmail\`에서 주간 활동 수집 → 사내 보고서 양식을 학습시킨 **전용 Gem**으로 초안 작성 → **Canvas**에서 5분 최종 다듬기. *(예상 단축률: 55~65%, 실패 위험: 매우 낮음)*

**✅ 최종 검증 결론: 가설 C 채택 (3일 실행 로드맵)**
1. **1일차 (30분)**: 기존 우수 주간 보고서 2건을 첨부해 나만의 '주간 보고서 Gem' 생성
2. **2일차 (30분)**: Gemini 설정에서 Workspace(Drive·Gmail) 연동 및 학습 제외(Opt-out) 확인
3. **3일차 (30분)**: 금주 메일·문서 기반 자동 초안 생성 후 Canvas에서 핵심 수치만 검수 완료

> **Deep Think 추론 요약:** 3개 가설 교차 검증 완료 · 리스크 최소화 & 즉각 효과 극대화 경로 도출`;
        } else if (userVal.includes('calculateTotal') || userVal.includes('코드')) {
          simulatedReply = `### 💻 Gemini 4 Argon 시니어 코드 리뷰 결과

**1. 주요 개선 포인트**
- 불변성 유지를 위해 \`reduce\` 기반 순수 함수로 리팩토링 권장
- 입력 배열 유효성(\`Array.isArray\`) 및 비정상 가격 방어 로직 추가
- 기본 세율 상수(\`DEFAULT_TAX_RATE\`) 분리로 가독성 및 유지보수성 강화

\`\`\`javascript
const DEFAULT_TAX_RATE = 1.1;

export const calculateTotal = (items = []) => {
  if (!Array.isArray(items)) return 0;
  return items.reduce((acc, item) => {
    if (!item || item.price <= 0) return acc;
    return acc + item.price * (item.taxRate ?? DEFAULT_TAX_RATE);
  }, 0);
};
\`\`\`
> **Gemini 4 Argon 코드 분석 완료**`;
        } else {
          simulatedReply = `### ✨ Google Gemini 최신 모델 맞춤형 응답

**입력하신 질문:** "${this.escapeHTML(userVal)}"

설정하신 System Instruction과 Temperature 값을 반영하여 분석한 결과입니다:

1. **핵심 요약**: 요청하신 주제에 대해 가장 최신 맥락을 반영하여 명확하고 실용적인 답변을 정리했습니다.
2. **추천 Gemini 신기능 연계**: 더 깊은 자료 조사가 필요하면 **Deep Research**, 결과물을 직접 다듬으려면 **Canvas**, 반복 실행이 필요하면 **Tasks in Gemini**를 함께 활용해 보세요.
3. **다음 단계**: 원하는 형식(표, 체크리스트, 이메일 초안, 코드 등)을 추가로 지정해 주시면 즉시 맞춰서 재구성해 드립니다.

> **엔진:** Google Gemini 3.8 Flash / Thinking Level: Balanced`;
        }

        // Clean lightweight Markdown-to-HTML formatting
        const formattedHtml = simulatedReply
          .replace(/```(javascript|json)?\n?([\s\S]*?)```/g, '<pre class="bg-slate-900 text-slate-100 p-3.5 rounded-xl text-xs font-mono overflow-x-auto my-2"><code>$2</code></pre>')
          .replace(/^### (.*)$/gm, '<h4 class="text-sm font-extrabold text-indigo-700 mt-1 mb-2">$1</h4>')
          .replace(/^> (.*)$/gm, '<div class="mt-3 p-2.5 rounded-xl bg-blue-50/80 border-l-4 border-blue-500 text-[11px] text-slate-600">$1</div>')
          .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-slate-900">$1</strong>')
          .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-slate-100 text-indigo-700 font-mono text-[11px]">$1</code>')
          .replace(/\n\n/g, '<div class="h-2"></div>')
          .replace(/\n/g, '<br>');

        outputContainer.innerHTML = `
          <div class="max-w-none text-slate-800 space-y-1 leading-relaxed">
            ${formattedHtml}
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
      const container = document.getElementById('quiz-box');
      if (container && this.initialQuizHTML) {
        container.innerHTML = this.initialQuizHTML;
        if (window.lucide) window.lucide.createIcons();
      }
      sound.pop();
      this.renderQuiz();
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
        if (this.appFilter === 'relax') return app.category === 'relax' || app.category === 'music';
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
                <div class="w-10 h-10 rounded-2xl bg-slate-100 text-xl flex items-center justify-center">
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
      localStorage.setItem('gemini_hub_apps_v2', JSON.stringify(this.apps));
    }

    exportApps() {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(this.apps, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", `my_gemini_hub_apps_${new Date().toISOString().slice(0, 10)}.json`);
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
        } catch (err) {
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
      localStorage.setItem('gemini_hub_quests_v2', JSON.stringify(this.quests));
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

/**
 * Google Gemini Hub - Latest Versions & New Features Data Definitions
 * Exclusively focused on Google Gemini (Gemini 4, Gemini 3.8 Flash/Live, Deep Think,
 * Gemini Omni, Nano Banana, Deep Research, Canvas, Tasks in Gemini, Workspace & Privacy).
 */

window.GoogleAIHub = window.GoogleAIHub || {};

(function (ns) {
  // 1. Core Google Gemini Latest Versions & New Feature Tracks (8 Curated Modules)
  const LEARNING_TRACKS = [
    {
      id: 'gemini-4-frontier',
      badge: '🔥 2026 최상위 프론티어',
      badgeColor: 'text-blue-700 bg-blue-50 border-blue-200',
      icon: 'cpu',
      iconBg: 'from-blue-600 via-indigo-600 to-violet-600',
      title: '1. Gemini 4 시리즈 (Carbon · Argon · Hydrogen 4)',
      shortDesc: '구글의 차세대 프론티어 모델군! 고난도 추론·대규모 코딩·사이버 보안·장문 출력까지 압도적인 지능을 제공합니다.',
      level: '최신 모델 핵심 가이드',
      estimatedHours: '15분',
      tags: ['Gemini 4', 'Argon', 'Hydrogen 4', '대규모 출력', '프론티어 추론'],
      easyAnalogy: '💡 비유: "단순히 질문에 답하는 비서를 넘어, 박사급 연구원(Carbon/Argon)과 민첩한 프로젝트 매니저(Hydrogen 4) 팀을 통째로 고용한 것과 같습니다."',
      youtube: {
        title: '구글 Gemini 4 최신 모델 특징과 활용법 완벽 정리',
        embedId: 'f5U_d3kLz_s',
        url: 'https://www.youtube.com/results?search_query=Google+Gemini+4+%EC%8B%A0%EA%B8%B0%EB%8A%A5+%EB%A6%AC%EB%B7%B0'
      },
      hasSpecialPage: false,
      fullContent: {
        intro: 'Gemini 4 시리즈는 기존 2.5 세대를 완전히 뛰어넘는 구글의 최신 프론티어 모델 패밀리입니다. 심층 연구와 고급 소프트웨어 엔지니어링에 특화된 Carbon·Argon부터, 빠르고 효율적인 에이전트 자동화(Tasks)를 구동하는 Hydrogen 4까지 목적에 맞게 세분화되었습니다.',
        keyPoints: [
          '**Gemini 4 Carbon & Argon**: 초고난도 수학, 복잡한 시스템 아키텍처 설계, 사이버 보안 방어 등 전문가급 추론 작업에서 독보적인 정확도를 발휘합니다.',
          '**초대형 컨텍스트 & 확장 출력**: 방대한 코드베이스나 수백 페이지의 문서를 통째로 이해하고, 한 번에 64K~최대 100만 토큰급의 초장문 결과물까지 안정적으로 생성합니다.',
          '**Hydrogen 4 기반 고속 에이전트**: 빠른 속도와 뛰어난 도구 실행력을 결합해, 사용자 지시에 따라 여러 단계의 작업을 백그라운드에서 알아서 완수합니다.',
          '**이전 세대(2.5) 대비 진화**: 단순 답변 생성을 넘어 스스로 계획을 세우고 오류를 수정하는 네이티브 에이전트(Agentic) 역량이 기본 탑재되었습니다.'
        ],
        easyExample: `[Gemini 4 활용 프롬프트 예시]
"첨부한 3개 분기 재무 보고서와 시장 동향 PDF를 교차 분석해서,
1) 매출 성장의 핵심 병목 지점 3가지
2) 다음 분기 실행 로드맵(우선순위·예산·리스크 포함)
을 경영진 보고용 문서 형식으로 완벽하게 작성해줘."`,
        references: [
          { name: 'Google Gemini 공식 앱 바로가기', url: 'https://gemini.google.com/' },
          { name: 'Google DeepMind Gemini 모델 소개', url: 'https://deepmind.google/technologies/gemini/' }
        ]
      }
    },
    {
      id: 'gemini-3-flash-thinking',
      badge: '⚡ 초고속 & 조절형 추론',
      badgeColor: 'text-sky-700 bg-sky-50 border-sky-200',
      icon: 'zap',
      iconBg: 'from-sky-500 to-blue-600',
      title: '2. Gemini 3.8 Flash & 조절형 사고 깊이 (Thinking Level)',
      shortDesc: '눈 깜짝할 새 응답하는 일상 최강 모델! 질문 난이도에 따라 추론 깊이(Thinking Level)를 자유롭게 조절할 수 있습니다.',
      level: '일상 · 실무 필수',
      estimatedHours: '15분',
      tags: ['Gemini 3.8 Flash', 'Thinking Level', '초저지연', '가성비 최강'],
      easyAnalogy: '💡 비유: "간단한 계산은 암산으로 0.1초 만에 답하고, 어려운 문제는 연습장에 차근차근 풀이 과정을 적으며 깊게 생각하는 스마트 기어 변속기입니다."',
      youtube: {
        title: 'Gemini 3 Flash 속도 비교 및 Thinking Level 활용 팁',
        embedId: '4BkwHkKj6i0',
        url: 'https://www.youtube.com/results?search_query=Google+Gemini+Flash+Thinking+Level+%ED%99%9C%EC%9A%A9%EB%B2%95'
      },
      hasSpecialPage: false,
      fullContent: {
        intro: 'Gemini 3.x(3 Flash · 3.5 · 3.8 Flash) 라인업은 빠른 속도와 높은 지능을 동시에 잡은 일상·비즈니스 표준 모델입니다. 고정된 파라미터 대신 작업 난이도에 맞춰 추론 깊이를 직관적으로 조절하는 Thinking Level을 지원합니다.',
        keyPoints: [
          '**압도적인 응답 속도**: 대용량 요약, 실시간 번역, 초안 작성 등에서 기다림 없는 즉각적인 스트리밍 응답을 제공합니다.',
          '**조절 가능한 Thinking Level**: 단순 Q&A는 가볍고 빠르게, 복잡한 기획·분석·코딩은 추론 단계를 높여 정확도와 비용·속도의 최적 균형을 맞춥니다.',
          '**멀티모달 이해력 대폭 향상**: 복잡한 차트, 손글씨 메모, 영수증, 긴 영상 속 특정 장면까지 정확하게 판독하고 구조화된 표로 정리합니다.'
        ],
        easyExample: `[일상 고속 활용 예시]
"이 회의 화이트보드 사진 속 손글씨 내용을 모두 텍스트로 정리하고,
담당자별 할 일(Action Item)과 마감일을 깔끔한 표로 만들어줘."`,
        references: [
          { name: 'Google AI Studio에서 모델 테스트', url: 'https://aistudio.google.com/' },
          { name: 'Gemini API 공식 문서', url: 'https://ai.google.dev/gemini-api/docs' }
        ]
      }
    },
    {
      id: 'gemini-deep-think',
      badge: '🧠 다중 가설 심층 사고',
      badgeColor: 'text-purple-700 bg-purple-50 border-purple-200',
      icon: 'brain',
      iconBg: 'from-purple-600 via-fuchsia-600 to-pink-500',
      title: '3. Deep Think (딥 씽크) 고급 추론 모드',
      shortDesc: '답을 바로 내뱉지 않고 여러 가설을 동시에 탐색·검증해 가장 완벽한 해답을 도출하는 최상위 사고 모드입니다.',
      level: '심화 문제 해결',
      estimatedHours: '20분',
      tags: ['Deep Think', '다중 가설 검증', '수학/과학', '전략 설계'],
      easyAnalogy: '💡 비유: "체스 그랜드마스터가 한 수를 두기 전에 머릿속으로 수십 가지 경우의 수와 상대방의 반격까지 미리 시뮬레이션한 뒤 최선의 한 수를 놓는 방식입니다."',
      youtube: {
        title: 'Gemini Deep Think 모드 원리와 고난도 문제 해결 데모',
        embedId: 'lG7Uxts9SXs',
        url: 'https://www.youtube.com/results?search_query=Google+Gemini+Deep+Think+%EB%AA%A8%EB%93%9C'
      },
      hasSpecialPage: false,
      fullContent: {
        intro: 'Deep Think는 Google AI Ultra 등 상위 티어에 통합된 차세대 반복 추론 모드입니다. 단일 경로로만 생각하던 기존 AI와 달리, 여러 가설을 병렬로 세우고 스스로 반박·검증하는 과정을 거쳐 오류를 획기적으로 줄입니다.',
        keyPoints: [
          '**병렬 가설 탐색(Parallel Reasoning)**: 하나의 정답에 성급히 매몰되지 않고, 여러 접근 방식을 동시에 비교해 논리적 허점을 스스로 걸러냅니다.',
          '**고난도 수학 · 과학 · 알고리즘 특화**: 올림피아드급 수학 증명, 복잡한 버그의 근본 원인 추적, 신약/소재 가설 검토에서 탁월한 성능을 보입니다.',
          '**비즈니스 의사결정 시뮬레이션**: 신규 서비스 런칭 시 예상되는 리스크, 경쟁사 대응 시나리오, 수익성 변수를 다각도로 검토할 때 강력합니다.'
        ],
        easyExample: `[Deep Think 추천 질문]
"우리 구독형 앱의 이탈률이 최근 15% 상승했어.
가격 정책, 온보딩 UX, 경쟁사 프로모션 3가지 가설을 세워 각각 검증할 데이터 지표와
가장 비용 효율적인 개선 실험안(A/B 테스트)을 설계해줘."`,
        references: [
          { name: 'Google AI 요금제 및 Ultra 안내', url: 'https://one.google.com/about/google-ai-plans/' },
          { name: 'Google 공식 블로그 Gemini 소식', url: 'https://blog.google/products/gemini/' }
        ]
      }
    },
    {
      id: 'gemini-live-multimodal',
      badge: '🎙️ 실시간 음성 & 카메라 공유',
      badgeColor: 'text-teal-700 bg-teal-50 border-teal-200',
      icon: 'radio',
      iconBg: 'from-teal-500 via-cyan-600 to-blue-600',
      title: '4. Gemini Live & Extended Thinking (실시간 대화)',
      shortDesc: '전화 통화하듯 자연스럽게 말하고, 카메라와 스마트폰 화면을 실시간으로 보여주며 즉석에서 도움을 받는 음성·시각 비서입니다.',
      level: '누구나 쉽게 체험 (초보 추천)',
      estimatedHours: '15분',
      tags: ['Gemini Live', '카메라 공유', '화면 공유', 'Extended Thinking'],
      easyAnalogy: '💡 비유: "스마트폰 영상통화를 켜고 내 눈앞의 고장 난 가전제품이나 외국어 메뉴판을 비추면, 옆에 있는 척척박사 친구가 실시간으로 짚어주며 알려주는 기능입니다."',
      youtube: {
        title: 'Gemini Live 카메라 공유 & 화면 공유 실전 사용법',
        embedId: 'sal78ACtGTc',
        url: 'https://www.youtube.com/results?search_query=Gemini+Live+%EC%B9%B4%EB%A9%94%EB%9D%BC+%ED%99%94%EB%A9%B4+%EA%B3%B5%EC%9C%A0+%EC%82%AC%EC%9A%A9%EB%B2%95'
      },
      hasSpecialPage: true,
      specialPageUrl: 'gemini.html',
      fullContent: {
        intro: 'Gemini Live는 텍스트 입력 없이 사람과 수다 떨듯 실시간으로 대화하는 기능입니다. 최신 Gemini 3.8 Live 업데이트를 통해 말 끊기, 감정 억양 인식, 실시간 카메라/화면 공유는 물론 대화 중 백그라운드 도구 호출과 확장 사고(Live Extended Thinking)까지 지원합니다.',
        keyPoints: [
          '**자연스러운 끼어들기 & 주제 전환**: AI가 설명하는 도중 "잠깐, 그 부분만 다시 쉽게 말해줘"라고 바로 말을 끊고 질문해도 흐름을 잃지 않습니다.',
          '**실시간 카메라 & 화면 공유**: 스마트폰 카메라로 식재료, 식물, 기계 조작 패널을 비추거나 앱 화면을 공유하며 "여기서 뭘 눌러야 해?"라고 바로 물어볼 수 있습니다.',
          '**Live Extended Thinking & 백그라운드 도구**: 음성 대화 도중 복잡한 계산이나 일정 조회가 필요할 때 대화를 끊지 않고 백그라운드에서 정확하게 확인해 답해줍니다.',
          '**Android Auto & 모바일 완벽 통합**: 운전 중에도 손을 쓰지 않고 일정 확인, 메시지 요약, 맛집 탐색을 매끄럽게 이어갈 수 있습니다.'
        ],
        easyExample: `[Gemini Live 실전 활용법]
1. 제미나이 앱 우측 하단의 파형(Live) 아이콘을 누릅니다.
2. 카메라 버튼을 켜고 냉장고 속 재료를 비추며 말해봅니다:
   "지금 보이는 재료들로 15분 안에 만들 수 있는 저녁 메뉴 하나 골라주고, 요리 순서대로 옆에서 코칭해줘!"`,
        references: [
          { name: '✨ 왕초보 제미나이 실습 교실 바로가기', url: 'gemini.html' },
          { name: 'Gemini Live 공식 소개', url: 'https://gemini.google/overview/gemini-live/' }
        ]
      }
    },
    {
      id: 'gemini-omni-nano-banana',
      badge: '🎬 차세대 영상 · 이미지 편집',
      badgeColor: 'text-rose-700 bg-rose-50 border-rose-200',
      icon: 'wand-2',
      iconBg: 'from-rose-500 via-pink-500 to-amber-500',
      title: '5. Gemini Omni & Nano Banana (영상 생성 · 직관 편집)',
      shortDesc: '말 한마디로 영화 같은 영상을 만들고(Omni), 이미지 위에 직접 동그라미를 그려 원하는 부분만 정교하게 고칩니다(Nano Banana).',
      level: '크리에이티브 신기능',
      estimatedHours: '20분',
      tags: ['Gemini Omni', 'Nano Banana', '시네마틱 비디오', '이미지 스케치 편집'],
      easyAnalogy: '💡 비유: "사진에서 마음에 안 드는 배경에 손가락으로 동그라미만 쓱 그리고 \'여기 봄날 벚꽃길로 바꿔줘\'라고 말하면 3초 만에 마법처럼 고쳐주는 디지털 화가입니다."',
      youtube: {
        title: 'Gemini Nano Banana 이미지 편집 & Gemini Omni 영상 생성 가이드',
        embedId: 'bAoyEUkS050',
        url: 'https://www.youtube.com/results?search_query=Google+Gemini+Nano+Banana+Omni+%EC%82%AC%EC%9A%A9%EB%B2%95'
      },
      hasSpecialPage: false,
      fullContent: {
        intro: '최신 Gemini 앱은 텍스트를 넘어 고품질 멀티미디어 제작 스튜디오로 진화했습니다. Gemini Omni의 시네마틱 영상·오디오 생성과 Nano Banana의 직관적인 이미지 주석 편집 기능을 통해 누구나 전문가 수준의 콘텐츠를 만들 수 있습니다.',
        keyPoints: [
          '**Nano Banana 직관적 이미지 편집**: 복잡한 영어 프롬프트 없이 이미지 위에 직접 동그라미를 치거나 화살표를 그려 "이 부분의 컵을 도자기 머그컵으로 바꿔줘"처럼 정밀 수정합니다.',
          '**Gemini Omni 비디오 & 인터랙티브 생성**: 텍스트·사진·영상 레퍼런스를 조합해 자연스러운 움직임과 사운드가 어우러진 시네마틱 영상과 시각 레이아웃을 제작합니다.',
          '**일관된 캐릭터 & 스타일 유지**: 여러 장의 카드뉴스나 동화 삽화를 만들 때 주인공의 얼굴과 화풍을 일관되게 유지하며 시리즈 이미지를 생성할 수 있습니다.'
        ],
        easyExample: `[Nano Banana & Omni 프롬프트 예시]
- 이미지 편집: (사진 속 하늘 영역에 동그라미를 그린 뒤) "흐린 구름을 따뜻한 노을빛 하늘로 바꾸고, 전체적인 색감을 필름 카메라 느낌으로 보정해줘."
- 영상 생성: "비 오는 서울의 아늑한 카페 창가, 따뜻한 라떼에서 김이 피어오르고 창밖으로 네온 불빛이 잔잔하게 번지는 8초 시네마틱 영상 만들어줘."`,
        references: [
          { name: 'Google Gemini 이미지/영상 생성 안내', url: 'https://gemini.google/overview/image-generation/' },
          { name: 'Google DeepMind Veo & 미디어 모델', url: 'https://deepmind.google/technologies/veo/' }
        ]
      }
    },
    {
      id: 'gemini-deep-research-canvas',
      badge: '📑 자율 리서치 & 실시간 편집',
      badgeColor: 'text-emerald-700 bg-emerald-50 border-emerald-200',
      icon: 'file-search',
      iconBg: 'from-emerald-500 to-teal-600',
      title: '6. Deep Research & Canvas (심층 보고서 · 공동 작업실)',
      shortDesc: '수백 개의 웹 페이지와 내 Drive 자료를 스스로 조사해 보고서를 쓰고, Canvas에서 문서·퀴즈·웹 앱으로 즉시 완성합니다.',
      level: '학습 · 업무 생산성 1위',
      estimatedHours: '20분',
      tags: ['Deep Research', 'Canvas', '시각 보고서', '오디오 요약', '실시간 코딩'],
      easyAnalogy: '💡 비유: "도서관 수백 권의 자료를 밤새 조사해 깔끔한 논문으로 써주는 리서치 조교(Deep Research)와, 그 글을 옆에서 함께 다듬어 발표 자료로 만드는 칠판(Canvas)입니다."',
      youtube: {
        title: 'Gemini Deep Research와 Canvas 200% 활용법 (보고서·웹앱 만들기)',
        embedId: 'uXWyk4P2g44',
        url: 'https://www.youtube.com/results?search_query=Gemini+Deep+Research+Canvas+%EC%82%AC%EC%9A%A9%EB%B2%95'
      },
      hasSpecialPage: false,
      fullContent: {
        intro: 'Deep Research와 Canvas의 결합은 Gemini 생산성의 정점입니다. 조사부터 시각화, 인터랙티브 결과물 제작까지 한 번의 흐름으로 끊김 없이 이어집니다.',
        keyPoints: [
          '**Deep Research 자율 웹·문서 탐구**: 주제를 주면 먼저 조사 계획을 제안하고, 승인 시 수백 개의 웹 소스와 내 Google Drive·Gmail·NotebookLM 노트까지 교차 분석해 출처가 명확한 심층 보고서를 작성합니다.',
          '**시각 자료 & 오디오 오버뷰 변환**: 완성된 긴 리포트를 인포그래픽·애니메이션 시각 요소와 함께 보거나, 두 명의 호스트가 들려주는 팟캐스트(Audio Overview)로 변환해 귀로 들을 수 있습니다.',
          '**Canvas 실시간 공동 작업실**: 문서의 특정 문단만 드래그해 "더 간결하게", "톤을 부드럽게" 다듬거나, HTML/React 코드를 실시간 미리보기로 확인하며 인터랙티브 퀴즈·대시보드 웹앱을 즉시 제작합니다.'
        ],
        easyExample: `[Deep Research → Canvas 연계 워크플로우]
1. Deep Research 켜기: "2026년 국내 전기차 보조금 정책 변화와 주요 모델별 실구매가를 비교 분석해줘."
2. 리포트 완성 후 [Canvas에서 열기] 클릭!
3. Canvas 지시: "이 보고서 내용을 바탕으로 사용자가 차종을 선택하면 예상 보조금을 계산해주는 인터랙티브 웹 계산기로 만들어줘."`,
        references: [
          { name: 'Gemini Deep Research 공식 가이드', url: 'https://gemini.google/overview/deep-research/' },
          { name: 'Gemini Canvas 기능 소개', url: 'https://gemini.google/overview/canvas/' }
        ]
      }
    },
    {
      id: 'gemini-tasks-daily-brief',
      badge: '🚀 한국 무료 확대 · 능동형 에이전트',
      badgeColor: 'text-amber-700 bg-amber-50 border-amber-200',
      icon: 'list-checks',
      iconBg: 'from-amber-500 to-orange-600',
      title: '7. Tasks in Gemini · Daily Brief · Gemini Spark',
      shortDesc: '지시만 해두면 백그라운드에서 알아서 다단계 작업을 처리하고(Tasks), 매일 아침 맞춤 브리핑(Daily Brief)까지 챙겨줍니다.',
      level: '2026 최신 자동화 기능',
      estimatedHours: '20분',
      tags: ['Tasks in Gemini', 'Daily Brief', 'Gemini Spark', '백그라운드 자동화'],
      easyAnalogy: '💡 비유: "매번 내가 물어봐야 대답하던 챗봇에서, 이제는 \'매일 아침 날씨·일정 요약해줘\', \'이 물건 할인하면 알려줘\'라고 부탁하면 알아서 챙겨주는 24시간 집사가 되었습니다."',
      youtube: {
        title: 'Tasks in Gemini 자동화 작업 & Daily Brief 활용 가이드',
        embedId: '9k1GvH3f7_U',
        url: 'https://www.youtube.com/results?search_query=Tasks+in+Gemini+Daily+Brief+%EC%82%AC%EC%9A%A9%EB%B2%95'
      },
      hasSpecialPage: false,
      fullContent: {
        intro: '2026년 Gemini의 가장 큰 변화는 "기다리는 AI"에서 "스스로 움직이는 능동형 에이전트"로의 진화입니다. Hydrogen 4 기반의 Tasks in Gemini가 한국을 포함한 주요 국가에 무료 확대되면서 누구나 다단계 자동화를 누릴 수 있습니다.',
        keyPoints: [
          '**Tasks in Gemini (백그라운드 프로젝트 자동화)**: "매주 월요일 아침 최신 AI 뉴스 5건을 요약해 알려줘", "원하는 숙소 가격이 내려가면 알림 보내줘" 같은 예약·반복·모니터링 작업을 백그라운드에서 스스로 수행합니다.',
          '**Daily Brief (맞춤형 모닝 브리핑)**: 내 이메일, 캘린더 일정, 관심 뉴스를 종합해 매일 아침 하루를 시작할 때 꼭 필요한 핵심 정보만 한눈에 정리해 줍니다.',
          '**Gemini Spark & 안전 승인 체계**: 24시간 개인 디지털 루틴을 돕되, 결제나 중요 발송처럼 민감한 단계에서는 반드시 사용자의 1-탭 최종 승인을 거치는 안전한 구조로 동작합니다.'
        ],
        easyExample: `[Tasks in Gemini 예약 자동화 예시]
"매주 금요일 오후 5시에 이번 주 내 Gmail에 도착한 주요 업무 메일과
다음 주 Google 캘린더 일정을 정리해서 '주간 회고 및 다음 주 준비 리스트'로 알려줘."`,
        references: [
          { name: 'Google Gemini 공식 앱에서 시작하기', url: 'https://gemini.google.com/' },
          { name: 'Google 공식 Gemini 업데이트 블로그', url: 'https://blog.google/products/gemini/' }
        ]
      }
    },
    {
      id: 'gemini-workspace-privacy',
      badge: '🛡️ 업무 통합 & 안심 프라이버시',
      badgeColor: 'text-indigo-700 bg-indigo-50 border-indigo-200',
      icon: 'shield-check',
      iconBg: 'from-indigo-500 via-blue-600 to-cyan-600',
      title: '8. Workspace 직접 편집 & 강화된 프라이버시 제어',
      shortDesc: 'Gemini 앱에서 바로 문서·시트·슬라이드를 편집하고, 대화 기록은 유지하면서 AI 모델 학습은 거부할 수 있는 안심 설정법입니다.',
      level: '필수 보안 & 실무 팁',
      estimatedHours: '15분',
      tags: ['Workspace 통합', 'Drive 질문', '학습 거부(Opt-out)', 'Gems 맞춤 비서'],
      easyAnalogy: '💡 비유: "내 서랍 속 파일(Gmail·Drive)을 척척 정리해 주면서도, 내가 적은 비밀 메모는 절대 밖으로 새어나가지 않게 잠금장치까지 확실히 걸어주는 금고형 비서입니다."',
      youtube: {
        title: '구글 워크스페이스 제미나이 연동 & 개인정보 학습 차단 설정법',
        embedId: 'f5U_d3kLz_s',
        url: 'https://www.youtube.com/results?search_query=%EA%B5%AC%EA%B8%80+%EC%A0%9C%EB%AF%B8%EB%82%98%EC%9D%B4+%EA%B0%9C%EC%9D%B8%EC%A0%95%EB%B3%B4+%ED%95%99%EC%8A%B5+%EC%B0%A8%EB%8B%A8+%EC%9B%8C%ED%81%AC%EC%8A%A4%ED%8E%98%EC%9D%B4%EC%8A%A4'
      },
      hasSpecialPage: false,
      fullContent: {
        intro: '구글 생태계 사용자라면 Gemini의 진가는 Workspace 연동과 나만의 맞춤형 비서(Gems)에서 드러납니다. 또한 최신 개인정보 업데이트를 통해 편리함과 보안을 모두 챙길 수 있게 되었습니다.',
        keyPoints: [
          '**앱 내 문서·시트·슬라이드 직접 생성 및 편집**: 이제 별도 창을 오가지 않고 Gemini 앱 안에서 바로 Google Docs, Sheets, Slides 초안을 만들고 실시간 미리보기와 수정을 할 수 있습니다.',
          '**Ask Gemini in Drive & Gems**: 내 드라이브 폴더 전체를 대상으로 교차 검색하거나, 자주 쓰는 역할(영어 첨삭, 코딩 리뷰, 식단 코치 등)을 나만의 Gem으로 저장해 언제든 불러옵니다.',
          '**대화 기록 유지 + AI 모델 학습 제외(Opt-out)**: 과거에는 학습을 끄면 대화 기록도 사라졌지만, 최신 프라이버시 제어 업데이트로 **내 채팅 기록은 편리하게 보관하면서 모델 학습 데이터 사용만 명확히 거부**할 수 있습니다.'
        ],
        easyExample: `[Workspace 연동 & 안심 설정 체크리스트]
1. 확장 프로그램(Apps)에서 Google Workspace 연결 켜기
2. 프롬프트 입력: "@Google Drive 내 '2026 프로젝트' 폴더 문서들을 요약해서 Google Slides 5장짜리 발표 초안 만들어줘."
3. Gemini 설정 → 활동 및 개인정보 메뉴에서 [모델 학습 제외(Opt-out)] 옵션 확인하기`,
        references: [
          { name: 'Gemini 개인정보 보호 허브', url: 'https://support.google.com/gemini/answer/13594961' },
          { name: 'Google Workspace × Gemini 안내', url: 'https://workspace.google.com/solutions/ai/' }
        ]
      }
    }
  ];

  // 2. Gemini Latest Feature Prompt Templates (4 Hands-on Scenarios)
  const PROMPT_TEMPLATES = [
    {
      id: 'deep-research-report',
      name: '📑 Deep Research 심층 리포트',
      icon: 'file-search',
      system: '당신은 Google Gemini Deep Research 에이전트입니다. 사용자의 질문에 대해 먼저 체계적인 리서치 계획을 수립하고, 신뢰할 수 있는 핵심 인사이트를 구조화된 비교표와 실행 제안이 담긴 보고서 형식으로 작성하세요.',
      user: '2026년 최신 Google Gemini 4와 Gemini 3.8 Flash의 차이점을 비교하고, 개인 사용자와 개발자가 각각 어떤 모델과 신기능(Deep Research, Canvas, Tasks)을 조합하면 가장 효율적인지 심층 보고서로 정리해줘.',
      temp: 0.3
    },
    {
      id: 'canvas-interactive',
      name: '🎨 Canvas 문서 & 학습 퀴즈 제작',
      icon: 'layout-template',
      system: '당신은 Google Gemini Canvas 공동 작업 어시스턴트입니다. 사용자가 바로 수정하고 활용할 수 있도록 깔끔한 구조의 문서 초안과 인터랙티브 확인 문제를 함께 제안하세요.',
      user: 'Gemini Live 카메라 공유 기능과 Nano Banana 이미지 편집 기능을 처음 써보는 부모님께 보내드릴 1장짜리 초간단 사용 설명서와 OX 퀴즈 3문제를 Canvas 문서 형식으로 만들어줘.',
      temp: 0.5
    },
    {
      id: 'tasks-automation',
      name: '🚀 Tasks in Gemini 자동화 플랜',
      icon: 'list-checks',
      system: '당신은 Hydrogen 4 기반의 Tasks in Gemini 능동형 비서입니다. 사용자의 목표를 백그라운드에서 실행할 수 있는 단계별 자동화 워크플로우(트리거, 수집, 요약, 사용자 승인 단계)로 명확히 설계하세요.',
      user: '매주 일요일 저녁 8시에 이번 주 주요 IT/AI 신기능 소식 3가지를 요약하고, 내 Google 캘린더의 다음 주 일정을 확인해 준비물 체크리스트를 만들어주는 자동화 작업(Tasks)을 설계해줘.',
      temp: 0.4
    },
    {
      id: 'deep-think-verify',
      name: '🧠 Deep Think 다중 가설 분석',
      icon: 'brain',
      system: '당신은 Gemini Deep Think 심층 추론 모드입니다. 성급히 결론 내리지 말고 3가지 서로 다른 가설을 병렬로 검토한 뒤, 각 가설의 장단점과 리스크를 검증해 가장 합리적인 최종 전략을 도출하세요.',
      user: '직장인이 하루 30분 투자해서 Gemini 신기능(Deep Research, Gems, Workspace 연동)으로 주간 보고서 작성 시간을 절반으로 줄이려 합니다. 가장 실패 확률이 낮고 효과가 빠른 도입 전략을 다중 가설로 검증해줘.',
      temp: 0.6
    }
  ];

  // 3. Daily Gemini Latest Features Knowledge Quiz (5 Questions)
  const AI_QUIZ_DATA = [
    {
      id: 1,
      question: '수백 개의 웹 페이지와 내 Google Drive·Gmail 자료를 자율 탐색해 출처가 포함된 심층 보고서를 작성하고, 이를 Canvas로 옮겨 인터랙티브 문서나 앱으로 발전시키는 Gemini 신기능 조합은?',
      options: [
        'Deep Research + Canvas',
        '구글 지도 + 스트리트뷰',
        '크롬 북마크 + 계산기',
        '메모장 + 그림판'
      ],
      answer: 0,
      explanation: 'Deep Research가 방대한 웹과 Workspace 자료를 스스로 조사해 보고서를 완성하면, 이를 Canvas에서 실시간으로 편집하거나 인터랙티브 퀴즈·웹앱으로 변환할 수 있습니다!'
    },
    {
      id: 2,
      question: '복잡한 영어 프롬프트 없이 사진 위에 직접 동그라미를 그리거나 스케치로 영역을 표시해 원하는 부분만 직관적으로 수정하는 Gemini 이미지 편집 기능은 무엇일까요?',
      options: [
        '포토샵 필터',
        'Nano Banana (나노 바나나)',
        '엑셀 매크로',
        '화면 보호기'
      ],
      answer: 1,
      explanation: 'Nano Banana는 이미지 위에 직접 동그라미를 치거나 표시를 남겨 Gemini에게 해당 영역의 수정을 직관적으로 지시할 수 있는 최신 편집 기능입니다.'
    },
    {
      id: 3,
      question: '2026년 한국을 포함한 주요 국가에 무료로 확대되었으며, Hydrogen 4 모델을 기반으로 가격 추적·주간 뉴스 요약 등 다단계 프로젝트를 백그라운드에서 자동 처리해 주는 기능은?',
      options: [
        'Tasks in Gemini (제미나이 작업 자동화)',
        '비행기 탑승 모드',
        '블루투스 페어링',
        '화면 밝기 자동 조절'
      ],
      answer: 0,
      explanation: 'Tasks in Gemini는 사용자가 한 번 지시해 두면 백그라운드에서 여러 단계의 작업을 알아서 수행하고, 중요한 결제나 실행 전에는 사용자 확인을 거치는 능동형 자동화 기능입니다.'
    },
    {
      id: 4,
      question: 'Gemini Live의 최신 기능(Gemini 3.8 Live & Extended Thinking)에 대한 설명으로 가장 알맞은 것은?',
      options: [
        '오직 영어로 천천히 한 문장씩만 말해야 인식된다.',
        '대화 도중 자연스럽게 말을 끊고 질문할 수 있으며, 실시간 카메라/화면 공유와 백그라운드 도구 실행까지 지원한다.',
        '카메라나 화면은 절대 공유할 수 없다.',
        '한 번 질문하면 반드시 10분 이상 기다려야 답이 나온다.'
      ],
      answer: 1,
      explanation: 'Gemini Live는 지연 없는 실시간 음성 대화, 자연스러운 끼어들기, 카메라·화면 실시간 공유, 그리고 대화를 끊지 않고 깊게 추론하는 Extended Thinking까지 지원합니다.'
    },
    {
      id: 5,
      question: '최신 Google Gemini 개인정보 보호 업데이트에서 사용자에게 제공되는 핵심 프라이버시 제어 기능은?',
      options: [
        '대화 기록을 남기면 무조건 모델 학습에 강제 사용된다.',
        '내 Gemini 대화 기록(히스토리)은 편리하게 유지하면서도, 생성형 AI 모델 학습 데이터 사용은 명시적으로 거부(Opt-out)할 수 있다.',
        '로그인 없이도 모든 개인 구글 드라이브 파일이 공개된다.',
        '비밀번호를 매번 채팅창에 입력해야 작동한다.'
      ],
      answer: 1,
      explanation: '구글의 강화된 프라이버시 제어 덕분에 이제 이전 대화 기록을 편하게 다시 보면서도 내 대화가 AI 모델 학습에 쓰이지 않도록 명확하게 차단(Opt-out)할 수 있습니다.'
    }
  ];

  // 4. Default Curated Gemini Workspace & Break Apps
  const DEFAULT_APPS = [
    {
      id: 'app-gemini-official',
      name: 'Google Gemini 공식 웹앱',
      category: 'study',
      icon: 'sparkles',
      emoji: '✨',
      url: 'https://gemini.google.com/',
      openMode: 'newtab',
      desc: 'Gemini 4, 3.8 Flash, Deep Research, Canvas, Tasks를 바로 체험하는 공식 홈페이지',
      builtin: true,
      pinned: true
    },
    {
      id: 'app-gemini-special',
      name: '제미나이 왕초보 실습 교실',
      category: 'study',
      icon: 'graduation-cap',
      emoji: '🎓',
      url: 'gemini.html',
      openMode: 'modal',
      desc: '10대 청소년부터 70대 어르신까지 큰 글씨로 차근차근 배우는 눈높이 실습실',
      builtin: true,
      pinned: true
    },
    {
      id: 'app-ai-studio',
      name: 'Google AI Studio (Gemini API)',
      category: 'study',
      icon: 'terminal',
      emoji: '🧪',
      url: 'https://aistudio.google.com/',
      openMode: 'newtab',
      desc: 'Gemini 최신 모델 Thinking Level 테스트, 시스템 프롬프트 실험 및 API 키 발급',
      builtin: true,
      pinned: true
    },
    {
      id: 'app-gemini-blog',
      name: 'Google Gemini 공식 소식 블로그',
      category: 'study',
      icon: 'newspaper',
      emoji: '🗞️',
      url: 'https://blog.google/products/gemini/',
      openMode: 'newtab',
      desc: '구글이 발표하는 Gemini 최신 모델 출시 및 신기능 공식 업데이트 뉴스룸',
      builtin: true,
      pinned: true
    },
    {
      id: 'app-workspace-gemini',
      name: 'Workspace × Gemini 가이드',
      category: 'tool',
      icon: 'briefcase',
      emoji: '💼',
      url: 'https://workspace.google.com/solutions/ai/',
      openMode: 'newtab',
      desc: 'Gmail, Docs, Sheets, Slides, Drive에서 Gemini를 업무에 결합하는 공식 안내',
      builtin: true,
      pinned: false
    },
    {
      id: 'app-lofi-beats',
      name: '집중력을 높이는 카페 로파이 음악',
      category: 'music',
      icon: 'headphones',
      emoji: '☕',
      url: 'https://www.youtube.com/embed/jfKfPfyJRdk?autoplay=1',
      openMode: 'modal',
      desc: 'Deep Research나 Canvas 작업을 할 때 틀어두기 좋은 차분한 배경 음악',
      builtin: true,
      pinned: false
    },
    {
      id: 'app-quick-draw',
      name: '구글 퀵드로우 (AI 그림 맞추기)',
      category: 'game',
      icon: 'palette',
      emoji: '🎨',
      url: 'https://quickdraw.withgoogle.com/',
      openMode: 'newtab',
      desc: '잠시 머리 식힐 때! 내가 그린 그림을 구글 AI가 20초 안에 맞히는 유쾌한 게임',
      builtin: true,
      pinned: false
    },
    {
      id: 'app-google-earth',
      name: 'Google 어스 (3D 랜선 여행)',
      category: 'relax',
      icon: 'globe',
      emoji: '🌍',
      url: 'https://earth.google.com/web/',
      openMode: 'newtab',
      desc: '학습 중 눈이 피로할 때 전 세계 명소를 3D로 둘러보는 힐링 리프레시 여행',
      builtin: true,
      pinned: false
    }
  ];

  // 5. Preset Gemini Companion Recommendations
  const APP_PRESETS = [
    {
      name: 'Gemini Deep Research 안내',
      category: 'study',
      emoji: '📑',
      url: 'https://gemini.google/overview/deep-research/',
      openMode: 'newtab',
      desc: '자율 심층 리서치 보고서 생성 기능 공식 페이지'
    },
    {
      name: 'Gemini Live 공식 소개',
      category: 'study',
      emoji: '🎙️',
      url: 'https://gemini.google/overview/gemini-live/',
      openMode: 'newtab',
      desc: '실시간 음성·카메라·화면 공유 대화 활용 팁'
    },
    {
      name: 'Gemini API 개발자 문서',
      category: 'tool',
      emoji: '📘',
      url: 'https://ai.google.dev/gemini-api/docs',
      openMode: 'newtab',
      desc: 'Gemini 4 / 3.8 Flash 연동 및 Thinking Level 개발 레퍼런스'
    },
    {
      name: 'Gemini 개인정보 보호 센터',
      category: 'tool',
      emoji: '🛡️',
      url: 'https://support.google.com/gemini/answer/13594961',
      openMode: 'newtab',
      desc: '대화 기록 관리 및 AI 학습 제외(Opt-out) 공식 도움말'
    },
    {
      name: '2048 두뇌 스트레칭 퍼즐',
      category: 'game',
      emoji: '🔢',
      url: 'https://play2048.co/',
      openMode: 'newtab',
      desc: '잠깐 쉬어가는 클래식 숫자 합치기 퍼즐 게임'
    },
    {
      name: '맑은 숲속 새소리 & 바람소리 ASMR',
      category: 'relax',
      emoji: '🌲',
      url: 'https://www.youtube.com/embed/eKFTSSKCzWA?autoplay=1',
      openMode: 'modal',
      desc: '공부 중 눈과 귀의 피로를 풀어주는 싱그러운 자연의 소리'
    }
  ];

  // 6. Gemini Mastery Quests
  const DEFAULT_QUESTS = [
    { id: 'q1', text: 'Gemini 4 · 3.8 Flash · Deep Think 최신 모델 라인업 차이점 이해하기', completed: false },
    { id: 'q2', text: 'Deep Research로 관심 주제 심층 보고서 생성하고 Canvas에서 다듬어보기', completed: false },
    { id: 'q3', text: 'Gemini Live 켜고 실시간 음성 대화 또는 카메라 비춰 질문해보기', completed: false },
    { id: 'q4', text: 'Nano Banana로 사진의 원하는 부분에 동그라미 그려 수정 테스트해보기', completed: false },
    { id: 'q5', text: 'Tasks in Gemini로 매주 알림 받을 나만의 자동화 작업 1개 만들어보기', completed: false },
    { id: 'q6', text: 'Gemini 신기능 데일리 퀴즈 5문제 풀고 100점 만점 달성하기', completed: false }
  ];

  ns.Data = {
    LEARNING_TRACKS,
    PROMPT_TEMPLATES,
    AI_QUIZ_DATA,
    DEFAULT_APPS,
    APP_PRESETS,
    DEFAULT_QUESTS
  };

})(window.GoogleAIHub);

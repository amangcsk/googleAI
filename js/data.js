/**
 * Google AI Learning Hub & Break Apps - Data Definitions
 * Core Curriculums: Gemini, AI Studio, Flow, AGY, Gemma, OPAL, Firebase, NotebookLM
 * Specially designed for beginners (teens to 70s seniors) with easy analogies and YouTube tutorial links.
 */

window.GoogleAIHub = window.GoogleAIHub || {};

(function(ns) {
  // 1. Core Google AI Learning Tracks for Beginners
  const LEARNING_TRACKS = [
    {
      id: 'gemini-ecosystem',
      badge: '★ 가장 먼저 배울 기초 필수 AI',
      badgeColor: 'text-blue-700 bg-blue-50 border-blue-200',
      icon: 'sparkles',
      iconBg: 'from-blue-500 to-indigo-600',
      title: '1. Gemini (제미나이) 첫걸음 & 실생활 활용',
      shortDesc: '내 손안의 척척박사! 말로 질문하고 사진을 보여주면 무엇이든 친절하게 알려주는 구글의 인공지능',
      level: '완전 초보자 환영 (청소년/어르신 추천)',
      estimatedHours: '15분',
      tags: ['사진 질문', '음성 대화', '말동무', '숙제 도우미', '편지 쓰기'],
      easyAnalogy: '💡 비유: "세상의 모든 도서관 책을 다 읽었지만, 늘 겸손하고 친절하게 대답해 주는 내 손안의 똑똑한 손주 같은 비서입니다."',
      youtube: {
        title: '구글 제미나이(Gemini) 기초 사용법 완벽 정리 (어르신도 따라하는 스마트폰 활용법)',
        embedId: 'f5U_d3kLz_s', // Representative educational embed
        url: 'https://www.youtube.com/results?search_query=%EA%B5%AC%EA%B8%80+%EC%A0%9C%EB%8F%84%EB%82%98%EC%9D%B4+%EC%82%AC%EC%9A%A9%EB%B2%95+%EA%B8%B0%EC%B4%88'
      },
      hasSpecialPage: true,
      specialPageUrl: 'gemini.html',
      fullContent: {
        intro: '제미나이(Gemini)는 구글이 만든 가장 똑똑한 인공지능입니다. 스마트폰이나 컴퓨터로 접속해서 마치 사람과 이야기하듯 글자나 목소리로 물어보면 무엇이든 다정하게 알려줍니다.',
        keyPoints: [
          '**사진을 보여주면 바로 설명해 줍니다**: 길가에 핀 예쁜 꽃이나 모르는 약봉지, 가전제품 설명서를 스마트폰으로 찰칵 찍어 보여주면 "이 꽃은 패랭이꽃입니다", "이 약은 식후 30분에 드세요"라고 친절히 설명합니다.',
          '**손주/자녀에게 보낼 감동적인 편지**: "생일 맞은 대학생 손자에게 보낼 따뜻하고 멋진 축하 문자 써줘"라고 말하면 정성 어린 문장을 대신 예쁘게 다듬어 줍니다.',
          '**학생들의 1:1 과외 선생님**: 어려운 수학 문제나 역사 사건, 영어 문장을 알기 쉽게 퀴즈처럼 재미있게 풀어줍니다.',
          '**방대한 분량도 1초 만에 척척**: 책 한 권 분량의 두꺼운 문서나 긴 뉴스도 핵심만 세 줄로 쏙쏙 요약해 줍니다.'
        ],
        easyExample: `[실제 이렇게 말해보세요!]
"오늘 냉장고에 계란, 두부, 양파가 있는데 이걸로 만들 수 있는 부드럽고 건강한 저녁 반찬 2가지 알려줘."
"고려시대와 조선시대의 가장 큰 차이점을 중학생 눈높이에서 3가지만 비교해줘."`,
        references: [
          { name: '👉 [제미나이 전용 상세 학습관 바로가기]', url: 'gemini.html' },
          { name: '구글 제미나이 공식 홈페이지', url: 'https://gemini.google.com/' }
        ]
      }
    },
    {
      id: 'notebooklm-research',
      badge: '★ 신기한 마법의 오디오 노트',
      badgeColor: 'text-teal-700 bg-teal-50 border-teal-200',
      icon: 'headphones',
      iconBg: 'from-teal-500 via-cyan-600 to-blue-600',
      title: '2. NotebookLM (노트북LM) & AI 팟캐스트',
      shortDesc: '책이나 서류, 뉴스를 올리면 두 명의 라디오 DJ가 재미있게 대화하며 귀로 들려주는 AI 공책',
      level: '초보자 추천 (듣기만 해도 배움)',
      estimatedHours: '20분',
      tags: ['AI 팟캐스트', '오디오 요약', '안심 출처', '공부 노트'],
      easyAnalogy: '💡 비유: "어려운 책이나 긴 설명서를 건네주면, 라디오 DJ 두 명이 구수한 입담으로 수다 떨며 귀에 쏙쏙 박히게 들려주는 마법의 라디오입니다."',
      youtube: {
        title: '구글 NotebookLM 사용법! 문서 올리면 팟캐스트로 만들어주는 신기한 AI',
        embedId: 'dQw4w9WgXcQ',
        url: 'https://www.youtube.com/results?search_query=NotebookLM+%EC%82%AC%EC%9A%A9%EB%B2%95+%EC%98%A4%EB%94%94%EC%98%A4'
      },
      hasSpecialPage: false,
      fullContent: {
        intro: 'NotebookLM은 구글이 만든 똑똑한 연구/공부 공책입니다. 내가 올린 문서나 책 내용만 꼼꼼히 공부해서 대답하므로, 거짓말(환각)을 하지 않고 100% 믿을 수 있는 것이 가장 큰 특징입니다.',
        keyPoints: [
          '**귀로 듣는 오디오 팟캐스트 (Audio Overview)**: 읽기 힘든 복잡한 글도 [오디오 생성] 버튼만 누르면 남녀 두 명의 진행자가 실제 라디오 방송처럼 알기 쉽게 대화로 풀어서 들려줍니다.',
          '**절대 거짓말을 하지 않아요**: 내가 올려준 문서 속에서만 정답을 찾고, "이 내용은 3페이지 두 번째 줄에 나와요"라며 정확한 출처를 짚어줍니다.',
          '**시험공부 & 상식 퀴즈 자동 생성**: 긴 내용을 바탕으로 "오늘 공부할 핵심 요약집"과 "공부 퀴즈 문제"를 스스로 만들어 줍니다.'
        ],
        easyExample: `[실제 활용법]
1. 건강 검진 결과표나 구청 복지 소식지 PDF를 노트북LM에 올립니다.
2. 'Audio Overview' 버튼을 누르면 두 명의 AI 아나운서가 "이번 건강검진에서 주의할 점"을 팟캐스트 라디오처럼 들려줍니다!`,
        references: [
          { name: 'Google NotebookLM 공식 바로가기', url: 'https://notebooklm.google.com/' }
        ]
      }
    },
    {
      id: 'ai-studio',
      badge: '★ 클릭 몇 번으로 만드는 AI 공작소',
      badgeColor: 'text-sky-700 bg-sky-50 border-sky-200',
      icon: 'terminal',
      iconBg: 'from-sky-400 to-blue-600',
      title: '3. Google AI Studio (무료 AI 체험 공작소)',
      shortDesc: '프로그램 설치 없이 인터넷 창에서 나만의 AI를 직접 명령하고 테스트하는 무료 놀이터',
      level: '청소년/입문자 추천',
      estimatedHours: '25분',
      tags: ['무료 체험', '역할 지정', 'AI 성격 만들기', '코드 복사'],
      easyAnalogy: '💡 비유: "AI에게 \\\'너는 이제부터 조선시대 세종대왕이야\\\'라고 역할을 주고 대화해볼 수 있는 신기한 인형극 무대입니다."',
      youtube: {
        title: 'Google AI Studio 기초 - 코딩 몰라도 나만의 AI 프롬프트 만드는 법',
        embedId: '4BkwHkKj6i0',
        url: 'https://www.youtube.com/results?search_query=Google+AI+Studio+%EC%82%AC%EC%9A%A9%EB%B2%95'
      },
      hasSpecialPage: false,
      fullContent: {
        intro: 'Google AI Studio는 구글이 개발자뿐만 아니라 학생과 일반인도 마음껏 제미나이의 두뇌를 테스트해볼 수 있도록 무료로 개방한 온라인 실험실입니다.',
        keyPoints: [
          '**AI에게 역할과 성격(페르소나) 부여**: "너는 10살 어린이에게 동화를 들려주는 할머니야"라고 적어두면 AI가 정말 따뜻한 할머니 말투로만 대답합니다.',
          '**무료로 마음껏 사용**: 신용카드 없이 구글 아이디만 있으면 클릭 한 번으로 나만의 AI 열쇠(API 키)를 무료로 받을 수 있습니다.',
          '**예시 보여주고 가르치기**: "내가 질문1을 주면 이렇게 답해줘"라고 예시를 몇 개만 보여주면 AI가 찰떡같이 알아듣고 따라합니다.'
        ],
        easyExample: `[시스템 역할 부여 예시]
"당신은 손자에게 옛날이야기를 재미있게 들려주는 70대 다정한 할머니입니다. 모든 대화 끝에는 '우리 강아지 잘 자렴' 같은 따뜻한 덕담을 덧붙여주세요."`,
        references: [
          { name: 'Google AI Studio 무료 접속하기', url: 'https://aistudio.google.com/' }
        ]
      }
    },
    {
      id: 'flow-orchestration',
      badge: '★ 순서대로 일하는 조립식 AI',
      badgeColor: 'text-violet-700 bg-violet-50 border-violet-200',
      icon: 'git-fork',
      iconBg: 'from-violet-500 to-purple-600',
      title: '4. Flow & 자동화 (순서대로 일하는 AI)',
      shortDesc: '요리 레시피처럼 1단계, 2단계, 3단계를 차례대로 처리해 복잡한 일도 척척 해결하는 방법',
      level: '중급 호기심',
      estimatedHours: '30분',
      tags: ['레시피 순서', '일 자동화', '데이터 정리', '단계별 해결'],
      easyAnalogy: '💡 비유: "공장의 컨베이어 벨트처럼, 첫 번째 로봇이 사과를 씻고 두 번째 로봇이 껍질을 깎아 세 번째 로봇이 예쁜 상자에 담는 자동화 시스템입니다."',
      youtube: {
        title: 'AI 워크플로우와 자동화의 원리 (초보자를 위한 개념 설명)',
        embedId: 'lG7Uxts9SXs',
        url: 'https://www.youtube.com/results?search_query=AI+%EC%9E%90%EB%8F%99%ED%99%94+%EC%9B%8C%ED%81%AC%ED%94%8C%EB%A1%9C%EC%9A%B0+%EA%B8%B0%EC%B4%88'
      },
      hasSpecialPage: false,
      fullContent: {
        intro: 'Flow(플로우)는 여러 단계의 복잡한 일을 AI가 헷갈리지 않고 순서대로 차근차근 처리할 수 있도록 길(Flow)을 놓아주는 기술입니다.',
        keyPoints: [
          '**1단계: 읽기 & 찾기**: 긴 글에서 중요한 핵심 사건만 먼저 골라냅니다.',
          '**2단계: 번역 & 다듬기**: 골라낸 내용을 알기 쉬운 한글로 매끄럽게 번역합니다.',
          '**3단계: 표로 정리**: 마지막으로 날짜순으로 깔끔하게 표로 만들어 보여줍니다.'
        ],
        easyExample: `[Flow 실행 흐름]
뉴스 기사 링크 입력 ➡️ [1단계: 중요 내용 요약] ➡️ [2단계: 어려운 단어 쉬운 말로 풀기] ➡️ [3단계: 스마트폰 카카오톡 메시지 형태로 완성!]`,
        references: [
          { name: 'Firebase Genkit Flow 공식 문서', url: 'https://firebase.google.com/docs/genkit' }
        ]
      }
    },
    {
      id: 'antigravity-agent',
      badge: '★ 나만의 AI 코딩 짝꿍',
      badgeColor: 'text-indigo-700 bg-indigo-50 border-indigo-200',
      icon: 'bot',
      iconBg: 'from-indigo-600 via-purple-600 to-pink-500',
      title: '5. Antigravity (AGY) 무중력 코딩 에이전트',
      shortDesc: '코딩의 무거운 부담감은 제로! 내 아이디어만 말하면 AI가 스스로 코드를 짜고 홈페이지를 만들어주는 시스템',
      level: '호기심 & 창작자',
      estimatedHours: '30분',
      tags: ['무중력 코딩', '말로 만드는 앱', '스마트 에이전트', '자동 완성'],
      easyAnalogy: '💡 비유: "내가 \\\'이런 예쁜 화단 꾸며줘\\\'라고 말만 하면, 흙을 파고 꽃을 심는 힘든 일은 대신 다 해주는 든든한 정원사 로봇입니다."',
      youtube: {
        title: '자율 AI 에이전트와 미래의 코딩 (Google DeepMind 기술 소개)',
        embedId: 'sal78ACtGTc',
        url: 'https://www.youtube.com/results?search_query=AI+%EC%97%90%EC%9D%B4%EC%A0%84%ED%8A%B8+%EC%BD%94%EB%94%A9'
      },
      hasSpecialPage: false,
      fullContent: {
        intro: 'Antigravity (안티그래비티)는 Google DeepMind 팀이 연구하는 차세대 에이전틱 코딩 도우미입니다. 어려운 프로그래밍 언어를 다 외우지 않아도 한국어로 편하게 대화하며 멋진 홈페이지나 프로그램을 만들 수 있습니다.',
        keyPoints: [
          '**말로 하는 소프트웨어 제작**: "버튼을 누르면 음악이 나오는 페이지를 만들어줘"라고 요청하면 알아서 코드를 작성합니다.',
          '**혼자서 여러 일을 척척**: 문제점을 스스로 찾아서 고치고(디버깅), 최신 자료를 웹에서 찾아오며(리서치) 끈기 있게 완주합니다.',
          '**슬래시(/) 명령어 마법**: `/goal`(끝까지 목표 달성하기), `/plan`(차근차근 계획 세우기) 등 쉬운 명령어로 마음대로 조종할 수 있습니다.'
        ],
        easyExample: `[대화 예시]
"안티그래비티야, 우리 손주 사진을 예쁘게 넘겨볼 수 있는 디지털 가족 앨범 웹페이지를 만들어줘!"`,
        references: [
          { name: 'Google DeepMind 공식 사이트', url: 'https://deepmind.google/' }
        ]
      }
    },
    {
      id: 'gemma-open-models',
      badge: '★ 내 컴퓨터 안의 귀여운 미니 AI',
      badgeColor: 'text-emerald-700 bg-emerald-50 border-emerald-200',
      icon: 'cpu',
      iconBg: 'from-emerald-400 to-teal-600',
      title: '6. Gemma 2 (젬마) 내 컴퓨터에서 키우는 로컬 AI',
      shortDesc: '인터넷 요금 걱정 없이 내 노트북이나 컴퓨터에 쏙 다운받아 무료로 무제한 대화하는 미니 AI',
      level: '중급 컴퓨터 취미',
      estimatedHours: '30분',
      tags: ['인터넷 없이 사용', '무료 다운로드', '개인정보 보호', '경량화'],
      easyAnalogy: '💡 비유: "매번 도서관에 가지 않고, 내 방 책장에 가장 알짜배기 백과사전 한 질을 무료로 꽂아두고 언제든 꺼내보는 것과 같습니다."',
      youtube: {
        title: '내 컴퓨터에서 무료로 구동하는 구글 젬마(Gemma 2) 설치 및 사용법',
        embedId: 'bAoyEUkS050',
        url: 'https://www.youtube.com/results?search_query=Gemma+2+%EC%82%AC%EC%9A%A9%EB%B2%95+Ollama'
      },
      hasSpecialPage: false,
      fullContent: {
        intro: 'Gemma(젬마)는 구글 제미나이의 뛰어난 지능을 작고 가볍게 압축하여 누구나 무료로 다운로드받을 수 있게 만든 "오픈 AI 모델"입니다.',
        keyPoints: [
          '**인터넷이 끊겨도 작동**: 내 컴퓨터 안에서 혼자 생각하고 대답하므로 비행기 안이나 오지에서도 동작합니다.',
          '**완벽한 개인정보 안심**: 내 일기장이나 소중한 가족 이야기를 물어봐도 인터넷 밖으로 데이터가 한 글자도 나가지 않아 가장 안전합니다.',
          '**가벼운 크기**: 최신 고가 컴퓨터가 아니더라도 일반 노트북에서 부드럽게 돌아갑니다.'
        ],
        easyExample: `[Ollama 프로그램으로 1줄 실행]
ollama run gemma2:2b
-> 내 컴퓨터 화면에 바로 깜찍한 젬마 AI가 나타나 한국어로 대화를 시작합니다!`,
        references: [
          { name: 'Google Gemma 공식 소개', url: 'https://ai.google.dev/gemma' }
        ]
      }
    },
    {
      id: 'opal-agent-policy',
      badge: '★ 안전을 지키는 든든한 경비원',
      badgeColor: 'text-amber-700 bg-amber-50 border-amber-200',
      icon: 'shield-check',
      iconBg: 'from-amber-400 to-orange-600',
      title: '7. OPAL & AI 안전 가드레일 (디지털 신호등)',
      shortDesc: 'AI가 실수로 소중한 사진이나 문서를 지우지 않도록 지켜주는 안전 규칙과 보안 브레이크',
      level: '교양 & 안전 수칙',
      estimatedHours: '20분',
      tags: ['안전 제일', '실수 방지', '비밀번호 보호', '디지털 신호등'],
      easyAnalogy: '💡 비유: "자동차가 벼랑 끝으로 가려고 할 때 자동으로 끼익! 하고 멈춰 세워주는 \\\'스마트 비상 브레이크\\\'입니다."',
      youtube: {
        title: '인공지능(AI)을 안전하게 사용하는 필수 보안 상식',
        embedId: 'uXWyk4P2g44',
        url: 'https://www.youtube.com/results?search_query=AI+%EC%95%88%EC%A0%84+%EB%B3%B4%EC%95%88+%EA%B0%80%EB%93%9C%EB%A0%88%EC%9D%BC'
      },
      hasSpecialPage: false,
      fullContent: {
        intro: 'AI가 스스로 컴퓨터 마우스와 키보드를 움직여 작업을 할 때, 혹시라도 사용자의 비밀번호나 은행 계좌, 소중한 가족사진을 건드리지 못하도록 똑똑한 안전 울타리를 쳐주는 기술입니다.',
        keyPoints: [
          '**위험한 명령 사전 차단**: 실수로 "전체 파일 삭제" 같은 명령을 내려도 안전 시스템이 "위험하므로 실행할 수 없습니다"라며 멈춥니다.',
          '**주인님 확인 절차 (Human in the loop)**: 중요한 결정을 내릴 때는 반드시 모니터에 "정말 실행할까요?"라는 알림창을 띄워 사용자에게 여쭤봅니다.',
          '**개인정보 암호화**: 전화번호, 주민등록번호 같은 민감한 정보는 AI가 기억하지 않도록 안전하게 가려줍니다.'
        ],
        easyExample: `[안전 가드레일 작동 상황]
사용자가 실수로 이상한 파일을 다운로드하려 할 때 ➡️ OPAL 안전 경비원이 "주의: 신뢰할 수 없는 사이트입니다"라며 안전하게 지켜줍니다.`,
        references: [
          { name: 'Google 안전한 AI 프레임워크(SAIF)', url: 'https://safety.google/cybersecurity-advancements/saif/' }
        ]
      }
    },
    {
      id: 'firebase-genai',
      badge: '★ 내 아이디어를 세상에 띄우는 집짓기',
      badgeColor: 'text-orange-700 bg-orange-50 border-orange-200',
      icon: 'flame',
      iconBg: 'from-orange-500 via-amber-500 to-yellow-500',
      title: '8. Firebase (파이어베이스) 스마트폰 앱 집짓기',
      shortDesc: '내가 만든 AI 챗봇이나 홈페이지를 인터넷 세상에 튼튼하게 올려서 친구와 가족에게 보여주는 도구',
      level: '창작 & 나눔',
      estimatedHours: '25분',
      tags: ['홈페이지 배포', '스마트폰 앱', '가족과 공유', '무료 집짓기'],
      easyAnalogy: '💡 비유: "내가 예쁘게 그린 그림이나 쓴 글을 온 동네 사람들이 와서 구경할 수 있도록 튼튼하고 멋진 전시관을 무료로 지어주는 건축가입니다."',
      youtube: {
        title: '초보자도 따라하는 파이어베이스(Firebase)로 웹사이트 5분 만에 배포하기',
        embedId: '9k1GvH3f7_U',
        url: 'https://www.youtube.com/results?search_query=%ED%8C%8C%EC%9D%B4%EC%96%B4%EB%B2%A0%EC%9D%B4%EC%8A%A4+%EC%9B%B9%EC%82%AC%EC%9D%B4%ED%8A%B8+%EB%B0%B0%ED%8F%AC+%EA%B8%B0%EC%B4%88'
      },
      hasSpecialPage: false,
      fullContent: {
        intro: 'Firebase는 구글이 전 세계 개발자들을 위해 만든 서비스로, 내가 만든 AI 기능(제미나이 챗봇, 사진 분석기 등)을 전 세계 어디서든 스마트폰이나 컴퓨터로 접속해 쓸 수 있도록 든든한 뒷받침을 해줍니다.',
        keyPoints: [
          '**내 링크를 친구에게 카톡으로 공유**: 내가 만든 AI 퀴즈나 챗봇을 링크 한 줄로 카카오톡에 보내 자랑할 수 있습니다.',
          '**대화 내용 기억하기**: 어제 나눈 대화나 기록을 안전한 구글 클라우드 금고에 저장해두고 언제든 다시 열어봅니다.',
          '**해킹 방지 보안 지킴이**: 아무나 함부로 내 홈페이지를 망가뜨리지 못하도록 구글의 최첨단 방어벽이 24시간 지켜줍니다.'
        ],
        easyExample: `[실제 활용 흐름]
나만의 '추억의 옛날 노래 퀴즈 챗봇' 제작 ➡️ Firebase에 올리기 ➡️ 생성된 인터넷 주소(URL)를 손주/친구 카톡방에 띰! "얘들아 할머니가 만든 퀴즈 한번 풀어보렴!"`,
        references: [
          { name: 'Firebase 공식 시작 가이드', url: 'https://firebase.google.com/' }
        ]
      }
    }
  ];

  // 2. Beginner-Friendly Prompt Templates (Youth & Seniors)
  const PROMPT_TEMPLATES = [
    {
      id: 'letter-helper',
      name: '💌 자녀/손주를 위한 따뜻한 편지 도우미',
      icon: 'heart',
      system: '당신은 따뜻한 온기와 사랑이 가득한 70대 어르신의 마음을 대신 담아주는 정성 어린 글쓰기 도우미입니다. 손주나 자녀에게 보낼 감동적이고 사랑이 넘치는 문장을 다정하게 작성해주세요.',
      user: '올해 고등학교에 입학한 우리 예쁜 손녀에게 할머니가 보내는 따뜻한 응원과 축하 메시지를 감동적으로 써줄래?',
      temp: 0.7
    },
    {
      id: 'health-diet',
      name: '🥗 혈당 & 활력 챙기는 건강 밥상 조언',
      icon: 'apple',
      system: '당신은 시니어와 어르신들의 건강한 식습관을 돕는 친절한 영양 코치입니다. 소화가 잘되고 혈당을 부드럽게 지켜주는 자연 친화적 요리 레시피를 어르신 눈높이에서 상냥하게 설명하세요.',
      user: '최근 소화가 잘 안 되고 혈당도 신경 쓰이는데, 집에 있는 두부와 배추로 할 수 있는 부드럽고 따뜻한 국이나 반찬 요리법 알려줘.',
      temp: 0.4
    },
    {
      id: 'study-tutor',
      name: '🎒 청소년 1:1 친절한 역사 & 과학 과외',
      icon: 'graduation-cap',
      system: '당신은 중고등학생들에게 재미있게 역사와 과학을 가르쳐주는 인기 유튜브 선생님입니다. 어려운 개념을 일상적인 스마트폰이나 게임 비유를 들어 아주 쉽고 신나게 설명해주세요.',
      user: '선생님, 조선시대 세종대왕님이 훈민정음을 창제하실 때 집현전 학자들과 어떤 고민을 하셨는지 영화처럼 흥미진진하게 설명해주세요!',
      temp: 0.6
    },
    {
      id: 'phone-guide',
      name: '📱 스마트폰 왕초보 알기 쉬운 사용법',
      icon: 'smartphone',
      system: '당신은 스마트폰 사용이 낯선 어르신들에게 1단계, 2단계로 친절하게 안내해 드리는 동네 자원봉사 청년입니다. 전문용어 없이 "손가락으로 살짝 누르세요", "톱니바퀴 모양을 찾으세요"처럼 설명하세요.',
      user: '카카오톡에서 손주가 보내준 손주 사진을 내 폰 갤러리에 저장하는 방법을 아주 천천히 순서대로 알려주세요.',
      temp: 0.2
    }
  ];

  // 3. Daily AI Knowledge Quiz for Beginners
  const AI_QUIZ_DATA = [
    {
      id: 1,
      question: '구글이 만든 똑똑한 AI "제미나이(Gemini)"에게 할 수 있는 일로 가장 알맞은 것은?',
      options: [
        '컴퓨터 글자 질문뿐만 아니라, 스마트폰으로 꽃 사진을 찍어 물어보거나 목소리로도 대화할 수 있다.',
        '오직 영어로만 말해야 알아듣는다.',
        '한 번 질문할 때마다 10만 원씩 요금이 청구된다.',
        '사진이나 문서는 전혀 볼 수 없고 글자 10자만 알아듣는다.'
      ],
      answer: 0,
      explanation: '제미나이는 글자, 사진, 목소리, 영상까지 모두 알아듣는 "멀티모달 AI"입니다. 길가에 핀 모르는 식물 사진을 보여주며 한국어로 물어봐도 아주 친절하게 답해줍니다!'
    },
    {
      id: 2,
      question: '내가 올린 책이나 문서만 읽고, 두 명의 라디오 DJ가 재미있게 대화하듯 음성 팟캐스트로 들려주는 구글의 AI 서비스는?',
      options: [
        '구글 지도',
        'Google NotebookLM (노트북LM)',
        '유튜브 쇼츠',
        '메모장'
      ],
      answer: 1,
      explanation: 'NotebookLM은 내가 업로드한 문서를 바탕으로 두 명의 AI 호스트가 알기 쉽게 풀어주는 팟캐스트 라디오 방송(Audio Overview)을 만들어 줍니다.'
    },
    {
      id: 3,
      question: '인터넷이 안 터져도 내 개인 컴퓨터 안에서 무료로 실행할 수 있는 구글의 귀여운 소형 AI 모델 이름은?',
      options: [
        'Gemma 2 (젬마)',
        '전자계산기',
        '아날로그 시계',
        '그림판'
      ],
      answer: 0,
      explanation: 'Gemma 2는 가볍고 똑똑해서 내 컴퓨터에 직접 다운로드받아 인터넷 연결 없이도 무료로 쓸 수 있는 오픈 AI 모델입니다.'
    },
    {
      id: 4,
      question: 'AI에게 역할을 줄 때(예: "너는 다정한 동화 구연 선생님이야"), AI의 말투나 행동 규칙을 미리 정해주는 명령어를 무엇이라고 부를까요?',
      options: [
        '시스템 지침 (System Instruction / 페르소나)',
        '컴퓨터 전원 끄기',
        '인터넷 새로고침',
        '바이러스 검사'
      ],
      answer: 0,
      explanation: '시스템 지침(System Instruction)에 역할을 적어두면 AI가 그 사람에 빙의하여 맞춤형 어조와 지식으로 대답해 줍니다.'
    },
    {
      id: 5,
      question: '스마트폰이나 인터넷에서 제미나이를 사용할 때 가장 좋은 질문 방법은?',
      options: [
        '비밀번호나 집 주소 같은 개인정보는 알려주지 않고, 원하는 내용을 구체적이고 다정하게 질문한다.',
        '내 모든 은행 계좌 비밀번호를 입력한다.',
        '욕설이나 비방을 섞어서 입력한다.',
        '질문할 때 아무 단어도 쓰지 않고 엔터만 친다.'
      ],
      answer: 0,
      explanation: 'AI를 쓸 때는 주민번호나 비밀번호 같은 개인정보는 넣지 않고, "어떤 상황인지", "어떤 말투로 써줄지"를 구체적으로 요청할 때 가장 훌륭한 답변이 나옵니다!'
    }
  ];

  // 4. Default Curated Apps for Break & Learning (Can be edited/added by user)
  const DEFAULT_APPS = [
    {
      id: 'app-gemini-special',
      name: 'Google Gemini (제미나이)',
      category: 'study',
      icon: 'sparkles',
      emoji: '✨',
      url: 'gemini.html',
      openMode: 'modal',
      desc: '초보자도 따라하는 친절한 제미나이 전용 실습 교실 & 일상 대화 도우미',
      builtin: true,
      pinned: true
    },
    {
      id: 'app-notebooklm',
      name: 'Google NotebookLM',
      category: 'study',
      icon: 'headphones',
      emoji: '🎙️',
      url: 'https://notebooklm.google.com/',
      openMode: 'newtab',
      desc: '내 문서 기반 100% 출처 그라운딩 분석 및 AI 오디오 팟캐스트 생성기',
      builtin: true,
      pinned: true
    },
    {
      id: 'app-ai-studio',
      name: 'Google AI Studio',
      category: 'study',
      icon: 'terminal',
      emoji: '🧪',
      url: 'https://aistudio.google.com/',
      openMode: 'newtab',
      desc: '공식 Gemini API 발급, 프롬프트 엔지니어링 및 실시간 모델 테스트',
      builtin: true,
      pinned: true
    },
    {
      id: 'app-quick-draw',
      name: '구글 퀵드로우 (AI 그림 맞추기)',
      category: 'game',
      icon: 'palette',
      emoji: '🎨',
      url: 'https://quickdraw.withgoogle.com/',
      openMode: 'modal',
      desc: '내가 그린 그림을 인공지능이 20초 안에 맞히는 재미있고 유쾌한 두뇌 놀이터',
      builtin: true,
      pinned: true
    },
    {
      id: 'app-google-earth',
      name: 'Google 어스 (랜선 지구 여행)',
      category: 'relax',
      icon: 'globe',
      emoji: '🌍',
      url: 'https://earth.google.com/web/',
      openMode: 'newtab',
      desc: '머리 식힐 때 안방에서 파리, 로마, 백두산으로 떠나는 3D 랜선 힐링 여행',
      builtin: true,
      pinned: true
    },
    {
      id: 'app-lofi-beats',
      name: '평화로운 카페 노동요 음악',
      category: 'music',
      icon: 'headphones',
      emoji: '☕',
      url: 'https://www.youtube.com/embed/jfKfPfyJRdk?autoplay=1',
      openMode: 'modal',
      desc: '공부하거나 쉴 때 틀어두면 마음이 차분해지는 편안한 로파이 음악',
      builtin: true,
      pinned: false
    },
    {
      id: 'app-colab',
      name: 'Google Colab (파이썬 실습실)',
      category: 'study',
      icon: 'terminal',
      emoji: '📓',
      url: 'https://colab.research.google.com/',
      openMode: 'newtab',
      desc: '청소년 코딩 공부를 위한 무료 파이썬 온라인 연습장',
      builtin: true,
      pinned: false
    },
    {
      id: 'app-2048',
      name: '2048 두뇌 스트레칭 퍼즐',
      category: 'game',
      icon: 'grid',
      emoji: '🔢',
      url: 'https://play2048.co/',
      openMode: 'modal',
      desc: '숫자 타일을 합치며 치매 예방과 두뇌 활성화에 좋은 클래식 퍼즐 게임',
      builtin: true,
      pinned: false
    }
  ];

  // 5. Preset App Recommendations for Beginners
  const APP_PRESETS = [
    {
      name: 'EBS 중학/고교 인공지능 강좌',
      category: 'study',
      emoji: '📺',
      url: 'https://www.ebs.co.kr',
      openMode: 'newtab',
      desc: '청소년을 위한 대한민국 공교육 무료 AI & 코딩 강의'
    },
    {
      name: '국민 디지털 배움터',
      category: 'study',
      emoji: '🏫',
      url: 'https://www.디지털배움터.kr',
      openMode: 'newtab',
      desc: '어르신과 전 국민을 위한 무료 디지털 & 스마트폰 교육'
    },
    {
      name: 'ChatGPT',
      category: 'study',
      emoji: '💬',
      url: 'https://chatgpt.com',
      openMode: 'newtab',
      desc: 'OpenAI 대화형 인공지능 보조 툴'
    },
    {
      name: 'DeepL 번역기 (자연스러운 한국어 번역)',
      category: 'tool',
      emoji: '🌐',
      url: 'https://www.deepl.com/translator',
      openMode: 'newtab',
      desc: '영어 편지나 외신 기사를 자연스러운 우리말로 번역'
    },
    {
      name: '맑은 숲속 새소리 & 바람소리 ASMR',
      category: 'relax',
      emoji: '🌲',
      url: 'https://www.youtube.com/embed/eKFTSSKCzWA?autoplay=1',
      openMode: 'modal',
      desc: '공부 중 눈의 피로를 풀어주는 싱그러운 자연의 소리'
    }
  ];

  // 6. Beginner-Friendly Quests
  const DEFAULT_QUESTS = [
    { id: 'q1', text: '제미나이(Gemini) 전용 교실 둘러보고 첫 인사 건네보기', completed: false },
    { id: 'q2', text: '제미나이에게 손주나 자녀에게 보낼 따뜻한 안부 편지 부탁해보기', completed: false },
    { id: 'q3', text: 'NotebookLM에 신문 기사 올려서 AI 오디오 팟캐스트 들어보기', completed: false },
    { id: 'q4', text: '지루할 때 2분 마인드풀 호흡으로 눈 감고 머리 식히기', completed: false },
    { id: 'q5', text: '교육 유튜브 영상 1편 시청하며 AI와 친해지기', completed: false },
    { id: 'q6', text: '데일리 AI 퀴즈 5문제 풀고 100점 만점 도전하기', completed: false }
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

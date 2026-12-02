# ARCHITECTURE.md - 아키텍처 및 디렉터리 구조

## 1. 디렉터리 구조 (N5 대규모 136문제 퀴즈 은행 & 정규 부록 완비)

```text
japanese/
├── .gemini/              # Gemini / 에이전트 설정
├── GEMINI.md             # 개발 규칙 및 기술 스택
├── SPEC.md               # 서비스 기능 정의
├── TODO.md               # 구현 단계별 체크리스트
├── ARCHITECTURE.md       # 아키텍처 및 폴더/파일 구조 설명
├── package.json          # 프로젝트 의존성
├── index.html            # 웹앱 진입점 (PWA 메타태그, Noto Sans JP 로드)
├── vite.config.ts        # Vite 번들러 + Tailwind v4 + VitePWA
├── tsconfig.json         # TypeScript 프로젝트 참조 설정
├── tsconfig.app.json     # 프론트엔드 앱 컴파일러 옵션 (@/* 별칭 지원)
├── tsconfig.node.json    # Vite 설정용 컴파일러 옵션
├── public/
│   ├── icon.svg          # 고해상도 벡터 앱 아이콘
│   ├── pwa-192x192.png   # 모바일 PWA 표준 192px 아이콘
│   └── pwa-512x512.png   # 모바일 PWA 표준 512px 아이콘
└── src/
    ├── main.tsx          # React 앱 마운트 엔트리 포인트
    ├── App.tsx           # 메인 애플리케이션 루트 (6개 탭 연동)
    ├── index.css         # Tailwind v4 스타일 및 루비/일본어 타이포그래피
    ├── vite-env.d.ts     # Vite 환경 및 CSS 모듈 타입 선언
    ├── data/
    │   ├── n5Curriculum.ts     # N5 전 범위(제1과~제20과) 671개 표준 단어 & 문법 DB
    │   ├── quizQuestions.ts    # N5 전 범위 총 136문제 실전 문제 은행 DB
    │   ├── basicLessons.ts     # 기초 여행 문법 레슨
    │   └── dialogueLessons.ts  # N3 롤플레잉 회화 대화문 데이터셋
    ├── services/
    │   ├── wordService.ts      # 단어 목록 조회/검색 + N5 전 단원 통합 단어장(681개) 결합 서비스
    │   └── studyStorage.ts     # localStorage 기반 암기 단어 ID + 학습 날짜/스트릭 + SRS 복습 기록 저장 서비스
    ├── utils/
    │   └── tts.ts              # 일본어 TTS 공통 유틸 (일본어 음성 명시 선택 + voices 캐싱 + cancel 유실 버그 회피)
    ├── types/
    │   └── index.ts          # 전역 타입 정의 (QuizQuestion, CurriculumUnit, WordCard 등)
    └── components/
        ├── common/
        │   └── FuriganaText.tsx   # 후리가나(루비 문자) 렌더링 & 숨김 토글 컴포넌트
        ├── curriculum/
        │   ├── CurriculumView.tsx # [단원 지침서] + [단어·문장 일체형 카드]
        │   └── AppendixView.tsx   # N5 필수 부록: 숫자/금액, 조수사, 동사 활용, 50음도, 여행 1분 문법 레슨
        ├── study/
        │   ├── KanaChart.tsx      # 50음도 차트 (부록 탭)
        │   └── LessonCard.tsx     # 문법 레슨 카드 (부록 '여행 문법' 탭)
        ├── quiz/
        │   └── QuizView.tsx       # 136제 문제 은행, 10제/20제/전체 모드, 단원별 1과~20과 필터, 즉각 피드백 & 해설
        ├── conversation/
        │   └── DialogueView.tsx   # N3 메신저 롤플레잉 회화 뷰
        ├── flashcard/
        │   ├── Flashcard.tsx      # 단어 카드 앞/뒷면 뒤집기(Flip) 및 TTS 컴포넌트
        │   └── CategoryTabs.tsx   # 카테고리별 필터링 바 (전체/N5 정규/여행 필수/회화 표현)
        ├── words/
        │   └── WordBankView.tsx   # [단어장 탭] 통합 단어 카드장: 이미지 카드 그리드 + 플래시카드 덱
        ├── stats/
        │   └── StatsView.tsx      # [진행도 탭] 스트릭 + 전체/카테고리별/단원별 암기 진행률 대시보드
        └── layout/
            ├── Header.tsx         # 상단 헤더 (탭 제목, 연속 학습 스트릭 표시)
            ├── BottomNav.tsx      # 하단 6개 탭 네비게이션 바
            └── AppLayout.tsx      # 모바일 반응형 프레임 레이아웃 컨테이너
```

## 2. 주요 파일의 역할 및 핵심 로직
- **`src/data/quizQuestions.ts` (총 136문제 실전 문제 은행)**:
  - 제 1과부터 제 20과까지 전 단원을 아우르는 3대 문제 유형(후리가나 읽기, 단어 뜻, 필수 문법/조사 빈칸 채우기) 완비.
- **`src/components/quiz/QuizView.tsx`**:
  - **⚡ 실전 10제 (빠른 테스트)**: 136문제 중 무작위 10문제를 뽑아 3분 만에 빠르고 부담 없이 푸는 모드.
  - **📋 실전 20제 모의고사**: 실제 JLPT 시험처럼 20문제를 집중적으로 풀이하는 모드.
  - **단원별 필터 (1과~20과)**: 내가 오늘 공부한 특정 단원(예: 1과 자기소개, 2과 사물)만 콕 집어서 시험 보는 쪽지시험 모드.
  - **다시 풀기(랜덤 셔플)**: 재도전 시 매번 새로운 문제가 골고루 섞여 나와 무한 복습 가능.

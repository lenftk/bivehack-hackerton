# 🚀 VibeHack : 올인원 해커톤 플랫폼

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-4A3629?style=for-the-badge&logo=zustand&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

> **긴급 인수인계 해커톤: 명세서만 보고 구현하라** 출품작입니다.
> 사라진 이전 개발자의 파편화된 기능 명세서와 초기 데이터 구조만을 바탕으로 완벽하게 복구하고, 사용자 경험(UX)을 극대화하는 확장 아이디어를 결합하여 완성한 서버리스 해커톤 플랫폼입니다.

<br/>

## ✨ 주요 기능 및 확장 아이디어 (Key Features)

기본 명세서의 요구사항(7대 필수 섹션, 필터링 등)을 100% 충족하며, 심사위원의 정성평가를 공략하기 위해 아래와 같은 **창의적인 UX/기능 확장을 도입**했습니다.

*   🌗 **다크모드 완벽 지원 (Night Shift)**
    *   개발자 타겟 서비스에 걸맞게 Tailwind v4 기반의 다크/라이트 모드 토글을 구현했습니다.
*   🔒 **가상 세션 기반 보안 뷰 (Security View)**
    *   유저 정보와 타 팀의 내부 정보 유출을 막기 위해 가상 로그인 기능을 도입했습니다.
    *   로그인 전에는 팀 연락처가 **블라인드(자물쇠) 처리**되며, 자신의 팀 모집글만 상태(마감/오픈)를 제어할 수 있도록 권한을 분리했습니다.
*   ✨ **Vibe Match (스킬 매칭 시스템)**
    *   가상 로그인 시 입력한 '보유 스킬'과 팀의 '모집 포지션'을 대조하여, 나에게 딱 맞는 팀에 보라색 **Vibe Match 뱃지**를 노출해 팀 빌딩 효율을 높였습니다.
*   🔥 **실시간 반응형 UX (Hot 뱃지)**
    *   연락처 클릭 수(Hits)를 추적하여 특정 횟수 이상 클릭된 팀에는 실시간으로 붉은색 **HOT 뱃지**가 점등됩니다.
*   🏆 **글로벌 랭킹 명예의 전당**
    *   해커톤별 랭킹을 넘어, 플랫폼 전체 참여 기록과 점수를 합산(Aggregated)한 글로벌 랭킹과 Top 3 하이라이팅 UI를 제공합니다. (7일/30일/전체 기간 필터링 지원)
*   💾 **서버리스 데이터 영속성 (Local Storage)**
    *   백엔드 서버 없이 `Zustand`의 `persist` 미들웨어와 브라우저 `localStorage`를 연동하여 프로젝트 제출, 팀 생성 등의 데이터 변경 사항이 새로고침 후에도 안전하게 유지됩니다.

<br/>

## 🛠️ 기술 스택 (Tech Stack)

*   **Framework:** Next.js 16 (App Router, Turbopack)
*   **Language:** TypeScript
*   **Styling:** Tailwind CSS v4
*   **State Management:** Zustand (w/ LocalStorage Persist)
*   **Icons:** Lucide React
*   **Deployment:** Vercel

<br/>

## 💻 로컬 실행 방법 (Getting Started)

프로젝트를 로컬 환경에서 실행하는 방법입니다.

```bash
# 1. 레포지토리 클론
git clone https://github.com/본인아이디/vibehack.git

# 2. 프로젝트 폴더로 이동
cd vibehack

# 3. 의존성 패키지 설치
npm install

# 4. 개발 서버 실행
npm run dev
Tip: 최초 접속 시 브라우저의 localStorage에 초기 해커톤/팀 Mock 데이터가 자동으로 시딩(Seeding)됩니다. 데이터를 초기화하고 싶다면 브라우저 개발자 도구의 Application 탭에서 vibehack-storage를 삭제하고 새로고침하세요.
<br/>

## 📂 프로젝트 구조 (Project Structure)
code
Text
vibehack/
├── src/
│   ├── app/                # Next.js App Router 기반 페이지 구성
│   │   ├── camp/           # 팀 빌딩(Camp) 페이지
│   │   ├── hackathons/     # 해커톤 목록 및 상세 페이지 동적 라우팅
│   │   ├── rankings/       # 글로벌 랭킹 페이지
│   │   ├── globals.css     # 전역 CSS 및 Tailwind v4 설정
│   │   └── layout.tsx      # 최상위 레이아웃 (GNB, 다크모드 Provider)
│   ├── components/         # 공통 컴포넌트 (Header 등)
│   ├── data/               # 초기 로컬 스토리지 시딩용 Mock JSON 데이터
│   └── store/              # Zustand 상태 및 로컬 스토리지 동기화 로직
└── package.json
<br/>

## 📌 심사위원 가이드 (Evaluation Guide)
해커톤 플랫폼의 모든 기능은 Vercel 배포 링크를 통해 확인하실 수 있습니다.
특히 /camp 페이지에서 우측 상단의 **[가상 로그인]**을 진행하시고, 스킬셋 입력 후 Vibe Match 뱃지가 등장하는 UX를 꼭 경험해 보시길 권장합니다!
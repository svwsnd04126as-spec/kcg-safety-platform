# 중앙해양특수구조단 수중수색 안전문화 통합 플랫폼 (Next.js)

기존 단일 HTML 연구 플랫폼(`중앙해양특수구조단_수중수색_안전문화_통합척도_최종개선_ABC_KPI30_CH01-16.html`)을 Next.js App Router 기반으로 변환한 웹 애플리케이션입니다.

## 주요 구성
- **CH01~16 안전문화 통합척도**: 300개 예/아니오 평가 문항, 근거 요약, 개선과제 자동 연계
- **교재학습·실습 9영역**: 22개 조직·기능 매핑, 관찰기록 및 실습 워크스페이스
- **CH01~06 실전 스마트앱**: 안전브랜드, 문화 3층 구조, 재난정보 흐름맵(SVG), SMART 목표 트리, SMS 진단, 실행계획·원인분석
- **CH01~10 실행설계·KPI 30**: A(설계) → B(KPI 30) → C(비판적 역질문), CH7~10 현장 양식, 5×5 탐색적 위험지도
- **로컬 데이터 호환**: 기존 브라우저 `localStorage` 백업 키(`V2`~`V9`) 및 JSON 백업/복원 완전 호환

## 프로젝트 구조
```text
├── public/
│   └── dadem-logo.png               # 추출된 동아대학교 대학원 재난관리학과 로고
└── src/
    ├── app/
    │   ├── globals.css              # 플랫폼 전체 및 인쇄(@media print) 스타일시트
    │   ├── layout.tsx               # 루트 레이아웃 및 메타데이터
    │   └── page.tsx                 # 메인 페이지 엔트리
    ├── components/
    │   └── SafetyCulturePlatform.tsx # 클라이언트 마운트 셸 컴포넌트
    ├── data/
    │   ├── platformData.js          # SEED 및 CH11~16 통합 데이터셋
    │   └── platformData.d.ts
    └── lib/
        ├── platformEngine.js        # 인터랙티브 평가·분석·보고서 엔진 (AbortController 클린업 지원)
        └── platformEngine.d.ts
```

## 로컬 실행
```bash
npm install
npm run dev
```

## 빌드
```bash
npm run build
npm run start
```

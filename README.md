<div align="center">

# BlackRabbit UI

BlackRabbit local-first 웹 유틸리티를 위한 zero-build 디자인 시스템입니다.

[![Showcase](https://img.shields.io/badge/Live_Showcase-E8795A?style=for-the-badge&logo=githubpages&logoColor=white)](https://blackrabbitdeveloper.github.io/blackrabbit-ui/showcase/)
[![Version](https://img.shields.io/badge/version-0.3.0-248A5A?style=for-the-badge)](package.json)
[![License](https://img.shields.io/badge/license-MIT-3478F6?style=for-the-badge)](LICENSE)

</div>

> Console의 명확한 정보 구조와 macOS 유틸리티의 정돈된 인터페이스를 Vanilla HTML, CSS, JavaScript에 제공합니다.

## 포함 항목

- 의미 기반 Dark/Light 디자인 토큰
- 앱 셸, 브랜드, 버튼, 폼, 카드, 드롭존, 상태 컴포넌트
- 공통 `← Home` 및 테마 전환 네비게이션
- `utils-theme` 로컬 저장소 키를 사용하는 앱 간 테마 공유
- 유틸리티, 게시판, 대시보드용 실행 가능한 앱 템플릿
- 독립 저장소에 버전된 배포본을 복사하는 동기화 스크립트
- 브라우저에서 확인하는 컴포넌트 쇼케이스
- Utility, Board, Dashboard 전체를 실행하는 라이브 데모

## 빠른 시작

새 앱을 바로 생성할 수 있습니다.

```bash
npm run build
npm run create -- ../image-tool \
  --template=utility \
  --name="Image Tool" \
  --command="image.process" \
  --description="이미지를 빠르고 안전하게 처리합니다." \
  --accept="image/*" \
  --accept-label="PNG · JPEG · WebP"
```

생성된 앱에는 다음 기능이 기본 포함됩니다.

- 공통 헤더와 Home·테마 네비게이션
- 파일 드래그 앤 드롭과 형식·크기 검증
- 선택 파일 요약과 출력 설정
- 처리 진행률, 결과, 오류, 토스트 상태
- 키보드 접근성과 모바일 레이아웃
- 순수 로직 모듈과 Node 기본 테스트
- 로컬 정적 서버와 프로젝트 README

## 템플릿 유형

### Utility

파일 입력 → 설정 → 처리 → 결과 흐름에 적합합니다.

```bash
npm run create -- ../image-tool --template=utility --name="Image Tool"
```

### Board

게시글 검색, 분류, 작성, 수정, 삭제가 필요한 CRUD 앱에 적합합니다. 기본 데이터 어댑터는 LocalStorage를 사용합니다.

```bash
npm run create -- ../community-board --template=board --name="Community Board"
```

### Dashboard

지표, 차트, 분포, 검색 가능한 데이터 테이블이 필요한 관리·조회 화면에 적합합니다.

```bash
npm run create -- ../operations-dashboard --template=dashboard --name="Operations Dashboard"
```

Board의 저장소 계약과 Dashboard의 데이터 함수는 UI에서 분리되어 있어 REST API, Firebase 또는 Supabase 어댑터로 교체할 수 있습니다.

수동으로 연결할 때는 다음 두 파일을 사용합니다.

```html
<link rel="stylesheet" href="vendor/blackrabbit-ui/blackrabbit-ui.css">
<body data-br-home="https://blackrabbitdeveloper.github.io/">
  <!-- app -->
  <script src="vendor/blackrabbit-ui/blackrabbit-ui.js"></script>
</body>
```

JavaScript가 공통 네비게이션과 테마를 자동으로 초기화합니다.

```js
BlackRabbitUI.getTheme();
BlackRabbitUI.setTheme('light');
```

## 앱 내부 헤더에 네비게이션 배치

기본값은 우측 상단 플로팅 네비게이션입니다. 기존 헤더 안에 넣으려면 CSS 선택자를 지정합니다.

```html
<body data-br-navigation-target=".header-actions">
```

네비게이션을 직접 구현할 경우 자동 생성을 끌 수 있습니다.

```html
<body data-br-navigation="false">
```

## 개발

```bash
npm run build
npm test
npm run dev
```

쇼케이스는 <http://localhost:4100/showcase/>에서 확인합니다.

## 독립 앱에 동기화

먼저 배포본을 빌드한 다음 원하는 형제 저장소에 복사합니다.

```bash
npm run build
npm run sync -- convert-to-image mdviewer
```

대상에는 다음 파일이 생성됩니다.

```text
vendor/blackrabbit-ui/blackrabbit-ui.css
vendor/blackrabbit-ui/blackrabbit-ui.js
```

앱은 이 파일을 저장소에 함께 커밋합니다. 중앙 CDN을 런타임 의존성으로 사용하지 않으므로 프레임워크 업데이트가 기존 앱을 갑자기 깨뜨리지 않습니다.

## 구조

```text
src/            디자인 토큰, 컴포넌트, 네비게이션 원본
dist/           앱에 배포하는 통합 CSS와 JavaScript
templates/      Utility, Board, Dashboard 앱 셸
scripts/        빌드, 앱 생성, 동기화 도구
showcase/       컴포넌트 전시 페이지
test/           패키지 계약 테스트
```

## 버전 정책

- Patch: 스타일 보정과 호환 가능한 수정
- Minor: 새 토큰이나 컴포넌트 추가
- Major: 기존 클래스, 토큰, 런타임 계약 변경

배포 파일 상단의 버전과 `package.json` 버전을 함께 갱신합니다.

## 라이선스

[MIT](LICENSE)

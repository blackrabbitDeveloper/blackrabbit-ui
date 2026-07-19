<div align="center">

# File Utility

파일 입력부터 처리 결과까지 전체 상태 흐름을 확인합니다.

[![Open App](https://img.shields.io/badge/Open_App-E8795A?style=for-the-badge&logo=googlechrome&logoColor=white)](https://blackrabbitdeveloper.github.io/blackrabbit-ui/showcase/templates/utility/)
[![BlackRabbit UI](https://img.shields.io/badge/BlackRabbit_UI-0.3.0-248A5A?style=for-the-badge)](https://github.com/blackrabbitDeveloper/blackrabbit-ui)

</div>

> 파일을 브라우저에서 처리하는 BlackRabbit Utils의 local-first 도구입니다.

## 주요 기능

- 파일 선택, 설정, 진행, 결과, 오류 상태가 준비된 앱 셸
- Dark/Light 공통 테마와 `← Home` 네비게이션
- 키보드와 모바일을 지원하는 반응형 UI

## 로컬 실행

```bash
npm run dev
```

브라우저에서 <http://127.0.0.1:8000>을 엽니다.

## 테스트

```bash
npm test
```

## 구현 시작점

- `js/core.js`: DOM과 분리된 순수 처리 로직
- `js/app.js`: 화면 상태와 이벤트 연결
- `css/style.css`: 앱 고유 레이아웃
- `vendor/blackrabbit-ui/`: 고정 버전 공통 UI 배포본

## 개인정보

파일 처리 로직을 서버 호출 없이 브라우저에서 구현하는 것을 기본 원칙으로 합니다.

## 라이선스

저장소의 라이선스 정책을 따릅니다.

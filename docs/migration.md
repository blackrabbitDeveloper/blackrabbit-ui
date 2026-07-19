# 기존 앱 마이그레이션

새 프로젝트는 마이그레이션 대신 생성 명령을 권장합니다.

```bash
npm run create -- ../new-utility --name="New Utility" --command="file.process"
```

## 1. 배포본 복사

프레임워크 저장소에서 실행합니다.

```bash
npm run build
npm run sync -- <app-folder>
```

## 2. 공통 파일 연결

앱의 고유 CSS보다 먼저 공통 CSS를 불러옵니다.

```html
<link rel="stylesheet" href="vendor/blackrabbit-ui/blackrabbit-ui.css">
<link rel="stylesheet" href="css/style.css">
```

`body` 마지막에 런타임을 추가합니다.

```html
<script src="vendor/blackrabbit-ui/blackrabbit-ui.js"></script>
```

## 3. 기존 변수 매핑

앱 CSS를 한 번에 재작성하지 않고 기존 변수에 공통 토큰을 연결할 수 있습니다.

```css
:root {
  --bg: var(--br-bg);
  --surface: var(--br-surface);
  --text: var(--br-text);
  --muted: var(--br-text-muted);
  --border: var(--br-border);
  --accent: var(--br-accent);
}
```

## 4. 점진적 컴포넌트 전환

새 화면부터 `br-` 접두사 클래스를 사용합니다. 앱 고유 편집기나 캔버스 레이아웃은 앱 CSS에 남깁니다.

## 5. 검증

- Dark/Light 테마 전환
- `← Home` 링크
- 320px 모바일 폭
- 키보드 포커스 표시
- 기존 기능 테스트

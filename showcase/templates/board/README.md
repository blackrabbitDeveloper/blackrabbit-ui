# Community Board

검색과 작성·수정·삭제가 포함된 게시판 흐름을 확인합니다.

BlackRabbit UI `board` 템플릿으로 생성된 게시판입니다.

## 기능

- 게시글 검색, 카테고리, 정렬
- 작성, 수정, 삭제와 확인 다이얼로그
- LocalStorage 데이터 어댑터
- 빈 상태, 결과 수, 토스트
- Dark/Light 테마와 반응형 레이아웃

## 실행

```bash
npm run dev
npm test
```

실서비스에서는 `js/store.js`와 동일한 `list`, `save`, `remove` 계약을 구현하는 API 어댑터로 교체하세요.

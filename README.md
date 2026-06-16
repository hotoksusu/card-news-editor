# 카드뉴스 생성기

Next.js와 Tailwind CSS로 만든 카드뉴스 생성기입니다. 왼쪽 입력 폼에서 선택한 카드의 제목과 본문을 수정하면 오른쪽 1080x1080 비율의 카드 미리보기에 바로 반영됩니다. 카드 추가 버튼으로 여러 장의 카드를 만들고, 아래 카드 목록 썸네일에서 편집할 카드를 선택할 수 있습니다. 이미지를 업로드하거나 내장 추천 이미지를 고르면 현재 카드의 배경 이미지로 들어가고, 텍스트가 잘 보이도록 어두운 오버레이가 자동으로 적용됩니다. `html-to-image`를 사용해 현재 선택된 카드를 1080x1080 PNG 이미지로 다운로드할 수 있습니다.

## 실행

```bash
pnpm install
pnpm dev
```

브라우저에서 `http://localhost:3000`을 열면 됩니다.

## 파일 역할

- `package.json`: 프로젝트 이름, 실행 명령어, Next.js/React/Tailwind/html-to-image 의존성을 관리합니다.
- `next.config.mjs`: Next.js 설정 파일입니다.
- `postcss.config.mjs`: Tailwind CSS를 PostCSS 플러그인으로 연결합니다.
- `tsconfig.json`: TypeScript 컴파일 옵션을 관리합니다.
- `next-env.d.ts`: Next.js가 TypeScript 타입을 인식하도록 돕는 자동 생성 성격의 파일입니다.
- `app/layout.tsx`: 전체 페이지의 HTML 뼈대와 메타데이터를 설정합니다.
- `app/page.tsx`: 카드 추가, 선택한 카드 편집, 배경 이미지 업로드, 추천 이미지 선택, 어두운 오버레이, 큰 미리보기, 카드 목록 썸네일, PNG 다운로드를 구현한 핵심 파일입니다.
- `app/globals.css`: Tailwind CSS를 불러오고 전역 기본 스타일을 설정합니다.

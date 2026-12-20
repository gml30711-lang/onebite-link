export type Folder = {
  id: string;
  name: string;
};

export type LinkItem = {
  id: string;
  folderId: string;
  title: string;
  description: string;
  url: string;
  /** 썸네일 이미지 주소 */
  thumbnail?: string;
};

// 화면 구성을 위한 예시 데이터
export const folders: Folder[] = [
  { id: "1", name: "개발" },
  { id: "2", name: "디자인" },
  { id: "3", name: "읽을거리" },
];

export const links: LinkItem[] = [
  {
    id: "1",
    folderId: "1",
    title: "Next.js 문서",
    description: "React 기반 웹 프레임워크 Next.js의 공식 문서",
    url: "https://nextjs.org/docs",
  },
  {
    id: "2",
    folderId: "1",
    title: "React",
    description: "사용자 인터페이스를 만들기 위한 라이브러리",
    url: "https://react.dev",
  },
  {
    id: "3",
    folderId: "1",
    title: "MDN Web Docs",
    description: "HTML, CSS, JavaScript 레퍼런스와 가이드",
    url: "https://developer.mozilla.org",
  },
  {
    id: "4",
    folderId: "2",
    title: "Tailwind CSS",
    description: "유틸리티 클래스로 스타일을 작성하는 CSS 프레임워크",
    url: "https://tailwindcss.com",
  },
  {
    id: "5",
    folderId: "2",
    title: "Figma",
    description: "함께 작업하는 인터페이스 디자인 도구",
    url: "https://www.figma.com",
  },
  {
    id: "6",
    folderId: "3",
    title: "GeekNews",
    description: "개발, 기술, 스타트업 소식 모음",
    url: "https://news.hada.io",
  },
];

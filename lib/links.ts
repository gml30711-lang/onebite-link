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

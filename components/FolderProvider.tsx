"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { folders as initialFolders, type Folder } from "@/lib/links";

type FolderContextValue = {
  folders: Folder[];
  addFolder: (name: string) => void;
  renameFolder: (id: string, name: string) => void;
  removeFolder: (id: string) => void;
  /** 삭제한 폴더 id. 처음부터 없던 주소와 구분하는 데 사용 */
  removedIds: string[];
};

const FolderContext = createContext<FolderContextValue | null>(null);

// 아직 저장소가 없어서, 폴더를 추가, 수정, 삭제한 내용은 새로고침하면 사라짐
export default function FolderProvider({ children }: { children: ReactNode }) {
  const [folders, setFolders] = useState(initialFolders);
  const [removedIds, setRemovedIds] = useState<string[]>([]);

  function addFolder(name: string) {
    setFolders((prev) => [...prev, { id: String(Date.now()), name }]);
  }

  function renameFolder(id: string, name: string) {
    setFolders((prev) => prev.map((folder) => (folder.id === id ? { ...folder, name } : folder)));
  }

  function removeFolder(id: string) {
    setFolders((prev) => prev.filter((folder) => folder.id !== id));
    setRemovedIds((prev) => [...prev, id]);
  }

  return (
    <FolderContext value={{ folders, addFolder, renameFolder, removeFolder, removedIds }}>
      {children}
    </FolderContext>
  );
}

export function useFolders() {
  const context = useContext(FolderContext);
  if (!context) throw new Error("useFolders는 FolderProvider 안에서만 사용할 수 있습니다.");
  return context;
}

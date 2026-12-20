"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { folders as initialFolders, type Folder } from "@/lib/links";

type FolderContextValue = {
  folders: Folder[];
  addFolder: (name: string) => void;
};

const FolderContext = createContext<FolderContextValue | null>(null);

// 아직 저장소가 없어서, 추가한 폴더는 새로고침하면 사라짐
export default function FolderProvider({ children }: { children: ReactNode }) {
  const [folders, setFolders] = useState(initialFolders);

  function addFolder(name: string) {
    setFolders((prev) => [...prev, { id: String(Date.now()), name }]);
  }

  return <FolderContext value={{ folders, addFolder }}>{children}</FolderContext>;
}

export function useFolders() {
  const context = useContext(FolderContext);
  if (!context) throw new Error("useFolders는 FolderProvider 안에서만 사용할 수 있습니다.");
  return context;
}

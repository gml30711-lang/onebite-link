"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { Folder } from "@/lib/links";
import { createClient } from "@/utils/supabase/client";

type FolderContextValue = {
  folders: Folder[];
  /** 저장된 폴더를 불러오는 상태 */
  status: "loading" | "ready" | "error";
  /** 저장에 실패하면 에러를 던짐 */
  addFolder: (name: string) => Promise<void>;
  /** 폴더를 저장하는 중 */
  isAdding: boolean;
  /** 저장에 실패하면 에러를 던짐 */
  renameFolder: (id: string, name: string) => Promise<void>;
  /** 삭제에 실패하면 에러를 던짐 */
  removeFolder: (id: string) => Promise<void>;
  /** 삭제한 폴더 id. 처음부터 없던 주소와 구분하는 데 사용 */
  removedIds: string[];
};

const FolderContext = createContext<FolderContextValue | null>(null);

/** DB의 숫자 id를 화면에서 쓰는 문자열 id로 변환 */
function toFolder(row: { id: number; name: string }): Folder {
  return { id: String(row.id), name: row.name };
}

export default function FolderProvider({ children }: { children: ReactNode }) {
  const [folders, setFolders] = useState<Folder[]>([]);
  const [status, setStatus] = useState<FolderContextValue["status"]>("loading");
  const [isAdding, setIsAdding] = useState(false);
  /** 화면이 다시 그려지기 전에 들어오는 중복 요청까지 막음 */
  const addingRef = useRef(false);
  const [removedIds, setRemovedIds] = useState<string[]>([]);

  useEffect(() => {
    let ignore = false;

    async function loadFolders() {
      const { data, error } = await createClient().from("folders").select("id, name").order("id");
      if (ignore) return;
      if (error) {
        console.error(error);
        setStatus("error");
        return;
      }
      setFolders(data.map(toFolder));
      setStatus("ready");
    }

    loadFolders();
    return () => {
      ignore = true;
    };
  }, []);

  async function addFolder(name: string) {
    if (addingRef.current) return;
    addingRef.current = true;
    setIsAdding(true);
    try {
      const { data, error } = await createClient()
        .from("folders")
        .insert({ name })
        .select("id, name")
        .single();
      if (error) throw error;
      setFolders((prev) => [...prev, toFolder(data)]);
    } finally {
      addingRef.current = false;
      setIsAdding(false);
    }
  }

  async function renameFolder(id: string, name: string) {
    // 수정된 행이 없으면 single()이 에러를 반환
    const { data, error } = await createClient()
      .from("folders")
      .update({ name })
      .eq("id", Number(id))
      .select("id, name")
      .single();
    if (error) throw error;
    const renamed = toFolder(data);
    setFolders((prev) => prev.map((folder) => (folder.id === id ? renamed : folder)));
  }

  async function removeFolder(id: string) {
    const { error } = await createClient().from("folders").delete().eq("id", Number(id));
    if (error) throw error;
    setFolders((prev) => prev.filter((folder) => folder.id !== id));
    setRemovedIds((prev) => [...prev, id]);
  }

  return (
    <FolderContext
      value={{ folders, status, addFolder, isAdding, renameFolder, removeFolder, removedIds }}
    >
      {children}
    </FolderContext>
  );
}

export function useFolders() {
  const context = useContext(FolderContext);
  if (!context) throw new Error("useFolders는 FolderProvider 안에서만 사용할 수 있습니다.");
  return context;
}

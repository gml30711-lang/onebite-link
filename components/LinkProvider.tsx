"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { LinkItem } from "@/lib/links";
import { createClient } from "@/utils/supabase/client";

type LinkChanges = Pick<LinkItem, "folderId" | "title" | "description">;

type LinkContextValue = {
  links: LinkItem[];
  /** 저장된 링크를 불러오는 상태 */
  status: "loading" | "ready" | "error";
  /** 저장에 실패하면 에러를 던짐 */
  addLink: (link: Omit<LinkItem, "id">) => Promise<void>;
  /** 저장에 실패하면 에러를 던짐 */
  updateLink: (id: string, changes: LinkChanges) => Promise<void>;
  /** 삭제에 실패하면 에러를 던짐 */
  removeLink: (id: string) => Promise<void>;
};

const LinkContext = createContext<LinkContextValue | null>(null);

const COLUMNS = "id, url, title, description, thumbnail_url, folder_id";

type LinkRow = {
  id: number;
  url: string;
  title: string | null;
  description: string | null;
  thumbnail_url: string | null;
  folder_id: number | null;
};

/** DB의 행을 화면에서 쓰는 형태로 변환 */
function toLink(row: LinkRow): LinkItem {
  return {
    id: String(row.id),
    // 폴더가 없는 링크는 빈 문자열
    folderId: row.folder_id === null ? "" : String(row.folder_id),
    url: row.url,
    title: row.title || row.url,
    description: row.description ?? "",
    thumbnail: row.thumbnail_url ?? "",
  };
}

export default function LinkProvider({ children }: { children: ReactNode }) {
  const [links, setLinks] = useState<LinkItem[]>([]);
  const [status, setStatus] = useState<LinkContextValue["status"]>("loading");

  useEffect(() => {
    let ignore = false;

    async function loadLinks() {
      // 최근에 추가한 링크가 앞에 오도록 정렬
      const { data, error } = await createClient()
        .from("links")
        .select(COLUMNS)
        .order("id", { ascending: false });
      if (ignore) return;
      if (error) {
        console.error(error);
        setStatus("error");
        return;
      }
      const loaded = data.map(toLink);
      // 불러오는 동안 추가한 링크가 사라지지 않도록 합침
      setLinks((prev) => [
        ...prev.filter((link) => !loaded.some((other) => other.id === link.id)),
        ...loaded,
      ]);
      setStatus("ready");
    }

    loadLinks();
    return () => {
      ignore = true;
    };
  }, []);

  async function addLink(link: Omit<LinkItem, "id">) {
    const { data, error } = await createClient()
      .from("links")
      .insert({
        url: link.url,
        title: link.title,
        description: link.description || null,
        thumbnail_url: link.thumbnail || null,
        folder_id: Number(link.folderId),
      })
      .select(COLUMNS)
      .single();
    if (error) throw error;
    // 새 링크가 목록 맨 앞에 보이도록 추가
    setLinks((prev) => [toLink(data), ...prev]);
  }

  async function updateLink(id: string, changes: LinkChanges) {
    // 수정된 행이 없으면 single()이 에러를 반환
    const { data, error } = await createClient()
      .from("links")
      .update({
        folder_id: Number(changes.folderId),
        title: changes.title,
        description: changes.description || null,
      })
      .eq("id", Number(id))
      .select(COLUMNS)
      .single();
    if (error) throw error;
    const updated = toLink(data);
    setLinks((prev) => prev.map((link) => (link.id === id ? updated : link)));
  }

  async function removeLink(id: string) {
    const { error } = await createClient().from("links").delete().eq("id", Number(id));
    if (error) throw error;
    setLinks((prev) => prev.filter((link) => link.id !== id));
  }

  return <LinkContext value={{ links, status, addLink, updateLink, removeLink }}>{children}</LinkContext>;
}

export function useLinks() {
  const context = useContext(LinkContext);
  if (!context) throw new Error("useLinks는 LinkProvider 안에서만 사용할 수 있습니다.");
  return context;
}

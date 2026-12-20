"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { links as initialLinks, type LinkItem } from "@/lib/links";

type LinkContextValue = {
  links: LinkItem[];
  addLink: (link: Omit<LinkItem, "id">) => void;
  updateLink: (id: string, changes: Partial<Omit<LinkItem, "id">>) => void;
  removeLink: (id: string) => void;
};

const LinkContext = createContext<LinkContextValue | null>(null);

// 아직 저장소가 없어서, 추가, 수정, 삭제한 내용은 새로고침하면 사라짐
export default function LinkProvider({ children }: { children: ReactNode }) {
  const [links, setLinks] = useState(initialLinks);

  function addLink(link: Omit<LinkItem, "id">) {
    // 새 링크가 목록 맨 앞에 보이도록 추가
    setLinks((prev) => [{ ...link, id: crypto.randomUUID() }, ...prev]);
  }

  function updateLink(id: string, changes: Partial<Omit<LinkItem, "id">>) {
    setLinks((prev) => prev.map((link) => (link.id === id ? { ...link, ...changes } : link)));
  }

  function removeLink(id: string) {
    setLinks((prev) => prev.filter((link) => link.id !== id));
  }

  return <LinkContext value={{ links, addLink, updateLink, removeLink }}>{children}</LinkContext>;
}

export function useLinks() {
  const context = useContext(LinkContext);
  if (!context) throw new Error("useLinks는 LinkProvider 안에서만 사용할 수 있습니다.");
  return context;
}

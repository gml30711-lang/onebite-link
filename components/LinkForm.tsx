"use client";

import { useLayoutEffect, useState, type SubmitEvent } from "react";
import FolderSelect from "@/components/FolderSelect";
import { folders } from "@/lib/links";

export default function LinkForm() {
  const [url, setUrl] = useState("");
  const [folderId, setFolderId] = useState("");

  // 페이지를 벗어나도 상태가 유지되므로, 저장하지 않은 입력값은 비움
  useLayoutEffect(
    () => () => {
      setUrl("");
      setFolderId("");
    },
    [],
  );

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    // UI만 구현한 상태라 저장 동작은 아직 없음
    event.preventDefault();
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-xl flex-col gap-3">
      <input
        type="url"
        required
        aria-label="링크 주소"
        placeholder="https://example.com"
        value={url}
        onChange={(event) => setUrl(event.target.value)}
        className="rounded-lg border border-foreground/20 bg-transparent px-3 py-2"
      />
      <FolderSelect folders={folders} value={folderId} onChange={setFolderId} />
      <button
        type="submit"
        disabled={url.trim() === "" || folderId === ""}
        className="self-end rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background enabled:cursor-pointer enabled:hover:opacity-80 disabled:opacity-40"
      >
        저장
      </button>
    </form>
  );
}

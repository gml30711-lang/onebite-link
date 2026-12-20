"use client";

import { useLayoutEffect, useState, type SubmitEvent } from "react";
import { useFolders } from "@/components/FolderProvider";
import FolderSelect from "@/components/FolderSelect";

export default function LinkForm() {
  const { folders } = useFolders();
  const [url, setUrl] = useState("");
  const [selectedId, setFolderId] = useState("");
  // 고른 폴더가 삭제되면 선택을 해제
  const folderId = folders.some((folder) => folder.id === selectedId) ? selectedId : "";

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
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <input
        type="url"
        required
        aria-label="링크 주소"
        placeholder="https://example.com"
        value={url}
        onChange={(event) => setUrl(event.target.value)}
        className="field"
      />
      <FolderSelect folders={folders} value={folderId} onChange={setFolderId} />
      <button
        type="submit"
        disabled={url.trim() === "" || folderId === ""}
        className="btn-primary mt-3 px-5 py-3 text-base"
      >
        저장
      </button>
    </form>
  );
}

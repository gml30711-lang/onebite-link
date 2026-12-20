"use client";

import { useRouter } from "next/navigation";
import { useLayoutEffect, useRef, useState, type SubmitEvent } from "react";
import { useFolders } from "@/components/FolderProvider";
import FolderSelect from "@/components/FolderSelect";
import { useLinks } from "@/components/LinkProvider";
import type { OpenGraph } from "@/lib/og";

/** 오픈 그래프 정보를 가져옴. 실패해도 링크는 저장할 수 있도록 null 반환 */
async function fetchOpenGraph(url: string): Promise<OpenGraph | null> {
  try {
    const response = await fetch(`/api/og?url=${encodeURIComponent(url)}`);
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
}

export default function LinkForm() {
  const { folders } = useFolders();
  const { addLink } = useLinks();
  const router = useRouter();
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  /** 페이지를 벗어날 때마다 증가. 저장 중에 벗어났는지 확인하는 데 사용 */
  const leaveCount = useRef(0);
  /** 화면이 다시 그려지기 전에 들어오는 중복 요청까지 막음 */
  const savingRef = useRef(false);
  const [selectedId, setFolderId] = useState("");
  // 고른 폴더가 삭제되면 선택을 해제
  const folderId = folders.some((folder) => folder.id === selectedId) ? selectedId : "";

  // 페이지를 벗어나도 상태가 유지되므로, 저장하지 않은 입력값은 비움
  useLayoutEffect(
    () => () => {
      leaveCount.current += 1;
      setUrl("");
      setFolderId("");
      setError("");
    },
    [],
  );

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (savingRef.current) return;

    const target = new URL(url.trim());
    if (target.protocol !== "http:" && target.protocol !== "https:") {
      setError("http 또는 https 주소를 입력해 주세요.");
      return;
    }

    savingRef.current = true;
    setSaving(true);
    setError("");
    const startedAt = leaveCount.current;
    try {
      const info = await fetchOpenGraph(target.href);
      await addLink({
        folderId,
        url: target.href,
        title: info?.title || target.hostname.replace(/^www\./, ""),
        description: info?.description ?? "",
        thumbnail: info?.thumbnail ?? "",
      });
      // 기다리는 동안 다른 페이지로 이동했다면 그대로 둠
      if (leaveCount.current === startedAt) router.push(`/folder/${folderId}`);
    } catch (error) {
      console.error(error);
      if (leaveCount.current === startedAt) {
        setError("저장하지 못했습니다. 다시 시도해 주세요.");
      }
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <input
        type="url"
        required
        aria-label="링크 주소"
        placeholder="https://example.com"
        value={url}
        onChange={(event) => {
          setUrl(event.target.value);
          setError("");
        }}
        aria-invalid={error !== ""}
        className="field"
      />
      {error && (
        <p role="alert" className="text-[13px] text-[var(--error)]">
          {error}
        </p>
      )}
      <FolderSelect folders={folders} value={folderId} onChange={setFolderId} />
      <button
        type="submit"
        disabled={saving || url.trim() === "" || folderId === ""}
        className="btn-primary mt-3 px-5 py-3 text-base"
      >
        {saving ? "저장 중..." : "저장"}
      </button>
    </form>
  );
}

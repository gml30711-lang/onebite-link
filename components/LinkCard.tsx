"use client";

import { useState } from "react";
import DeleteLinkModal from "@/components/DeleteLinkModal";
import EditLinkModal from "@/components/EditLinkModal";
import { useLinks } from "@/components/LinkProvider";
import LinkThumbnail from "@/components/LinkThumbnail";
import PencilIcon from "@/components/PencilIcon";
import TrashIcon from "@/components/TrashIcon";
import type { LinkItem } from "@/lib/links";

export default function LinkCard({ link }: { link: LinkItem }) {
  const { updateLink, removeLink } = useLinks();
  const [editing, setEditing] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const host = new URL(link.url).hostname.replace(/^www\./, "");

  // 링크 안에는 버튼을 넣을 수 없어서, 수정, 삭제 버튼은 링크 바깥에 겹쳐 놓음
  return (
    <div className="link-card relative h-full">
      <a
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        className="card-hover flex h-full flex-col overflow-hidden rounded-xl border border-[var(--border)]"
      >
        <LinkThumbnail key={link.thumbnail} src={link.thumbnail} fallback={host[0]} />
        <div className="flex flex-1 flex-col gap-2 p-4">
          <h2 className="truncate text-lg font-bold leading-snug">{link.title}</h2>
          <p className="line-clamp-2 text-sm text-[var(--text-sub)]">{link.description}</p>
          <span className="mt-auto max-w-full self-start truncate rounded-md bg-[var(--hover-bg)] px-2 py-1 text-[13px] leading-snug text-[var(--accent)]">
            {host}
          </span>
        </div>
      </a>
      <div className="row-actions absolute top-2 right-2 flex gap-1">
        <button
          type="button"
          aria-label={`${link.title} 링크 수정`}
          onClick={() => setEditing(true)}
          className="edit-button flex rounded-lg border border-[var(--border)] bg-[var(--card)] p-2"
        >
          <PencilIcon />
        </button>
        <button
          type="button"
          aria-label={`${link.title} 링크 삭제`}
          onClick={() => setConfirming(true)}
          className="delete-button flex rounded-lg border border-[var(--border)] bg-[var(--card)] p-2"
        >
          <TrashIcon />
        </button>
      </div>
      {editing && (
        <EditLinkModal
          link={link}
          onSave={(changes) => updateLink(link.id, changes)}
          onClose={() => setEditing(false)}
        />
      )}
      {confirming && (
        <DeleteLinkModal
          link={link}
          onConfirm={() => removeLink(link.id)}
          onClose={() => setConfirming(false)}
        />
      )}
    </div>
  );
}

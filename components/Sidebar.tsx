"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import DeleteFolderModal from "@/components/DeleteFolderModal";
import FolderNameModal from "@/components/FolderNameModal";
import { useFolders } from "@/components/FolderProvider";
import LogoutButton from "@/components/LogoutButton";
import PencilIcon from "@/components/PencilIcon";
import TrashIcon from "@/components/TrashIcon";
import type { Folder } from "@/lib/links";

type SidebarNavProps = {
  /** 현재 주소. 아직 알 수 없으면 null */
  currentPath: string | null;
};

export function SidebarNav({ currentPath }: SidebarNavProps) {
  const { folders, status, renameFolder, removeFolder } = useFolders();
  const router = useRouter();
  /** 이름을 수정 중인 폴더 */
  const [editing, setEditing] = useState<Folder | null>(null);
  /** 삭제 확인 중인 폴더 */
  const [target, setTarget] = useState<Folder | null>(null);

  const items = [
    { href: "/", name: "All", folder: null },
    ...folders.map((folder) => ({ href: `/folder/${folder.id}`, name: folder.name, folder })),
  ];

  async function handleDelete(folder: Folder) {
    await removeFolder(folder.id);
    // 보고 있던 폴더를 삭제하면 전체 목록으로 이동
    // 삭제를 기다리는 동안 주소가 바뀔 수 있어 지금 주소를 확인
    if (window.location.pathname === `/folder/${folder.id}`) router.replace("/");
  }

  return (
    <aside className="flex shrink-0 flex-col gap-2 border-b border-[var(--border)] px-4 py-3 md:sticky md:top-[53px] md:h-[calc(100dvh-53px)] md:w-44 md:self-start md:border-r md:border-b-0 md:pt-8">
      {/* 넓은 화면에서는 사이드바를 화면 높이에 고정하고 폴더 목록만 스크롤해, 로그아웃이 항상 보이게 함 */}
      <nav aria-label="폴더" className="md:-mx-1 md:min-h-0 md:flex-1 md:overflow-y-auto md:p-1">
        <ul className="flex gap-1 overflow-x-auto md:flex-col">
          {items.map(({ href, name, folder }) => (
            <li key={href} className="folder-row relative shrink-0">
              <Link
                href={href}
                aria-current={href === currentPath ? "page" : undefined}
                className={`nav-item block max-w-48 truncate rounded-lg py-2 pl-3 text-[15px] aria-[current=page]:font-bold ${folder ? "pr-16" : "pr-3"}`}
              >
                {name}
              </Link>
              {folder && (
                <div className="row-actions absolute top-1/2 right-1 flex -translate-y-1/2">
                  <button
                    type="button"
                    aria-label={`${name} 폴더 수정`}
                    onClick={() => setEditing(folder)}
                    className="edit-button rounded-md p-1.5"
                  >
                    <PencilIcon />
                  </button>
                  <button
                    type="button"
                    aria-label={`${name} 폴더 삭제`}
                    onClick={() => setTarget(folder)}
                    className="delete-button rounded-md p-1.5"
                  >
                    <TrashIcon />
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
        {status === "error" && (
          <p role="alert" className="mt-2 px-3 text-[13px] text-[var(--error)]">
            폴더를 불러오지 못했습니다.
          </p>
        )}
      </nav>
      <LogoutButton />
      <Link href="/privacy" className="logo-link px-3 text-[13px] text-[var(--text-sub)]">
        개인정보 처리방침
      </Link>
      {editing && (
        <FolderNameModal
          title="폴더 이름 수정"
          folder={editing}
          onSave={(name) => renameFolder(editing.id, name)}
          onClose={() => setEditing(null)}
        />
      )}
      {target && (
        <DeleteFolderModal
          folder={target}
          onConfirm={() => handleDelete(target)}
          onClose={() => setTarget(null)}
        />
      )}
    </aside>
  );
}

export default function Sidebar() {
  return <SidebarNav currentPath={usePathname()} />;
}

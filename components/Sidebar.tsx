"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Folder } from "@/lib/links";

type SidebarNavProps = {
  folders: Folder[];
  /** 현재 주소. 아직 알 수 없으면 null */
  currentPath: string | null;
};

export function SidebarNav({ folders, currentPath }: SidebarNavProps) {
  const items = [
    { href: "/", name: "All" },
    ...folders.map((folder) => ({ href: `/folder/${folder.id}`, name: folder.name })),
  ];

  return (
    <aside className="shrink-0 border-b border-foreground/10 p-4 md:w-56 md:border-r md:border-b-0">
      <nav aria-label="폴더">
        <ul className="flex gap-1 overflow-x-auto md:flex-col">
          {items.map((item) => (
            <li key={item.href} className="shrink-0">
              <Link
                href={item.href}
                aria-current={item.href === currentPath ? "page" : undefined}
                className="block rounded-lg px-3 py-2 text-sm hover:bg-foreground/5 aria-[current=page]:bg-foreground/10 aria-[current=page]:font-semibold"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

export default function Sidebar({ folders }: { folders: Folder[] }) {
  return <SidebarNav folders={folders} currentPath={usePathname()} />;
}

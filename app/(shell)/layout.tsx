import { Suspense, type ReactNode } from "react";
import Header from "@/components/Header";
import Sidebar, { SidebarNav } from "@/components/Sidebar";
import { folders } from "@/lib/links";

export default function ShellLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col">
      <Header />
      <div className="flex flex-1 flex-col md:flex-row">
        {/* 미리 만들어두지 않은 주소에서는 현재 경로를 요청 시점에야 알 수 있음 */}
        <Suspense fallback={<SidebarNav folders={folders} currentPath={null} />}>
          <Sidebar folders={folders} />
        </Suspense>
        <main className="min-w-0 flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}

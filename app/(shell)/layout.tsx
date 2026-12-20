import { Suspense, type ReactNode } from "react";
import AuthProvider from "@/components/AuthProvider";
import FolderProvider from "@/components/FolderProvider";
import Header from "@/components/Header";
import LinkProvider from "@/components/LinkProvider";
import Sidebar, { SidebarNav } from "@/components/Sidebar";

export default function ShellLayout({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <FolderProvider>
        <LinkProvider>
          <div className="flex flex-1 flex-col">
            <Header />
            <div className="mx-auto flex w-full max-w-[848px] flex-1 flex-col md:flex-row">
              {/* 미리 만들어두지 않은 주소에서는 현재 경로를 요청 시점에야 알 수 있음 */}
              <Suspense fallback={<SidebarNav currentPath={null} />}>
                <Sidebar />
              </Suspense>
              <main className="min-w-0 max-w-[672px] flex-1 px-4 pt-8 pb-12">{children}</main>
            </div>
          </div>
        </LinkProvider>
      </FolderProvider>
    </AuthProvider>
  );
}

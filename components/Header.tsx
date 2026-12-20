import Link from "next/link";
import NewFolderButton from "@/components/NewFolderButton";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto flex h-[52px] w-full max-w-[848px] items-center justify-between px-4">
        <Link href="/" className="logo-link text-lg font-bold">
          한입 <span className="text-[var(--accent)]">링크</span>
        </Link>
        <div className="flex items-center gap-2">
          <NewFolderButton />
          <Link href="/new" className="btn-primary px-3.5 py-1.5 text-sm">
            + 링크 추가
          </Link>
        </div>
      </div>
    </header>
  );
}

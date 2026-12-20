import Link from "next/link";

export default function Header() {
  return (
    <header className="flex items-center justify-between border-b border-foreground/10 px-6 py-4">
      <Link href="/" className="text-xl font-bold">
        한입 링크
      </Link>
      <Link
        href="/new"
        className="rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background hover:opacity-80"
      >
        + Add Link
      </Link>
    </header>
  );
}

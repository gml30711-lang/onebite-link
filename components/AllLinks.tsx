"use client";

import LinkGrid from "@/components/LinkGrid";
import { useLinks } from "@/components/LinkProvider";

export default function AllLinks() {
  const { links, status } = useLinks();
  return <LinkGrid links={links} status={status} />;
}

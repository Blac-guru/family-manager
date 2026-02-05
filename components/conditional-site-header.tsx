"use client";

import { usePathname } from "next/navigation";
import SiteHeader from "@/components/site-header";

export default function ConditionalSiteHeader() {
  const pathname = usePathname();
  const isMemberPage = pathname.startsWith("/member");

  if (isMemberPage) {
    return null;
  }

  return <SiteHeader />;
}

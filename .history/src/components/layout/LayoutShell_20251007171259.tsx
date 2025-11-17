"use client";

import { SiteHeader } from "../site-header";
import { SiteFooter } from "../site-footer";
import { usePathname } from "next/navigation";
import { KeepAlive, AliveScope } from "react-activation";

export default function LayoutShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  return (
    <>
      <SiteHeader />
      <AliveScope>
        {pathname === "/" ? (
          <KeepAlive id="home">{children}</KeepAlive>
        ) : (
          children
        )}
      </AliveScope>

      <SiteFooter />
    </>
  );
}

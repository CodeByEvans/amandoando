"use client";
import { useAnimation } from "@/src/contexts/animation-context";
import { SiteHeader } from "../site-header";
import { SiteFooter } from "../site-footer";

export default function LayoutShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const { animationDone } = useAnimation();

  if (!animationDone) return null;

  return (
    <>
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  );
}

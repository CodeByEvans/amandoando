"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function LoadingLayout({
  productsAreFetched,
}: {
  productsAreFetched: boolean;
}) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
      <Image
        src="/images/logo.jpg"
        alt="Logo"
        width={150}
        height={150}
        className={`w-36 h-36  ${
          productsAreFetched ? "animate-fadeOut" : "animate-fallAndBreathe"
        }`}
      />
    </div>
  );
}

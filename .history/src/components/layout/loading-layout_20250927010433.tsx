"use client";

import Image from "next/image";

export default function LoadingLayout() {
  return (
    <div className="flex items-center justify-center h-screen bg-white">
      <Image
        src={"/images/logo.jpg"}
        alt="Logo"
        width={150}
        height={150}
        className="w-36 h-36 animate-fallBounce animate-breathing"
      />
    </div>
  );
}

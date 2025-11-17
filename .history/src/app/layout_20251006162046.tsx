import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";
import { useGlobalLoading } from "../hooks/useGlobalLanding";
import LoadingLayout from "../components/Layout/loading-layout";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Amando - Papelería Cristiana",
  description: "Papelería cristiana que inspira tu fe y creatividad cada día",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const isLoading = useGlobalLoading();
  return (
    <html lang="es">
      <body className={inter.className}>
        <Providers>
          <SiteHeader />
          {isLoading ? <LoadingLayout productsAreFetched /> : children}
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}

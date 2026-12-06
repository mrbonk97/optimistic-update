import "./globals.css";
import type { Metadata } from "next";
import { notoSansKr } from "@/lib/fonts";
import { Toaster } from "@/components/ui/toast";
import { TanstackProvider } from "@/lib/tanstack-provider";

export const metadata: Metadata = {
  title: "낙관적 업데이트",
  description: "낙관적 업데이트 실습",
  openGraph: { images: ["/og-image.jpg"] },
  twitter: { images: ["/og-image.jpg"] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${notoSansKr.className}`}>
      <body>
        <Toaster />
        <TanstackProvider>{children}</TanstackProvider>
      </body>
    </html>
  );
}

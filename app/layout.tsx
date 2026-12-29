import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MotionProvider } from "@/components/MotionProvider";
import { PageTransition } from "@/components/PageTransition";

export const metadata: Metadata = {
  title: {
    default: "Артём / JonnyDev — портфолио разработчика интерфейсов",
    template: "%s — JonnyDev",
  },
  description:
    "Портфолио Артёма (JonnyDev): интерфейсы на Vue 3, TypeScript и CEF, публичные кейсы на React и TypeScript и обезличенные коммерческие кейсы Commercial / NDA.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru" className="h-full">
      <body className="flex min-h-full flex-col bg-bg text-ink">
        <MotionProvider>
          <SiteHeader />
          <div className="flex-1">
            <PageTransition>{children}</PageTransition>
          </div>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}

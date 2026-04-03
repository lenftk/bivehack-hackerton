// src/app/layout.tsx
"use client";

import { useEffect } from "react";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import { useAppStore } from "@/store/useAppStore";
import { ThemeProvider } from "next-themes";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const initializeDb = useAppStore((state) => state.initializeDb);

  useEffect(() => {
    initializeDb();
  }, [initializeDb]);

  // RootLayout은 반드시 <html>과 <body>를 항상 반환해야 합니다!
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className={`${inter.className} bg-gray-50 dark:bg-gray-950 transition-colors duration-300 min-h-screen flex flex-col`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Header />
          <main className="flex-1 container mx-auto px-4 md:px-6 py-8">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
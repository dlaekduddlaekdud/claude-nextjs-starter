import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { RightPanel } from "@/components/layout/RightPanel";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const geistSans = Geist({ variable: "--font-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Claude Next.js Starterkit",
  description: "Next.js 15 + TypeScript + TailwindCSS v4 + shadcn/ui 스타터킷",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="flex h-screen w-full overflow-hidden">
            <aside className="hidden lg:flex w-64 shrink-0 bg-sidebar text-sidebar-foreground border-r border-white/10 flex-col">
              <Sidebar />
            </aside>
            <main className="flex-1 flex flex-col overflow-hidden bg-background">
              <Header />
              <div className="flex-1 overflow-y-auto p-6">
                {children}
                <Footer />
              </div>
            </main>
            <aside className="hidden xl:flex w-64 shrink-0 bg-panel text-panel-foreground border-l border-white/10 flex-col">
              <RightPanel />
            </aside>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

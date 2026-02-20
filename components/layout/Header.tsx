import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { MobileSidebar } from "@/components/layout/MobileSidebar";

export function Header() {
  return (
    <header className="h-14 px-4 lg:px-6 border-b border-border flex items-center justify-between shrink-0">
      <div className="flex items-center gap-3">
        {/* 모바일에서만 표시되는 햄버거 메뉴 */}
        <MobileSidebar />
        <h2 className="text-sm font-medium text-foreground">Claude Next.js Starterkit</h2>
        <Badge variant="secondary" className="hidden sm:inline-flex">
          v1.0.0
        </Badge>
      </div>
      <div className="flex items-center gap-2">
        <div className="hidden md:flex items-center gap-2">
          <Badge variant="outline">Next.js 15</Badge>
          <Badge variant="outline">React 19</Badge>
          <Badge variant="outline">Tailwind v4</Badge>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}

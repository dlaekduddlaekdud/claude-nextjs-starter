import Link from "next/link";
import { Home, Settings, FileText, Package } from "lucide-react";
import type { NavItem } from "@/types";

const navItems: NavItem[] = [
  { label: "홈", href: "/", icon: "home" },
  { label: "문서", href: "/docs", icon: "file-text" },
  { label: "컴포넌트", href: "/components", icon: "package" },
  { label: "설정", href: "/settings", icon: "settings" },
];

const iconMap: Record<string, React.ReactNode> = {
  home: <Home size={16} />,
  "file-text": <FileText size={16} />,
  package: <Package size={16} />,
  settings: <Settings size={16} />,
};

// MobileSidebar에서도 재사용할 수 있도록 콘텐츠를 분리
export function SidebarContent() {
  return (
    <div className="flex flex-col h-full">
      {/* 로고 */}
      <div className="px-4 py-5 border-b border-white/10">
        <h1 className="text-sm font-semibold tracking-wider text-sidebar-foreground/60 uppercase">
          Starterkit
        </h1>
      </div>

      {/* 네비게이션 */}
      <nav className="flex-1 px-2 py-4 space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center gap-3 px-3 py-2 text-sm rounded-md text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-white/10 transition-colors"
          >
            {item.icon && iconMap[item.icon]}
            {item.label}
          </Link>
        ))}
      </nav>

      {/* 하단 정보 */}
      <div className="px-4 py-4 border-t border-white/10">
        <p className="text-xs text-sidebar-foreground/40">Next.js 15 + React 19</p>
      </div>
    </div>
  );
}

export function Sidebar() {
  return <SidebarContent />;
}

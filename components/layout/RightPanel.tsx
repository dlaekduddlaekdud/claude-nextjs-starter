import { Separator } from "@/components/ui/separator";

const stackItems = [
  { name: "Next.js", version: "15.x", desc: "App Router + Turbopack" },
  { name: "React", version: "19.x", desc: "Server Components" },
  { name: "TypeScript", version: "5.x", desc: "strict 모드" },
  { name: "TailwindCSS", version: "4.x", desc: "CSS-native 설정" },
  { name: "shadcn/ui", version: "latest", desc: "new-york 스타일" },
];

export function RightPanel() {
  return (
    <div className="flex flex-col h-full">
      {/* 헤더 */}
      <div className="px-4 py-5 border-b border-white/10">
        <h3 className="text-sm font-semibold text-panel-foreground/60 uppercase tracking-wider">
          기술 스택
        </h3>
      </div>

      {/* 스택 목록 */}
      <div className="flex-1 px-4 py-4 space-y-3 overflow-y-auto">
        {stackItems.map((item, index) => (
          <div key={item.name}>
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-panel-foreground">{item.name}</span>
                <span className="text-xs text-panel-foreground/50 font-mono">{item.version}</span>
              </div>
              <p className="text-xs text-panel-foreground/50">{item.desc}</p>
            </div>
            {index < stackItems.length - 1 && (
              <Separator className="mt-3 bg-white/10" />
            )}
          </div>
        ))}
      </div>

      {/* 하단 */}
      <div className="px-4 py-4 border-t border-white/10">
        <p className="text-xs text-panel-foreground/40">프로덕션 레디 스타터킷</p>
      </div>
    </div>
  );
}

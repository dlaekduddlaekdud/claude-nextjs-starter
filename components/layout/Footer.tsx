export function Footer() {
  return (
    <footer className="mt-auto pt-8 pb-4 border-t border-border">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
        <p>© 2026 Claude Next.js Starterkit. MIT License.</p>
        <div className="flex items-center gap-4">
          <span>Next.js 15</span>
          <span>·</span>
          <span>React 19</span>
          <span>·</span>
          <span>TailwindCSS v4</span>
          <span>·</span>
          <span>shadcn/ui</span>
        </div>
      </div>
    </footer>
  );
}

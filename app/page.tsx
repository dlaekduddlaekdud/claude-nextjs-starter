import Link from "next/link";
import { ArrowRight, Github, Zap, Palette, Component, Shield, Sun, Layout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const features = [
  {
    icon: <Zap size={20} />,
    title: "Next.js 15 App Router",
    description: "React Server Components, Streaming, Turbopack 기본 적용으로 빠른 개발 경험",
  },
  {
    icon: <Palette size={20} />,
    title: "TailwindCSS v4",
    description: "tailwind.config 없는 CSS-native 설정 방식, @theme inline으로 변수 관리",
  },
  {
    icon: <Component size={20} />,
    title: "shadcn/ui",
    description: "new-york 스타일, Tailwind v4 + React 19 완전 대응 컴포넌트 라이브러리",
  },
  {
    icon: <Shield size={20} />,
    title: "TypeScript strict",
    description: "any 금지, 엄격한 타입 체크로 런타임 오류 사전 차단",
  },
  {
    icon: <Sun size={20} />,
    title: "다크모드",
    description: "시스템/라이트/다크 3가지 테마 지원, next-themes 기반 전환",
  },
  {
    icon: <Layout size={20} />,
    title: "반응형 레이아웃",
    description: "모바일부터 데스크탑까지 대응하는 3-column 레이아웃 + 모바일 Sheet 사이드바",
  },
];

export default function Home() {
  return (
    <div className="space-y-16">
      {/* Hero 섹션 */}
      <section className="pt-8 pb-4 space-y-6">
        <div className="space-y-3">
          <Badge variant="secondary" className="text-xs">
            v1.0.0 · Production Ready
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight text-foreground">
            Claude Next.js
            <br />
            <span className="text-muted-foreground">Starterkit</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl">
            Next.js 15 + TypeScript + TailwindCSS v4 + shadcn/ui로 구성된 프로덕션 레디 스타터킷.
            <br />
            복잡한 초기 설정 없이 바로 개발을 시작하세요.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button size="lg" asChild>
            <Link href="/docs">
              시작하기
              <ArrowRight size={16} className="ml-2" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="https://github.com" target="_blank" rel="noopener noreferrer">
              <Github size={16} className="mr-2" />
              GitHub
            </Link>
          </Button>
        </div>
      </section>

      {/* Features 섹션 */}
      <section className="space-y-6">
        <div className="space-y-1">
          <h2 className="text-sm font-semibold text-foreground uppercase tracking-wider">포함된 기능</h2>
          <p className="text-sm text-muted-foreground">프로덕션 개발에 필요한 핵심 기능이 미리 구성되어 있습니다.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="p-5 rounded-lg border border-border bg-card hover:border-primary/30 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className="text-primary mt-0.5">{feature.icon}</div>
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-card-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA 섹션 */}
      <section className="rounded-xl bg-primary p-8 text-center space-y-4">
        <h2 className="text-xl font-bold text-primary-foreground">지금 시작하세요</h2>
        <p className="text-sm text-primary-foreground/70 max-w-md mx-auto">
          스타터킷을 클론하고 바로 개발을 시작할 수 있습니다. 복잡한 설정은 이미 완료되어 있습니다.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button
            size="default"
            variant="secondary"
            asChild
          >
            <Link href="/docs">
              문서 보기
              <ArrowRight size={14} className="ml-2" />
            </Link>
          </Button>
          <Button
            size="default"
            variant="outline"
            className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
            asChild
          >
            <Link href="/components">컴포넌트 둘러보기</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

import * as React from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { GallerySidebar } from "@/components/gallery-sidebar";
import { componentRegistry } from "@/lib/component-registry";
import { useTranslation } from "@/hooks/use-locale";
import { LanguageToggle } from "@/components/language-toggle";
import { Github, ExternalLink } from "lucide-react";

export default function GalleryPage() {
  const t = useTranslation();

  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "4rem",
  } as React.CSSProperties;

  return (
    <SidebarProvider style={style}>
      <div className="flex min-h-screen w-full bg-background selection:bg-primary/10">
        <GallerySidebar />
        
        <div className="flex flex-col flex-1 min-w-0">
          <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-4 border-b border-border/40 bg-background/80 px-6 backdrop-blur-md">
            <SidebarTrigger className="-ml-2 text-muted-foreground hover:text-foreground transition-colors" />
            <div className="flex-1" />
            <div className="flex items-center gap-4">
              <a 
                href="https://github.com/shadcn-ui/ui" 
                target="_blank" 
                rel="noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors p-2"
              >
                <Github className="w-5 h-5" />
                <span className="sr-only">GitHub</span>
              </a>
              <div className="h-4 w-px bg-border"></div>
              <LanguageToggle />
            </div>
          </header>

          <main className="flex-1 overflow-y-auto overflow-x-hidden p-6 md:p-12 lg:p-16">
            <div className="mx-auto max-w-4xl">
              
              {/* Hero Section */}
              <div className="mb-16 md:mb-24 space-y-4">
                <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground">
                  {t("Design System", "设计系统")}
                </h1>
                <p className="text-lg text-muted-foreground max-w-[600px] leading-relaxed">
                  {t(
                    "Beautifully designed components built with Radix UI and Tailwind CSS. Accessible, customizable, and ready for production.",
                    "使用 Radix UI 和 Tailwind CSS 构建的精美组件。无障碍、可定制并可随时投入生产。"
                  )}
                </p>
              </div>

              {/* Component List */}
              <div className="space-y-24 md:space-y-32">
                {componentRegistry.map((comp) => (
                  <section 
                    key={comp.id} 
                    id={comp.id} 
                    className="scroll-mt-24 group"
                  >
                    <div className="mb-6 space-y-2">
                      <div className="flex items-center gap-2">
                        <h2 className="text-2xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
                          {t(comp.nameEn, comp.nameZh)}
                        </h2>
                        <a href={`#${comp.id}`} className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-foreground transition-opacity">
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                      <p className="text-muted-foreground text-sm md:text-base max-w-2xl leading-relaxed">
                        {t(comp.descriptionEn, comp.descriptionZh)}
                      </p>
                    </div>
                    
                    <div className="relative mt-8 rounded-xl border border-border/50 bg-card overflow-hidden transition-all duration-500 hover:shadow-xl hover:shadow-black/5 hover:border-border">
                      {/* Grid background for technical feel */}
                      <div className="absolute inset-0 bg-dot-pattern opacity-30 z-0 pointer-events-none"></div>
                      
                      {/* Top bar of the preview */}
                      <div className="relative z-10 flex h-10 w-full items-center border-b border-border/50 bg-muted/20 px-4">
                        <div className="flex items-center gap-1.5">
                          <div className="h-2.5 w-2.5 rounded-full bg-border/80"></div>
                          <div className="h-2.5 w-2.5 rounded-full bg-border/80"></div>
                          <div className="h-2.5 w-2.5 rounded-full bg-border/80"></div>
                        </div>
                        <div className="absolute left-1/2 -translate-x-1/2 font-mono text-[10px] text-muted-foreground/60 font-medium">
                          preview.tsx
                        </div>
                      </div>
                      
                      {/* Actual Component Preview */}
                      <div className="relative z-10 flex min-h-[300px] w-full items-center justify-center p-8 md:p-12">
                        <div className="w-full flex items-center justify-center">
                          {comp.preview}
                        </div>
                      </div>
                    </div>
                  </section>
                ))}
              </div>
              
              {/* Footer */}
              <footer className="mt-32 pt-8 border-t border-border/40 text-center pb-12">
                <p className="text-sm text-muted-foreground">
                  {t("Built with React & Tailwind CSS.", "使用 React & Tailwind CSS 构建。")}
                </p>
              </footer>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

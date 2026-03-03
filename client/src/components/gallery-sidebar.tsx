import * as React from "react";
import { Layers, Library, Component, Layout } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { useTranslation } from "@/hooks/use-locale";
import { componentRegistry } from "@/lib/component-registry";

export function GallerySidebar() {
  const t = useTranslation();

  const sections = componentRegistry.filter(c => c.category === "section");
  const components = componentRegistry.filter(c => c.category === "component");

  return (
    <Sidebar className="border-r border-border/50 bg-sidebar/50 backdrop-blur-xl">
      <SidebarHeader className="p-4 pt-6">
        <div className="flex items-center gap-2 px-2 text-foreground">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
            <Layers className="h-5 w-5" />
          </div>
          <div className="font-semibold tracking-tight text-lg">
            {t("UI Gallery", "UI 画廊")}
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="px-2">
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
            {t("Sections", "页面板块")}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {sections.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton asChild className="hover-elevate rounded-md transition-all duration-200">
                    <a href={`#${item.id}`} className="text-sm font-medium flex items-center gap-3 py-2">
                      <Layout className="h-4 w-4 text-muted-foreground" />
                      <span>{t(item.nameEn, item.nameZh)}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2 mt-4">
            {t("Components", "基础组件")}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {components.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton asChild className="hover-elevate rounded-md transition-all duration-200">
                    <a href={`#${item.id}`} className="text-sm font-medium flex items-center gap-3 py-2">
                      <Component className="h-4 w-4 text-muted-foreground" />
                      <span>{t(item.nameEn, item.nameZh)}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

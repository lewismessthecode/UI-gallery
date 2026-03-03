import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Slider } from "@/components/ui/slider";
import { BellRing, Check, Play, Search, Menu, User, Github, Twitter, Mail, ArrowRight, Layers } from "lucide-react";

export interface ComponentEntry {
  id: string;
  category: "component" | "section";
  nameEn: string;
  nameZh: string;
  descriptionEn: string;
  descriptionZh: string;
  preview: React.ReactNode;
}

export const componentRegistry: ComponentEntry[] = [
  {
    id: "header",
    category: "section",
    nameEn: "Header",
    nameZh: "导航栏",
    descriptionEn: "A standard navigation header with logo, links, and actions.",
    descriptionZh: "包含 Logo、链接和操作按钮的标准导航栏。",
    preview: (
      <header className="w-full border rounded-lg bg-background p-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-6">
          <div className="font-bold text-xl tracking-tight">LOGO</div>
          <nav className="hidden md:flex items-center gap-4 text-sm font-medium text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Features</a>
            <a href="#" className="hover:text-foreground transition-colors">Pricing</a>
            <a href="#" className="hover:text-foreground transition-colors">About</a>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm">Log in</Button>
          <Button size="sm">Sign up</Button>
          <Button variant="outline" size="icon" className="md:hidden">
            <Menu className="h-4 w-4" />
          </Button>
        </div>
      </header>
    ),
  },
  {
    id: "hero",
    category: "section",
    nameEn: "Hero Section",
    nameZh: "英雄板块",
    descriptionEn: "A high-impact landing page section with a title, description, and primary CTA.",
    descriptionZh: "具有冲击力的落地页板块，包含标题、描述和主要行动按钮。",
    preview: (
      <div className="w-full py-12 px-6 border rounded-lg bg-background text-center space-y-6 shadow-sm overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
        <Badge variant="outline" className="rounded-full px-4">New Release v2.0</Badge>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl max-w-2xl mx-auto">
          Design your next idea <span className="text-primary">faster</span>.
        </h1>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          Beautifully designed components that you can copy and paste into your apps. Accessible. Customizable. Open Source.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Button size="lg" className="h-12 px-8">Get Started</Button>
          <Button variant="outline" size="lg" className="h-12 px-8">View Docs</Button>
        </div>
      </div>
    ),
  },
  {
    id: "sidebar-comp",
    category: "section",
    nameEn: "Sidebar Navigation",
    nameZh: "侧边导航",
    descriptionEn: "A vertical navigation menu for dashboards and complex applications.",
    descriptionZh: "用于仪表板和复杂应用程序的垂直导航菜单。",
    preview: (
      <div className="w-64 border rounded-lg bg-muted/30 p-4 space-y-6 shadow-sm">
        <div className="flex items-center gap-2 px-2">
          <div className="h-6 w-6 bg-primary rounded" />
          <span className="font-bold">Dashboard</span>
        </div>
        <div className="space-y-1">
          <Button variant="secondary" className="w-full justify-start gap-3">
            <Layers className="h-4 w-4" /> Overview
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3">
            <User className="h-4 w-4" /> Profile
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3">
            <BellRing className="h-4 w-4" /> Notifications
          </Button>
        </div>
        <div className="pt-4 border-t">
          <div className="text-xs font-semibold text-muted-foreground px-2 mb-2 uppercase">Settings</div>
          <Button variant="ghost" className="w-full justify-start gap-3 text-sm">Account</Button>
          <Button variant="ghost" className="w-full justify-start gap-3 text-sm">Billing</Button>
        </div>
      </div>
    ),
  },
  {
    id: "footer",
    category: "section",
    nameEn: "Footer",
    nameZh: "页脚",
    descriptionEn: "A comprehensive footer with site links, social icons, and copyright info.",
    descriptionZh: "包含网站链接、社交图标和版权信息的综合页脚。",
    preview: (
      <footer className="w-full border rounded-lg bg-background p-8 grid grid-cols-2 md:grid-cols-4 gap-8 shadow-sm">
        <div className="col-span-2 space-y-4">
          <div className="font-bold text-xl tracking-tight">ACME CORP</div>
          <p className="text-sm text-muted-foreground max-w-xs">
            Making the web beautiful, one component at a time. Join our community of developers.
          </p>
          <div className="flex gap-4">
            <Twitter className="h-4 w-4 text-muted-foreground cursor-pointer hover:text-foreground transition-colors" />
            <Github className="h-4 w-4 text-muted-foreground cursor-pointer hover:text-foreground transition-colors" />
            <Mail className="h-4 w-4 text-muted-foreground cursor-pointer hover:text-foreground transition-colors" />
          </div>
        </div>
        <div className="space-y-4">
          <h4 className="font-semibold text-sm">Product</h4>
          <ul className="text-sm text-muted-foreground space-y-2">
            <li><a href="#" className="hover:underline">Features</a></li>
            <li><a href="#" className="hover:underline">Integrations</a></li>
            <li><a href="#" className="hover:underline">Pricing</a></li>
          </ul>
        </div>
        <div className="space-y-4">
          <h4 className="font-semibold text-sm">Legal</h4>
          <ul className="text-sm text-muted-foreground space-y-2">
            <li><a href="#" className="hover:underline">Privacy</a></li>
            <li><a href="#" className="hover:underline">Terms</a></li>
            <li><a href="#" className="hover:underline">Cookie Policy</a></li>
          </ul>
        </div>
      </footer>
    ),
  },
  {
    id: "button",
    category: "component",
    nameEn: "Button",
    nameZh: "按钮",
    descriptionEn: "Displays a button or a component that looks like a button. Includes variants for different emphasis levels.",
    descriptionZh: "显示一个按钮或看起来像按钮的组件。包含适用于不同强调级别的变体。",
    preview: (
      <div className="flex flex-wrap items-center gap-4">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button size="icon" variant="outline"><Play className="w-4 h-4" /></Button>
      </div>
    ),
  },
  {
    id: "input",
    category: "component",
    nameEn: "Input",
    nameZh: "输入框",
    descriptionEn: "A basic widget for getting the user input. Built with standard HTML semantics.",
    descriptionZh: "获取用户输入的基本小部件。使用标准 HTML 语义构建。",
    preview: (
      <div className="grid w-full max-w-sm items-center gap-1.5">
        <Label htmlFor="email">Email</Label>
        <Input type="email" id="email" placeholder="Email address" className="hover-elevate active-elevate" />
      </div>
    ),
  },
  {
    id: "card",
    category: "component",
    nameEn: "Card",
    nameZh: "卡片",
    descriptionEn: "Displays a card with header, content, and footer. Often used to group related information.",
    descriptionZh: "显示带有页眉、内容和页脚的卡片。常用于对相关信息进行分组。",
    preview: (
      <Card className="w-[350px] shadow-sm">
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>You have 3 unread messages.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="flex items-center space-x-4 rounded-md border p-4">
            <BellRing className="h-5 w-5" />
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium leading-none">Push Notifications</p>
              <p className="text-sm text-muted-foreground">Send to device.</p>
            </div>
            <Switch />
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full">
            <Check className="mr-2 h-4 w-4" /> Mark all as read
          </Button>
        </CardFooter>
      </Card>
    ),
  },
  {
    id: "badge",
    category: "component",
    nameEn: "Badge",
    nameZh: "徽章",
    descriptionEn: "Displays a badge or a component that looks like a badge. Useful for status or tags.",
    descriptionZh: "显示一个徽章或看起来像徽章的组件。适用于状态或标签。",
    preview: (
      <div className="flex flex-wrap items-center gap-4">
        <Badge>Default</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="outline">Outline</Badge>
        <Badge variant="destructive">Destructive</Badge>
      </div>
    ),
  },
  {
    id: "switch",
    category: "component",
    nameEn: "Switch",
    nameZh: "开关",
    descriptionEn: "A control that allows the user to toggle between checked and not checked.",
    descriptionZh: "允许用户在选中和未选中之间切换的控件。",
    preview: (
      <div className="flex items-center space-x-2">
        <Switch id="airplane-mode" />
        <Label htmlFor="airplane-mode">Airplane Mode</Label>
      </div>
    ),
  },
  {
    id: "tabs",
    category: "component",
    nameEn: "Tabs",
    nameZh: "选项卡",
    descriptionEn: "A set of layered sections of content—known as tab panels—that are displayed one at a time.",
    descriptionZh: "一组分层的内容部分（称为选项卡面板），一次显示一个。",
    preview: (
      <Tabs defaultValue="account" className="w-[400px]">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="password">Password</TabsTrigger>
        </TabsList>
        <TabsContent value="account">
          <Card>
            <CardHeader>
              <CardTitle>Account</CardTitle>
              <CardDescription>Make changes to your account here.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="space-y-1">
                <Label htmlFor="name">Name</Label>
                <Input id="name" defaultValue="Pedro Duarte" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="password">
          <Card>
            <CardHeader>
              <CardTitle>Password</CardTitle>
              <CardDescription>Change your password here.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="space-y-1">
                <Label htmlFor="current">Current password</Label>
                <Input id="current" type="password" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    ),
  },
  {
    id: "dialog",
    category: "component",
    nameEn: "Dialog",
    nameZh: "对话框",
    descriptionEn: "A window overlaid on either the primary window or another dialog window, rendering the content underneath inert.",
    descriptionZh: "覆盖在主窗口或另一个对话框窗口上的窗口，使下面的内容处于非活动状态。",
    preview: (
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">Edit Profile</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>
              Make changes to your profile here. Click save when you're done.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name-dlg" className="text-right">Name</Label>
              <Input id="name-dlg" defaultValue="Jane Doe" className="col-span-3" />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    ),
  },
  {
    id: "avatar",
    category: "component",
    nameEn: "Avatar",
    nameZh: "头像",
    descriptionEn: "An image element with a fallback for representing the user.",
    descriptionZh: "带有后备选项的图像元素，用于表示用户。",
    preview: (
      <div className="flex items-center gap-4">
        <Avatar>
          <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback className="bg-primary text-primary-foreground">AI</AvatarFallback>
        </Avatar>
      </div>
    ),
  },
  {
    id: "accordion",
    category: "component",
    nameEn: "Accordion",
    nameZh: "手风琴",
    descriptionEn: "A vertically stacked set of interactive headings that each reveal a section of content.",
    descriptionZh: "一组垂直堆叠的交互式标题，每个标题都显示一部分内容。",
    preview: (
      <Accordion type="single" collapsible className="w-full max-w-sm">
        <AccordionItem value="item-1">
          <AccordionTrigger>Is it accessible?</AccordionTrigger>
          <AccordionContent>
            Yes. It adheres to the WAI-ARIA design pattern.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>Is it styled?</AccordionTrigger>
          <AccordionContent>
            Yes. It comes with default styles that match the aesthetic.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    ),
  },
  {
    id: "slider",
    category: "component",
    nameEn: "Slider",
    nameZh: "滑块",
    descriptionEn: "An input where the user selects a value from within a given range.",
    descriptionZh: "一种输入控件，用户可从中选择给定范围内的值。",
    preview: (
      <Slider defaultValue={[50]} max={100} step={1} className="w-[60%] max-w-sm" />
    ),
  }
];

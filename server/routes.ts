import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get(api.components.list.path, async (req, res) => {
    const allComponents = await storage.getComponents();
    res.json(allComponents);
  });

  app.get(api.components.get.path, async (req, res) => {
    const component = await storage.getComponent(Number(req.params.id));
    if (!component) {
      return res.status(404).json({ message: 'Component not found' });
    }
    res.json(component);
  });

  // Seed database
  const seedDatabase = async () => {
    const existing = await storage.getComponents();
    if (existing.length === 0) {
      await storage.createComponent({
        componentId: "button",
        nameEn: "Button",
        nameZh: "按钮",
        descriptionEn: "Displays a button or a component that looks like a button.",
        descriptionZh: "显示一个按钮或看起来像按钮的组件。"
      });
      await storage.createComponent({
        componentId: "card",
        nameEn: "Card",
        nameZh: "卡片",
        descriptionEn: "Displays a card with header, content, and footer.",
        descriptionZh: "显示带有页眉、内容和页脚的卡片。"
      });
      await storage.createComponent({
        componentId: "input",
        nameEn: "Input",
        nameZh: "输入框",
        descriptionEn: "Displays a form input field or a component that looks like an input field.",
        descriptionZh: "显示表单输入字段或看起来像输入字段的组件。"
      });
    }
  };

  // Run seed in background
  seedDatabase().catch(console.error);

  return httpServer;
}

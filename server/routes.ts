import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.get(api.jobs.list.path, async (req, res) => {
    const jobs = await storage.getJobs();
    res.json(jobs);
  });

  app.post(api.jobs.create.path, async (req, res) => {
    try {
      const input = api.jobs.create.input.parse(req.body);
      const job = await storage.createJob(input);
      res.status(201).json(job);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Seed data
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingJobs = await storage.getJobs();
  if (existingJobs.length === 0) {
    console.log("Seeding database with initial jobs...");
    await storage.createJob({
      title: "Mesero/a",
      type: "Tiempo completo",
      pay: "1.300.000 COP",
      description: "Se busca mesero con experiencia para restaurante en el centro.",
      contact: "3001234567"
    });
    await storage.createJob({
      title: "Ayudante de Construcción",
      type: "Por días",
      pay: "50.000 COP / día",
      description: "Necesito ayudante para obra pequeña en barrio La Palmita.",
      contact: "3109876543"
    });
    await storage.createJob({
      title: "Vendedora de Ropa",
      type: "Medio tiempo",
      pay: "A convenir",
      description: "Vendedora con buena actitud para local comercial.",
      contact: "3205551234"
    });
  }
}

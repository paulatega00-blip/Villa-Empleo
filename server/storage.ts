import { db } from "./db";
import { jobs, type Job, type InsertJob } from "@shared/schema";
import { desc } from "drizzle-orm";

export interface IStorage {
  getJobs(): Promise<Job[]>;
  createJob(job: InsertJob): Promise<Job>;
}

export class DatabaseStorage implements IStorage {
  async getJobs(): Promise<Job[]> {
    return await db.select().from(jobs).orderBy(desc(jobs.createdAt));
  }

  async createJob(insertJob: InsertJob): Promise<Job> {
    const [job] = await db.insert(jobs).values(insertJob).returning();
    return job;
  }
}

export const storage = new DatabaseStorage();

import { Controller, Get, Header, Inject, Query } from "@nestjs/common";
import { and, asc, eq, gte, lte, type SQL } from "drizzle-orm";
import { z } from "zod";
import { Locale, parseInput } from "../common/validation.js";
import { DB, type Database } from "../database/database.module.js";
import { milestones } from "../database/schema.js";

const Query_ = z.object({
  locale: Locale,
  category: z.enum(["horlogerie", "jewellery", "couture", "maisons", "art", "automobiles", "yachting", "aviation", "gastronomy", "hospitality", "society"]).optional(),
  from: z.coerce.number().int().min(1000).max(2100).optional(),
  to: z.coerce.number().int().min(1000).max(2100).optional(),
}).strict().refine((q) => q.from === undefined || q.to === undefined || q.from <= q.to, { message: "from must be <= to", path: ["from"] });

@Controller("milestones")
export class HeritageController {
  constructor(@Inject(DB) private readonly db: Database) {}

  @Get()
  @Header("Cache-Control", "public, max-age=3600, stale-while-revalidate=86400")
  async list(@Query() query: unknown) {
    const q = parseInput(Query_, query);
    const where: SQL[] = [];
    if (q.category) where.push(eq(milestones.category, q.category));
    if (q.from !== undefined) where.push(gte(milestones.year, q.from));
    if (q.to !== undefined) where.push(lte(milestones.year, q.to));
    const rows = await this.db.select().from(milestones).where(where.length ? and(...where) : undefined).orderBy(asc(milestones.year), asc(milestones.date), asc(milestones.id));
    return rows.map((m) => ({ id: m.id, year: m.year, date: m.date, category: m.category, place: m.place[q.locale], title: m.title[q.locale], text: m.text[q.locale] }));
  }
}

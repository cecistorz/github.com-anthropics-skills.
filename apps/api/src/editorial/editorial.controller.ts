import { Controller, Get, Header, Param, Query } from "@nestjs/common";
import { z } from "zod";
import { CursorParam, Locale, Slug, parseInput } from "../common/validation.js";
import { EditorialService } from "./editorial.service.js";
import { Inject } from "@nestjs/common";

const ListQuery = z.object({
  locale: Locale,
  section: Slug.optional(),
  limit: z.coerce.number().int().min(1).max(50).default(20),
  cursor: CursorParam.optional(),
}).strict();

const LocaleQuery = z.object({ locale: Locale }).strict();

@Controller()
export class EditorialController {
  constructor(@Inject(EditorialService) private readonly editorial: EditorialService) {}

  @Get("sections")
  @Header("Cache-Control", "public, max-age=300, stale-while-revalidate=3600")
  sections(@Query() query: unknown) {
    const { locale } = parseInput(LocaleQuery, query);
    return this.editorial.listSections(locale);
  }

  @Get("feed")
  @Header("Cache-Control", "public, max-age=60, stale-while-revalidate=600")
  feed() {
    return this.editorial.feed();
  }

  @Get("articles")
  @Header("Cache-Control", "public, max-age=60, stale-while-revalidate=600")
  list(@Query() query: unknown) {
    return this.editorial.listArticles(parseInput(ListQuery, query));
  }

  @Get("articles/:slug")
  @Header("Cache-Control", "public, max-age=60, stale-while-revalidate=600")
  get(@Param("slug") slug: string, @Query() query: unknown) {
    const { locale } = parseInput(LocaleQuery, query);
    return this.editorial.getArticle(parseInput(Slug, slug), locale);
  }
}

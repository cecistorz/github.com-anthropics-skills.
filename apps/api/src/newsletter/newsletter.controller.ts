import { Body, Controller, ForbiddenException, Get, HttpCode, Inject, Post, Query, Req } from "@nestjs/common";
import { Throttle } from "@nestjs/throttler";
import type { Request } from "express";
import { z } from "zod";
import { parseInput } from "../common/validation.js";
import { NewsletterService, subscribeThrottle } from "./newsletter.service.js";

const Subscribe = z.object({
  email: z.email().max(254),
  locale: z.enum(["pt", "en"]),
  /** The form's consent checkbox. Subscription requires an explicit, affirmative act (LGPD/GDPR). */
  consent: z.literal(true),
}).strict();
const TokenBody = z.object({ token: z.string().min(16).max(200) }).strict();
const TokenQuery = z.object({ token: z.string().min(16).max(200) }).strict();

/** Browsers send this header only from our own pages: a cross-site form cannot set it (CSRF). */
function assertSameSiteCall(req: Request) {
  if (req.get("x-hlj-newsletter") !== "1") throw new ForbiddenException({ error: "forbidden" });
}

@Controller("newsletter")
export class NewsletterController {
  constructor(@Inject(NewsletterService) private readonly newsletter: NewsletterService) {}

  @Get("status")
  status() {
    return { available: this.newsletter.available };
  }

  @Post("subscribe")
  @HttpCode(202)
  @Throttle({ default: { limit: () => subscribeThrottle.limit, ttl: subscribeThrottle.ttl } })
  subscribe(@Req() req: Request, @Body() body: unknown) {
    assertSameSiteCall(req);
    const { email, locale } = parseInput(Subscribe, body);
    return this.newsletter.subscribe({ email, locale });
  }

  @Post("confirm")
  @HttpCode(200)
  @Throttle({ default: { limit: 20, ttl: 60_000 } })
  confirm(@Req() req: Request, @Body() body: unknown) {
    assertSameSiteCall(req);
    return this.newsletter.confirm(parseInput(TokenBody, body).token);
  }

  @Post("unsubscribe")
  @HttpCode(200)
  @Throttle({ default: { limit: 20, ttl: 60_000 } })
  unsubscribe(@Req() req: Request, @Body() body: unknown) {
    assertSameSiteCall(req);
    return this.newsletter.unsubscribe(parseInput(TokenBody, body).token);
  }

  /**
   * RFC 8058 one-click unsubscribe, called by mail providers (Gmail, Apple Mail…) with
   * `List-Unsubscribe=One-Click` as a form body. The signed token is the authorisation.
   */
  @Post("one-click")
  @HttpCode(200)
  @Throttle({ default: { limit: 60, ttl: 60_000 } })
  oneClick(@Query() query: unknown) {
    return this.newsletter.unsubscribe(parseInput(TokenQuery, query).token);
  }
}

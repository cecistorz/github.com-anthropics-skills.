import { Controller, Get, HttpCode, Inject, ServiceUnavailableException } from "@nestjs/common";
import { SkipThrottle } from "@nestjs/throttler";
import type pg from "pg";
import { PG_POOL } from "../database/database.module.js";

@SkipThrottle()
@Controller("health")
export class HealthController {
  constructor(@Inject(PG_POOL) private readonly pool: pg.Pool) {}

  /** Liveness: the process is running. Never touches dependencies. */
  @Get("live")
  @HttpCode(200)
  live() {
    return { status: "ok" };
  }

  /** Readiness: dependencies reachable. Load balancers should route traffic only when this is 200. */
  @Get("ready")
  async ready() {
    try {
      await this.pool.query("select 1");
      return { status: "ok", checks: { database: "ok" } };
    } catch {
      throw new ServiceUnavailableException({ status: "unavailable", checks: { database: "unreachable" } });
    }
  }
}

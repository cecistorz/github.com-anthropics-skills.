import { Global, Inject, Logger, Module, type OnApplicationShutdown } from "@nestjs/common";
import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import pg from "pg";
import { ENV, type Env } from "../config/env.js";
import * as schema from "./schema.js";

export const PG_POOL = Symbol("PG_POOL");
export const DB = Symbol("DB");
export type Database = NodePgDatabase<typeof schema>;

export function createPool(env: Pick<Env, "DATABASE_URL" | "DB_POOL_MAX">): pg.Pool {
  return new pg.Pool({
    connectionString: env.DATABASE_URL,
    max: env.DB_POOL_MAX,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000,
    statement_timeout: 10_000,
    application_name: "hlj-api",
  });
}

@Global()
@Module({
  providers: [
    { provide: PG_POOL, inject: [ENV], useFactory: (env: Env) => createPool(env) },
    { provide: DB, inject: [PG_POOL], useFactory: (pool: pg.Pool) => drizzle(pool, { schema }) },
  ],
  exports: [PG_POOL, DB],
})
export class DatabaseModule implements OnApplicationShutdown {
  private readonly logger = new Logger("Database");
  constructor(@Inject(PG_POOL) private readonly pool: pg.Pool) {}
  async onApplicationShutdown() {
    await this.pool.end();
    this.logger.log("connection pool closed");
  }
}

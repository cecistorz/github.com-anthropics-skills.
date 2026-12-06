import { Injectable, Logger, type NestMiddleware } from "@nestjs/common";
import type { NextFunction, Request, Response } from "express";
import { randomUUID } from "node:crypto";

const SAFE_ID = /^[A-Za-z0-9._-]{8,64}$/;

/** Assigns a request id and emits one structured access log line per request (no query strings, no bodies, no IPs). */
@Injectable()
export class RequestContextMiddleware implements NestMiddleware {
  private readonly logger = new Logger("Access");
  use(req: Request & { id?: string }, res: Response, next: NextFunction) {
    const incoming = req.header("x-request-id");
    req.id = incoming && SAFE_ID.test(incoming) ? incoming : randomUUID();
    res.setHeader("X-Request-Id", req.id);
    const start = process.hrtime.bigint();
    res.on("finish", () => {
      const ms = Number(process.hrtime.bigint() - start) / 1e6;
      this.logger.log({ msg: "request", requestId: req.id, method: req.method, path: req.path, status: res.statusCode, ms: Math.round(ms * 10) / 10 });
    });
    next();
  }
}

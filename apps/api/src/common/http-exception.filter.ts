import { type ArgumentsHost, Catch, type ExceptionFilter, HttpException, HttpStatus, Logger } from "@nestjs/common";
import type { Request, Response } from "express";

/**
 * Uniform error envelope. Internal errors are logged server-side with the request id and
 * returned to clients as a generic message — no stack traces, SQL or infrastructure details.
 */
@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger("HTTP");
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const res = ctx.getResponse<Response>();
    const req = ctx.getRequest<Request & { id?: string }>();
    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const body = exception.getResponse();
      if (status === 403 || status === 429) this.logger.warn({ msg: "security_event", kind: status === 429 ? "rate_limited" : "forbidden", requestId: req.id, method: req.method, path: req.path });
      const payload = typeof body === "string" ? { error: body } : (body as Record<string, unknown>);
      res.status(status).json({ statusCode: status, ...payload, requestId: req.id });
      return;
    }
    // Client errors raised before Nest (body parser): 413 too large, 415 unsupported charset…
    const status = (exception as { status?: unknown } | null)?.status;
    if (exception instanceof Error && typeof status === "number" && status >= 400 && status < 500) {
      res.status(status).json({ statusCode: status, error: status === 413 ? "payload_too_large" : "invalid_request", requestId: req.id });
      return;
    }
    this.logger.error({ msg: "unhandled_error", requestId: req.id, path: req.path, error: exception instanceof Error ? exception.message : String(exception) });
    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({ statusCode: 500, error: "internal_error", requestId: req.id });
  }
}

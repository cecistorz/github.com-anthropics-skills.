import { type DynamicModule, type MiddlewareConsumer, Module, type NestModule } from "@nestjs/common";
import { APP_FILTER, APP_GUARD } from "@nestjs/core";
import { ThrottlerGuard, ThrottlerModule } from "@nestjs/throttler";
import { ENV, type Env } from "./config/env.js";
import { HttpExceptionFilter } from "./common/http-exception.filter.js";
import { RequestContextMiddleware } from "./common/request-context.middleware.js";
import { DatabaseModule } from "./database/database.module.js";
import { EditorialController } from "./editorial/editorial.controller.js";
import { EditorialService } from "./editorial/editorial.service.js";
import { HealthController } from "./health/health.controller.js";
import { HeritageController } from "./heritage/heritage.controller.js";
import type { Mailer } from "./newsletter/mailer.js";
import { NewsletterModule } from "./newsletter/newsletter.module.js";
import { StudioModule } from "./studio/studio.module.js";

@Module({})
export class AppModule implements NestModule {
  static forRoot(env: Env, overrides: { mailer?: Mailer } = {}): DynamicModule {
    const newsletter = NewsletterModule.register(overrides.mailer);
    return {
      module: AppModule,
      global: true,
      imports: [
        // In-memory throttling per instance. Horizontal scaling should move this to Redis
        // storage and keep edge rate limiting at the CDN/WAF (see docs/architecture.md).
        ThrottlerModule.forRoot([{ ttl: 60_000, limit: env.RATE_LIMIT_PER_MINUTE }]),
        DatabaseModule,
        StudioModule.register(newsletter),
        newsletter,
      ],
      controllers: [HealthController, EditorialController, HeritageController],
      providers: [
        { provide: ENV, useValue: env },
        EditorialService,
        { provide: APP_GUARD, useClass: ThrottlerGuard },
        { provide: APP_FILTER, useClass: HttpExceptionFilter },
      ],
      exports: [ENV],
    };
  }
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestContextMiddleware).forRoutes("{*splat}");
  }
}

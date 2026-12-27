import { type DynamicModule, Module } from "@nestjs/common";
import { ENV, type Env } from "../config/env.js";
import { MAILER, type Mailer, createMailer } from "./mailer.js";
import { NewsletterController } from "./newsletter.controller.js";
import { NewsletterService } from "./newsletter.service.js";

/** Public newsletter sign-up (double opt-in) and unsubscribe. Delivery is done by the newsroom worker. */
@Module({})
export class NewsletterModule {
  /** `mailer` overrides the SMTP mailer built from the environment (tests). */
  static register(mailer?: Mailer): DynamicModule {
    return {
      module: NewsletterModule,
      controllers: [NewsletterController],
      providers: [
        mailer ? { provide: MAILER, useValue: mailer } : { provide: MAILER, inject: [ENV], useFactory: (env: Env) => createMailer(env) },
        NewsletterService,
      ],
      exports: [NewsletterService, MAILER],
    };
  }
}

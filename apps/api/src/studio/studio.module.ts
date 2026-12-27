import { type DynamicModule, Module } from "@nestjs/common";
import { StudioArticlesService } from "./articles.service.js";
import { AuditService } from "./audit.service.js";
import { AuthService } from "./auth.service.js";
import { FrontPageService } from "./frontpage.service.js";
import { RevalidationService } from "./revalidation.service.js";
import { StudioAuthController, StudioController } from "./studio.controller.js";
import { StudioGuard } from "./studio.guard.js";
import { UsersService } from "./users.service.js";

/** The editorial back office ("Studio"): authenticated, role-gated, fully audited. */
@Module({
  controllers: [StudioAuthController, StudioController],
  providers: [AuditService, AuthService, StudioGuard, StudioArticlesService, FrontPageService, UsersService, RevalidationService],
})
export class StudioModule {
  /** `mail` provides the MAILER used for security alerts. */
  static register(mail: DynamicModule): DynamicModule {
    return { module: StudioModule, imports: [mail] };
  }
}

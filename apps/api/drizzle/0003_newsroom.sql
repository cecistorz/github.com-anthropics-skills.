CREATE TABLE "newsletter_deliveries" (
	"id" bigserial PRIMARY KEY NOT NULL,
	"edition_id" uuid NOT NULL,
	"subscriber_id" uuid NOT NULL,
	"status" text DEFAULT 'pending' NOT NULL,
	"attempts" smallint DEFAULT 0 NOT NULL,
	"last_error" text,
	"sent_at" timestamp with time zone,
	CONSTRAINT "newsletter_deliveries_status_chk" CHECK ("newsletter_deliveries"."status" in ('pending','sent','failed'))
);
--> statement-breakpoint
CREATE TABLE "newsletter_subscribers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"email" text NOT NULL,
	"locale" text DEFAULT 'pt' NOT NULL,
	"status" text DEFAULT 'pending' NOT NULL,
	"confirm_token_hash" text,
	"confirm_expires_at" timestamp with time zone,
	"consent_version" text NOT NULL,
	"consented_at" timestamp with time zone DEFAULT now() NOT NULL,
	"confirmed_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "newsletter_subscribers_email_unique" UNIQUE("email"),
	CONSTRAINT "newsletter_subscribers_status_chk" CHECK ("newsletter_subscribers"."status" in ('pending','confirmed')),
	CONSTRAINT "newsletter_subscribers_locale_chk" CHECK ("newsletter_subscribers"."locale" in ('pt','en'))
);
--> statement-breakpoint
CREATE TABLE "newsroom_editions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"edition_date" date NOT NULL,
	"status" text DEFAULT 'pending' NOT NULL,
	"domain" text NOT NULL,
	"article_id" uuid,
	"publish_at" timestamp with time zone NOT NULL,
	"attempts" smallint DEFAULT 0 NOT NULL,
	"last_error" text,
	"report" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"locked_until" timestamp with time zone,
	"generated_at" timestamp with time zone,
	"dispatched_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "newsroom_editions_edition_date_unique" UNIQUE("edition_date"),
	CONSTRAINT "newsroom_editions_status_chk" CHECK ("newsroom_editions"."status" in ('pending','generating','ready','dispatching','dispatched','failed'))
);
--> statement-breakpoint
ALTER TABLE "articles" ADD COLUMN "origin" text DEFAULT 'newsroom' NOT NULL;--> statement-breakpoint
ALTER TABLE "articles" ADD COLUMN "sources" jsonb DEFAULT '[]'::jsonb NOT NULL;--> statement-breakpoint
ALTER TABLE "newsletter_deliveries" ADD CONSTRAINT "newsletter_deliveries_edition_id_newsroom_editions_id_fk" FOREIGN KEY ("edition_id") REFERENCES "public"."newsroom_editions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "newsletter_deliveries" ADD CONSTRAINT "newsletter_deliveries_subscriber_id_newsletter_subscribers_id_fk" FOREIGN KEY ("subscriber_id") REFERENCES "public"."newsletter_subscribers"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "newsroom_editions" ADD CONSTRAINT "newsroom_editions_article_id_articles_id_fk" FOREIGN KEY ("article_id") REFERENCES "public"."articles"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "newsletter_deliveries_unique" ON "newsletter_deliveries" USING btree ("edition_id","subscriber_id");--> statement-breakpoint
CREATE INDEX "newsletter_deliveries_edition_status_idx" ON "newsletter_deliveries" USING btree ("edition_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "newsletter_subscribers_confirm_idx" ON "newsletter_subscribers" USING btree ("confirm_token_hash");--> statement-breakpoint
CREATE INDEX "newsletter_subscribers_status_idx" ON "newsletter_subscribers" USING btree ("status","id");--> statement-breakpoint
CREATE INDEX "newsroom_editions_status_idx" ON "newsroom_editions" USING btree ("status","edition_date");--> statement-breakpoint
ALTER TABLE "articles" ADD CONSTRAINT "articles_origin_chk" CHECK ("articles"."origin" in ('newsroom','automated'));--> statement-breakpoint
ALTER TABLE "articles" ADD CONSTRAINT "articles_automated_sources_chk" CHECK ("articles"."origin" <> 'automated' or jsonb_array_length("articles"."sources") > 0);
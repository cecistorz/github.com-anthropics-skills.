CREATE TABLE "article_revisions" (
	"id" serial PRIMARY KEY NOT NULL,
	"article_id" uuid NOT NULL,
	"date" date NOT NULL,
	"kind" text NOT NULL,
	"note" jsonb NOT NULL,
	CONSTRAINT "article_revisions_kind_chk" CHECK ("article_revisions"."kind" in ('published','updated','correction'))
);
--> statement-breakpoint
CREATE TABLE "articles" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slug" text NOT NULL,
	"section_slug" text NOT NULL,
	"template" text NOT NULL,
	"access" text DEFAULT 'open' NOT NULL,
	"status" text DEFAULT 'draft' NOT NULL,
	"title" jsonb NOT NULL,
	"dek" jsonb NOT NULL,
	"byline" jsonb NOT NULL,
	"body" jsonb NOT NULL,
	"plate" jsonb NOT NULL,
	"tags" text[] DEFAULT '{}'::text[] NOT NULL,
	"published_at" timestamp with time zone,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "articles_slug_unique" UNIQUE("slug"),
	CONSTRAINT "articles_template_chk" CHECK ("articles"."template" in ('feature','longform','opinion')),
	CONSTRAINT "articles_access_chk" CHECK ("articles"."access" in ('open','members')),
	CONSTRAINT "articles_status_chk" CHECK ("articles"."status" in ('draft','in_review','approved','scheduled','published','retracted')),
	CONSTRAINT "articles_published_chk" CHECK ("articles"."status" not in ('scheduled','published') or "articles"."published_at" is not null)
);
--> statement-breakpoint
CREATE TABLE "milestones" (
	"id" text PRIMARY KEY NOT NULL,
	"year" integer NOT NULL,
	"date" text,
	"category" text NOT NULL,
	"place" jsonb NOT NULL,
	"title" jsonb NOT NULL,
	"text" jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "sections" (
	"slug" text PRIMARY KEY NOT NULL,
	"number" smallint NOT NULL,
	"atmosphere" text NOT NULL,
	"name" jsonb NOT NULL,
	"kicker" jsonb NOT NULL,
	"description" jsonb NOT NULL,
	"in_navigation" boolean DEFAULT false NOT NULL,
	CONSTRAINT "sections_number_unique" UNIQUE("number"),
	CONSTRAINT "sections_atmosphere_chk" CHECK ("sections"."atmosphere" in ('heritage','obsidian','quiet'))
);
--> statement-breakpoint
ALTER TABLE "article_revisions" ADD CONSTRAINT "article_revisions_article_id_articles_id_fk" FOREIGN KEY ("article_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "articles" ADD CONSTRAINT "articles_section_slug_sections_slug_fk" FOREIGN KEY ("section_slug") REFERENCES "public"."sections"("slug") ON DELETE restrict ON UPDATE cascade;--> statement-breakpoint
CREATE INDEX "article_revisions_article_idx" ON "article_revisions" USING btree ("article_id","date");--> statement-breakpoint
CREATE INDEX "articles_feed_idx" ON "articles" USING btree ("status","published_at" DESC NULLS LAST,"id" DESC NULLS LAST);--> statement-breakpoint
CREATE INDEX "articles_section_feed_idx" ON "articles" USING btree ("section_slug","status","published_at" DESC NULLS LAST,"id" DESC NULLS LAST);--> statement-breakpoint
CREATE INDEX "milestones_category_year_idx" ON "milestones" USING btree ("category","year");--> statement-breakpoint
CREATE INDEX "milestones_year_idx" ON "milestones" USING btree ("year");
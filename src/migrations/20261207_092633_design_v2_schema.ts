import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_d_hero_panel" AS ENUM('helpMeChoose', 'estimate');
  CREATE TYPE "public"."enum_pages_blocks_d_reviews_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_d_panel_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_d_hero_panel" AS ENUM('helpMeChoose', 'estimate');
  CREATE TYPE "public"."enum__pages_v_blocks_d_reviews_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_d_panel_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_projects_blocks_d_hero_panel" AS ENUM('helpMeChoose', 'estimate');
  CREATE TYPE "public"."enum_projects_blocks_d_reviews_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_projects_blocks_d_panel_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__projects_v_blocks_d_hero_panel" AS ENUM('helpMeChoose', 'estimate');
  CREATE TYPE "public"."enum__projects_v_blocks_d_reviews_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__projects_v_blocks_d_panel_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_locations_blocks_d_hero_panel" AS ENUM('helpMeChoose', 'estimate');
  CREATE TYPE "public"."enum_locations_blocks_d_reviews_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_locations_blocks_d_panel_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__locations_v_blocks_d_hero_panel" AS ENUM('helpMeChoose', 'estimate');
  CREATE TYPE "public"."enum__locations_v_blocks_d_reviews_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__locations_v_blocks_d_panel_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_estimator_prices_fire" AS ENUM('gas', 'electric', 'wood', 'bio');
  CREATE TYPE "public"."enum_estimator_prices_tier" AS ENUM('essential', 'mid', 'statement');
  CREATE TABLE "pages_blocks_d_estimate" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"show_trust" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_d_panel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"url" varchar,
  	"text" jsonb,
  	"link_type" "enum_pages_blocks_d_panel_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_estimate" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"show_trust" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_panel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"url" varchar,
  	"text" jsonb,
  	"link_type" "enum__pages_v_blocks_d_panel_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_d_estimate" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"show_trust" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_d_panel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"url" varchar,
  	"text" jsonb,
  	"link_type" "enum_projects_blocks_d_panel_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_estimate" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"show_trust" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_panel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"url" varchar,
  	"text" jsonb,
  	"link_type" "enum__projects_v_blocks_d_panel_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_d_estimate" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"show_trust" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_d_panel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"url" varchar,
  	"text" jsonb,
  	"link_type" "enum_locations_blocks_d_panel_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_estimate" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"show_trust" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_panel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"url" varchar,
  	"text" jsonb,
  	"link_type" "enum__locations_v_blocks_d_panel_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "estimator_prices" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"fire" "enum_estimator_prices_fire" NOT NULL,
  	"tier" "enum_estimator_prices_tier" NOT NULL,
  	"low" numeric NOT NULL,
  	"high" numeric NOT NULL
  );
  
  CREATE TABLE "estimator" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"form_id" integer,
  	"card_title" varchar DEFAULT 'Get an online estimate',
  	"type_question" varchar DEFAULT 'First, choose your fireplace type',
  	"fires_gas" varchar DEFAULT 'Gas',
  	"fires_electric" varchar DEFAULT 'Electric',
  	"fires_wood" varchar DEFAULT 'Log burner',
  	"fires_bio" varchar DEFAULT 'Bio-ethanol',
  	"install_question" varchar DEFAULT 'Would you like us to install it?',
  	"install_label" varchar DEFAULT 'Supply and install',
  	"install_text" varchar DEFAULT 'We fit it for you',
  	"supply_only_label" varchar DEFAULT 'Supply only',
  	"supply_only_text" varchar DEFAULT 'You arrange your own installer',
  	"tier_question" varchar DEFAULT 'Describe your budget',
  	"tier_text" varchar DEFAULT 'Pick the range that feels right. It shapes your estimate.',
  	"essential_label" varchar DEFAULT 'Essential',
  	"essential_text" varchar DEFAULT 'Great value, straightforward fires',
  	"mid_label" varchar DEFAULT 'Mid-range',
  	"mid_text" varchar DEFAULT 'A step up in choice, size and finish',
  	"statement_label" varchar DEFAULT 'Statement',
  	"statement_text" varchar DEFAULT 'Premium, larger, more striking designs',
  	"setting_question" varchar DEFAULT 'What will the fire go in?',
  	"media_wall_label" varchar DEFAULT 'Media wall',
  	"media_wall_text" varchar DEFAULT 'A feature wall with the fire built in',
  	"surround_label" varchar DEFAULT 'Surround',
  	"surround_text" varchar DEFAULT 'A frame around the fire',
  	"fire_only_label" varchar DEFAULT 'Fire only',
  	"fire_only_text" varchar DEFAULT 'Just the fire, nothing around it',
  	"new_or_existing_question" varchar DEFAULT 'Is it new or existing?',
  	"new_media_wall_label" varchar DEFAULT 'New media wall',
  	"new_media_wall_text" varchar DEFAULT 'We supply and build it',
  	"existing_media_wall_label" varchar DEFAULT 'Existing media wall',
  	"existing_media_wall_text" varchar DEFAULT 'The wall is already there',
  	"new_surround_label" varchar DEFAULT 'New surround',
  	"new_surround_text" varchar DEFAULT 'We supply it and fit it',
  	"existing_surround_label" varchar DEFAULT 'Existing surround',
  	"existing_surround_text" varchar DEFAULT 'The surround is already there',
  	"hearth_question" varchar DEFAULT 'Do you have a hearth?',
  	"hearth_text" varchar DEFAULT 'A non-combustible base the stove sits on.',
  	"chimney_question" varchar DEFAULT 'Do you have a chimney?',
  	"yes" varchar DEFAULT 'Yes',
  	"no" varchar DEFAULT 'No',
  	"not_sure" varchar DEFAULT 'Not sure',
  	"gas_note" varchar DEFAULT 'No chimney? No problem. Many gas fires use a balanced flue straight through an outside wall.',
  	"wood_note" varchar DEFAULT 'Most stoves need a flexible liner. We include one in your estimate and confirm at your survey.',
  	"details_question" varchar DEFAULT 'Where should we send your estimate?',
  	"first_name_label" varchar DEFAULT 'First name',
  	"phone_label" varchar DEFAULT 'Phone number',
  	"email_label" varchar DEFAULT 'Email address',
  	"submit_label" varchar DEFAULT 'Get my estimate',
  	"error_text" varchar DEFAULT 'Something went wrong. Please try again or call us.',
  	"done_eyebrow" varchar DEFAULT 'Your estimate',
  	"done_title" varchar DEFAULT 'Thanks, we’ve got your details',
  	"done_text" varchar DEFAULT 'We’ll be in touch with your estimate.',
  	"call_title" varchar DEFAULT 'Get an accurate quote',
  	"call_text" varchar DEFAULT 'Quickest: call',
  	"book_title" varchar DEFAULT 'Book an appointment',
  	"book_text" varchar DEFAULT 'Home survey or showroom visit',
  	"book_url" varchar DEFAULT '/book-a-visit',
  	"back_label" varchar DEFAULT 'Back',
  	"close_label" varchar DEFAULT 'Close',
  	"dialog_label" varchar DEFAULT 'Online estimate',
  	"show_prices" boolean DEFAULT false,
  	"price_label" varchar DEFAULT 'Estimated, supplied and fitted',
  	"price_note" varchar DEFAULT 'A guide only. We confirm your exact price after a home survey.',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "header" ALTER COLUMN "cta_label" SET DEFAULT 'Contact';
  ALTER TABLE "header" ALTER COLUMN "cta_url" SET DEFAULT '/contact-us';
  ALTER TABLE "pages_blocks_d_hero" ADD COLUMN "subline" varchar;
  ALTER TABLE "pages_blocks_d_hero" ADD COLUMN "panel" "enum_pages_blocks_d_hero_panel" DEFAULT 'helpMeChoose';
  ALTER TABLE "pages_blocks_d_reviews" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "pages_blocks_d_reviews" ADD COLUMN "link_type" "enum_pages_blocks_d_reviews_link_type" DEFAULT 'custom';
  ALTER TABLE "pages_blocks_d_reviews" ADD COLUMN "link_new_tab" boolean;
  ALTER TABLE "pages_blocks_d_reviews" ADD COLUMN "link_url" varchar;
  ALTER TABLE "pages_blocks_d_reviews" ADD COLUMN "link_label" varchar;
  ALTER TABLE "pages_blocks_d_brands_logos" ADD COLUMN "height" numeric;
  ALTER TABLE "pages_blocks_d_quote" ADD COLUMN "footnote" varchar;
  ALTER TABLE "pages_blocks_d_range" ADD COLUMN "show_estimate" boolean DEFAULT false;
  ALTER TABLE "_pages_v_blocks_d_hero" ADD COLUMN "subline" varchar;
  ALTER TABLE "_pages_v_blocks_d_hero" ADD COLUMN "panel" "enum__pages_v_blocks_d_hero_panel" DEFAULT 'helpMeChoose';
  ALTER TABLE "_pages_v_blocks_d_reviews" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "_pages_v_blocks_d_reviews" ADD COLUMN "link_type" "enum__pages_v_blocks_d_reviews_link_type" DEFAULT 'custom';
  ALTER TABLE "_pages_v_blocks_d_reviews" ADD COLUMN "link_new_tab" boolean;
  ALTER TABLE "_pages_v_blocks_d_reviews" ADD COLUMN "link_url" varchar;
  ALTER TABLE "_pages_v_blocks_d_reviews" ADD COLUMN "link_label" varchar;
  ALTER TABLE "_pages_v_blocks_d_brands_logos" ADD COLUMN "height" numeric;
  ALTER TABLE "_pages_v_blocks_d_quote" ADD COLUMN "footnote" varchar;
  ALTER TABLE "_pages_v_blocks_d_range" ADD COLUMN "show_estimate" boolean DEFAULT false;
  ALTER TABLE "projects_blocks_d_hero" ADD COLUMN "subline" varchar;
  ALTER TABLE "projects_blocks_d_hero" ADD COLUMN "panel" "enum_projects_blocks_d_hero_panel" DEFAULT 'helpMeChoose';
  ALTER TABLE "projects_blocks_d_reviews" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "projects_blocks_d_reviews" ADD COLUMN "link_type" "enum_projects_blocks_d_reviews_link_type" DEFAULT 'custom';
  ALTER TABLE "projects_blocks_d_reviews" ADD COLUMN "link_new_tab" boolean;
  ALTER TABLE "projects_blocks_d_reviews" ADD COLUMN "link_url" varchar;
  ALTER TABLE "projects_blocks_d_reviews" ADD COLUMN "link_label" varchar;
  ALTER TABLE "projects_blocks_d_brands_logos" ADD COLUMN "height" numeric;
  ALTER TABLE "projects_blocks_d_quote" ADD COLUMN "footnote" varchar;
  ALTER TABLE "projects_blocks_d_range" ADD COLUMN "show_estimate" boolean DEFAULT false;
  ALTER TABLE "_projects_v_blocks_d_hero" ADD COLUMN "subline" varchar;
  ALTER TABLE "_projects_v_blocks_d_hero" ADD COLUMN "panel" "enum__projects_v_blocks_d_hero_panel" DEFAULT 'helpMeChoose';
  ALTER TABLE "_projects_v_blocks_d_reviews" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "_projects_v_blocks_d_reviews" ADD COLUMN "link_type" "enum__projects_v_blocks_d_reviews_link_type" DEFAULT 'custom';
  ALTER TABLE "_projects_v_blocks_d_reviews" ADD COLUMN "link_new_tab" boolean;
  ALTER TABLE "_projects_v_blocks_d_reviews" ADD COLUMN "link_url" varchar;
  ALTER TABLE "_projects_v_blocks_d_reviews" ADD COLUMN "link_label" varchar;
  ALTER TABLE "_projects_v_blocks_d_brands_logos" ADD COLUMN "height" numeric;
  ALTER TABLE "_projects_v_blocks_d_quote" ADD COLUMN "footnote" varchar;
  ALTER TABLE "_projects_v_blocks_d_range" ADD COLUMN "show_estimate" boolean DEFAULT false;
  ALTER TABLE "locations_blocks_d_hero" ADD COLUMN "subline" varchar;
  ALTER TABLE "locations_blocks_d_hero" ADD COLUMN "panel" "enum_locations_blocks_d_hero_panel" DEFAULT 'helpMeChoose';
  ALTER TABLE "locations_blocks_d_reviews" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "locations_blocks_d_reviews" ADD COLUMN "link_type" "enum_locations_blocks_d_reviews_link_type" DEFAULT 'custom';
  ALTER TABLE "locations_blocks_d_reviews" ADD COLUMN "link_new_tab" boolean;
  ALTER TABLE "locations_blocks_d_reviews" ADD COLUMN "link_url" varchar;
  ALTER TABLE "locations_blocks_d_reviews" ADD COLUMN "link_label" varchar;
  ALTER TABLE "locations_blocks_d_brands_logos" ADD COLUMN "height" numeric;
  ALTER TABLE "locations_blocks_d_quote" ADD COLUMN "footnote" varchar;
  ALTER TABLE "locations_blocks_d_range" ADD COLUMN "show_estimate" boolean DEFAULT false;
  ALTER TABLE "_locations_v_blocks_d_hero" ADD COLUMN "subline" varchar;
  ALTER TABLE "_locations_v_blocks_d_hero" ADD COLUMN "panel" "enum__locations_v_blocks_d_hero_panel" DEFAULT 'helpMeChoose';
  ALTER TABLE "_locations_v_blocks_d_reviews" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "_locations_v_blocks_d_reviews" ADD COLUMN "link_type" "enum__locations_v_blocks_d_reviews_link_type" DEFAULT 'custom';
  ALTER TABLE "_locations_v_blocks_d_reviews" ADD COLUMN "link_new_tab" boolean;
  ALTER TABLE "_locations_v_blocks_d_reviews" ADD COLUMN "link_url" varchar;
  ALTER TABLE "_locations_v_blocks_d_reviews" ADD COLUMN "link_label" varchar;
  ALTER TABLE "_locations_v_blocks_d_brands_logos" ADD COLUMN "height" numeric;
  ALTER TABLE "_locations_v_blocks_d_quote" ADD COLUMN "footnote" varchar;
  ALTER TABLE "_locations_v_blocks_d_range" ADD COLUMN "show_estimate" boolean DEFAULT false;
  ALTER TABLE "header_nav_items" ADD COLUMN "right" boolean DEFAULT false;
  ALTER TABLE "pages_blocks_d_estimate" ADD CONSTRAINT "pages_blocks_d_estimate_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_panel" ADD CONSTRAINT "pages_blocks_d_panel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_estimate" ADD CONSTRAINT "_pages_v_blocks_d_estimate_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_panel" ADD CONSTRAINT "_pages_v_blocks_d_panel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_estimate" ADD CONSTRAINT "projects_blocks_d_estimate_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_panel" ADD CONSTRAINT "projects_blocks_d_panel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_estimate" ADD CONSTRAINT "_projects_v_blocks_d_estimate_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_panel" ADD CONSTRAINT "_projects_v_blocks_d_panel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_estimate" ADD CONSTRAINT "locations_blocks_d_estimate_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_panel" ADD CONSTRAINT "locations_blocks_d_panel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_estimate" ADD CONSTRAINT "_locations_v_blocks_d_estimate_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_panel" ADD CONSTRAINT "_locations_v_blocks_d_panel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "estimator_prices" ADD CONSTRAINT "estimator_prices_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."estimator"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "estimator" ADD CONSTRAINT "estimator_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_d_estimate_order_idx" ON "pages_blocks_d_estimate" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_estimate_parent_id_idx" ON "pages_blocks_d_estimate" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_estimate_path_idx" ON "pages_blocks_d_estimate" USING btree ("_path");
  CREATE INDEX "pages_blocks_d_panel_order_idx" ON "pages_blocks_d_panel" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_panel_parent_id_idx" ON "pages_blocks_d_panel" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_panel_path_idx" ON "pages_blocks_d_panel" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_d_estimate_order_idx" ON "_pages_v_blocks_d_estimate" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_estimate_parent_id_idx" ON "_pages_v_blocks_d_estimate" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_estimate_path_idx" ON "_pages_v_blocks_d_estimate" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_d_panel_order_idx" ON "_pages_v_blocks_d_panel" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_panel_parent_id_idx" ON "_pages_v_blocks_d_panel" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_panel_path_idx" ON "_pages_v_blocks_d_panel" USING btree ("_path");
  CREATE INDEX "projects_blocks_d_estimate_order_idx" ON "projects_blocks_d_estimate" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_estimate_parent_id_idx" ON "projects_blocks_d_estimate" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_estimate_path_idx" ON "projects_blocks_d_estimate" USING btree ("_path");
  CREATE INDEX "projects_blocks_d_panel_order_idx" ON "projects_blocks_d_panel" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_panel_parent_id_idx" ON "projects_blocks_d_panel" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_panel_path_idx" ON "projects_blocks_d_panel" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_d_estimate_order_idx" ON "_projects_v_blocks_d_estimate" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_estimate_parent_id_idx" ON "_projects_v_blocks_d_estimate" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_estimate_path_idx" ON "_projects_v_blocks_d_estimate" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_d_panel_order_idx" ON "_projects_v_blocks_d_panel" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_panel_parent_id_idx" ON "_projects_v_blocks_d_panel" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_panel_path_idx" ON "_projects_v_blocks_d_panel" USING btree ("_path");
  CREATE INDEX "locations_blocks_d_estimate_order_idx" ON "locations_blocks_d_estimate" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_estimate_parent_id_idx" ON "locations_blocks_d_estimate" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_estimate_path_idx" ON "locations_blocks_d_estimate" USING btree ("_path");
  CREATE INDEX "locations_blocks_d_panel_order_idx" ON "locations_blocks_d_panel" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_panel_parent_id_idx" ON "locations_blocks_d_panel" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_panel_path_idx" ON "locations_blocks_d_panel" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_d_estimate_order_idx" ON "_locations_v_blocks_d_estimate" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_estimate_parent_id_idx" ON "_locations_v_blocks_d_estimate" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_estimate_path_idx" ON "_locations_v_blocks_d_estimate" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_d_panel_order_idx" ON "_locations_v_blocks_d_panel" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_panel_parent_id_idx" ON "_locations_v_blocks_d_panel" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_panel_path_idx" ON "_locations_v_blocks_d_panel" USING btree ("_path");
  CREATE INDEX "estimator_prices_order_idx" ON "estimator_prices" USING btree ("_order");
  CREATE INDEX "estimator_prices_parent_id_idx" ON "estimator_prices" USING btree ("_parent_id");
  CREATE INDEX "estimator_form_idx" ON "estimator" USING btree ("form_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_d_estimate" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_d_panel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_estimate" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_panel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_estimate" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_panel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_estimate" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_panel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_estimate" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_panel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_estimate" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_panel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "estimator_prices" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "estimator" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_d_estimate" CASCADE;
  DROP TABLE "pages_blocks_d_panel" CASCADE;
  DROP TABLE "_pages_v_blocks_d_estimate" CASCADE;
  DROP TABLE "_pages_v_blocks_d_panel" CASCADE;
  DROP TABLE "projects_blocks_d_estimate" CASCADE;
  DROP TABLE "projects_blocks_d_panel" CASCADE;
  DROP TABLE "_projects_v_blocks_d_estimate" CASCADE;
  DROP TABLE "_projects_v_blocks_d_panel" CASCADE;
  DROP TABLE "locations_blocks_d_estimate" CASCADE;
  DROP TABLE "locations_blocks_d_panel" CASCADE;
  DROP TABLE "_locations_v_blocks_d_estimate" CASCADE;
  DROP TABLE "_locations_v_blocks_d_panel" CASCADE;
  DROP TABLE "estimator_prices" CASCADE;
  DROP TABLE "estimator" CASCADE;
  ALTER TABLE "header" ALTER COLUMN "cta_label" SET DEFAULT 'Visit the showroom';
  ALTER TABLE "header" ALTER COLUMN "cta_url" SET DEFAULT '/book-a-visit';
  ALTER TABLE "pages_blocks_d_hero" DROP COLUMN "subline";
  ALTER TABLE "pages_blocks_d_hero" DROP COLUMN "panel";
  ALTER TABLE "pages_blocks_d_reviews" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_d_reviews" DROP COLUMN "link_type";
  ALTER TABLE "pages_blocks_d_reviews" DROP COLUMN "link_new_tab";
  ALTER TABLE "pages_blocks_d_reviews" DROP COLUMN "link_url";
  ALTER TABLE "pages_blocks_d_reviews" DROP COLUMN "link_label";
  ALTER TABLE "pages_blocks_d_brands_logos" DROP COLUMN "height";
  ALTER TABLE "pages_blocks_d_quote" DROP COLUMN "footnote";
  ALTER TABLE "pages_blocks_d_range" DROP COLUMN "show_estimate";
  ALTER TABLE "_pages_v_blocks_d_hero" DROP COLUMN "subline";
  ALTER TABLE "_pages_v_blocks_d_hero" DROP COLUMN "panel";
  ALTER TABLE "_pages_v_blocks_d_reviews" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_d_reviews" DROP COLUMN "link_type";
  ALTER TABLE "_pages_v_blocks_d_reviews" DROP COLUMN "link_new_tab";
  ALTER TABLE "_pages_v_blocks_d_reviews" DROP COLUMN "link_url";
  ALTER TABLE "_pages_v_blocks_d_reviews" DROP COLUMN "link_label";
  ALTER TABLE "_pages_v_blocks_d_brands_logos" DROP COLUMN "height";
  ALTER TABLE "_pages_v_blocks_d_quote" DROP COLUMN "footnote";
  ALTER TABLE "_pages_v_blocks_d_range" DROP COLUMN "show_estimate";
  ALTER TABLE "projects_blocks_d_hero" DROP COLUMN "subline";
  ALTER TABLE "projects_blocks_d_hero" DROP COLUMN "panel";
  ALTER TABLE "projects_blocks_d_reviews" DROP COLUMN "eyebrow";
  ALTER TABLE "projects_blocks_d_reviews" DROP COLUMN "link_type";
  ALTER TABLE "projects_blocks_d_reviews" DROP COLUMN "link_new_tab";
  ALTER TABLE "projects_blocks_d_reviews" DROP COLUMN "link_url";
  ALTER TABLE "projects_blocks_d_reviews" DROP COLUMN "link_label";
  ALTER TABLE "projects_blocks_d_brands_logos" DROP COLUMN "height";
  ALTER TABLE "projects_blocks_d_quote" DROP COLUMN "footnote";
  ALTER TABLE "projects_blocks_d_range" DROP COLUMN "show_estimate";
  ALTER TABLE "_projects_v_blocks_d_hero" DROP COLUMN "subline";
  ALTER TABLE "_projects_v_blocks_d_hero" DROP COLUMN "panel";
  ALTER TABLE "_projects_v_blocks_d_reviews" DROP COLUMN "eyebrow";
  ALTER TABLE "_projects_v_blocks_d_reviews" DROP COLUMN "link_type";
  ALTER TABLE "_projects_v_blocks_d_reviews" DROP COLUMN "link_new_tab";
  ALTER TABLE "_projects_v_blocks_d_reviews" DROP COLUMN "link_url";
  ALTER TABLE "_projects_v_blocks_d_reviews" DROP COLUMN "link_label";
  ALTER TABLE "_projects_v_blocks_d_brands_logos" DROP COLUMN "height";
  ALTER TABLE "_projects_v_blocks_d_quote" DROP COLUMN "footnote";
  ALTER TABLE "_projects_v_blocks_d_range" DROP COLUMN "show_estimate";
  ALTER TABLE "locations_blocks_d_hero" DROP COLUMN "subline";
  ALTER TABLE "locations_blocks_d_hero" DROP COLUMN "panel";
  ALTER TABLE "locations_blocks_d_reviews" DROP COLUMN "eyebrow";
  ALTER TABLE "locations_blocks_d_reviews" DROP COLUMN "link_type";
  ALTER TABLE "locations_blocks_d_reviews" DROP COLUMN "link_new_tab";
  ALTER TABLE "locations_blocks_d_reviews" DROP COLUMN "link_url";
  ALTER TABLE "locations_blocks_d_reviews" DROP COLUMN "link_label";
  ALTER TABLE "locations_blocks_d_brands_logos" DROP COLUMN "height";
  ALTER TABLE "locations_blocks_d_quote" DROP COLUMN "footnote";
  ALTER TABLE "locations_blocks_d_range" DROP COLUMN "show_estimate";
  ALTER TABLE "_locations_v_blocks_d_hero" DROP COLUMN "subline";
  ALTER TABLE "_locations_v_blocks_d_hero" DROP COLUMN "panel";
  ALTER TABLE "_locations_v_blocks_d_reviews" DROP COLUMN "eyebrow";
  ALTER TABLE "_locations_v_blocks_d_reviews" DROP COLUMN "link_type";
  ALTER TABLE "_locations_v_blocks_d_reviews" DROP COLUMN "link_new_tab";
  ALTER TABLE "_locations_v_blocks_d_reviews" DROP COLUMN "link_url";
  ALTER TABLE "_locations_v_blocks_d_reviews" DROP COLUMN "link_label";
  ALTER TABLE "_locations_v_blocks_d_brands_logos" DROP COLUMN "height";
  ALTER TABLE "_locations_v_blocks_d_quote" DROP COLUMN "footnote";
  ALTER TABLE "_locations_v_blocks_d_range" DROP COLUMN "show_estimate";
  ALTER TABLE "header_nav_items" DROP COLUMN "right";
  DROP TYPE "public"."enum_pages_blocks_d_hero_panel";
  DROP TYPE "public"."enum_pages_blocks_d_reviews_link_type";
  DROP TYPE "public"."enum_pages_blocks_d_panel_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_d_hero_panel";
  DROP TYPE "public"."enum__pages_v_blocks_d_reviews_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_d_panel_link_type";
  DROP TYPE "public"."enum_projects_blocks_d_hero_panel";
  DROP TYPE "public"."enum_projects_blocks_d_reviews_link_type";
  DROP TYPE "public"."enum_projects_blocks_d_panel_link_type";
  DROP TYPE "public"."enum__projects_v_blocks_d_hero_panel";
  DROP TYPE "public"."enum__projects_v_blocks_d_reviews_link_type";
  DROP TYPE "public"."enum__projects_v_blocks_d_panel_link_type";
  DROP TYPE "public"."enum_locations_blocks_d_hero_panel";
  DROP TYPE "public"."enum_locations_blocks_d_reviews_link_type";
  DROP TYPE "public"."enum_locations_blocks_d_panel_link_type";
  DROP TYPE "public"."enum__locations_v_blocks_d_hero_panel";
  DROP TYPE "public"."enum__locations_v_blocks_d_reviews_link_type";
  DROP TYPE "public"."enum__locations_v_blocks_d_panel_link_type";
  DROP TYPE "public"."enum_estimator_prices_fire";
  DROP TYPE "public"."enum_estimator_prices_tier";`)
}

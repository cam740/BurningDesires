import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_hero_background" AS ENUM('image', 'fire');
  CREATE TYPE "public"."enum_pages_blocks_logo_strip_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_background" AS ENUM('image', 'fire');
  CREATE TYPE "public"."enum__pages_v_blocks_logo_strip_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_projects_blocks_hero_background" AS ENUM('image', 'fire');
  CREATE TYPE "public"."enum_projects_blocks_logo_strip_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__projects_v_blocks_hero_background" AS ENUM('image', 'fire');
  CREATE TYPE "public"."enum__projects_v_blocks_logo_strip_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_locations_blocks_hero_background" AS ENUM('image', 'fire');
  CREATE TYPE "public"."enum_locations_blocks_logo_strip_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__locations_v_blocks_hero_background" AS ENUM('image', 'fire');
  CREATE TYPE "public"."enum__locations_v_blocks_logo_strip_link_type" AS ENUM('reference', 'custom');
  CREATE TABLE "pages_blocks_logo_strip_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"url" varchar
  );
  
  CREATE TABLE "pages_blocks_logo_strip" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"link_type" "enum_pages_blocks_logo_strip_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_logo_strip_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_logo_strip" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"link_type" "enum__pages_v_blocks_logo_strip_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_logo_strip_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"url" varchar
  );
  
  CREATE TABLE "projects_blocks_logo_strip" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"link_type" "enum_projects_blocks_logo_strip_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_logo_strip_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_logo_strip" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"link_type" "enum__projects_v_blocks_logo_strip_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_logo_strip_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"url" varchar
  );
  
  CREATE TABLE "locations_blocks_logo_strip" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"link_type" "enum_locations_blocks_logo_strip_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_logo_strip_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_logo_strip" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"link_type" "enum__locations_v_blocks_logo_strip_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "footer_accreditations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL,
  	"url" varchar
  );
  
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "background" "enum_pages_blocks_hero_background" DEFAULT 'image';
  ALTER TABLE "pages_blocks_faqs" ADD COLUMN "image_id" integer;
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "background" "enum__pages_v_blocks_hero_background" DEFAULT 'image';
  ALTER TABLE "_pages_v_blocks_faqs" ADD COLUMN "image_id" integer;
  ALTER TABLE "projects_blocks_hero" ADD COLUMN "background" "enum_projects_blocks_hero_background" DEFAULT 'image';
  ALTER TABLE "projects_blocks_faqs" ADD COLUMN "image_id" integer;
  ALTER TABLE "_projects_v_blocks_hero" ADD COLUMN "background" "enum__projects_v_blocks_hero_background" DEFAULT 'image';
  ALTER TABLE "_projects_v_blocks_faqs" ADD COLUMN "image_id" integer;
  ALTER TABLE "locations_blocks_hero" ADD COLUMN "background" "enum_locations_blocks_hero_background" DEFAULT 'image';
  ALTER TABLE "locations_blocks_faqs" ADD COLUMN "image_id" integer;
  ALTER TABLE "_locations_v_blocks_hero" ADD COLUMN "background" "enum__locations_v_blocks_hero_background" DEFAULT 'image';
  ALTER TABLE "_locations_v_blocks_faqs" ADD COLUMN "image_id" integer;
  ALTER TABLE "pages_blocks_logo_strip_logos" ADD CONSTRAINT "pages_blocks_logo_strip_logos_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_logo_strip_logos" ADD CONSTRAINT "pages_blocks_logo_strip_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_logo_strip"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_logo_strip" ADD CONSTRAINT "pages_blocks_logo_strip_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_logo_strip_logos" ADD CONSTRAINT "_pages_v_blocks_logo_strip_logos_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_logo_strip_logos" ADD CONSTRAINT "_pages_v_blocks_logo_strip_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_logo_strip"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_logo_strip" ADD CONSTRAINT "_pages_v_blocks_logo_strip_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_logo_strip_logos" ADD CONSTRAINT "projects_blocks_logo_strip_logos_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_logo_strip_logos" ADD CONSTRAINT "projects_blocks_logo_strip_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_logo_strip"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_logo_strip" ADD CONSTRAINT "projects_blocks_logo_strip_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_logo_strip_logos" ADD CONSTRAINT "_projects_v_blocks_logo_strip_logos_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_logo_strip_logos" ADD CONSTRAINT "_projects_v_blocks_logo_strip_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_logo_strip"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_logo_strip" ADD CONSTRAINT "_projects_v_blocks_logo_strip_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_logo_strip_logos" ADD CONSTRAINT "locations_blocks_logo_strip_logos_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "locations_blocks_logo_strip_logos" ADD CONSTRAINT "locations_blocks_logo_strip_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations_blocks_logo_strip"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_logo_strip" ADD CONSTRAINT "locations_blocks_logo_strip_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_logo_strip_logos" ADD CONSTRAINT "_locations_v_blocks_logo_strip_logos_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_logo_strip_logos" ADD CONSTRAINT "_locations_v_blocks_logo_strip_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v_blocks_logo_strip"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_logo_strip" ADD CONSTRAINT "_locations_v_blocks_logo_strip_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_accreditations" ADD CONSTRAINT "footer_accreditations_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "footer_accreditations" ADD CONSTRAINT "footer_accreditations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_logo_strip_logos_order_idx" ON "pages_blocks_logo_strip_logos" USING btree ("_order");
  CREATE INDEX "pages_blocks_logo_strip_logos_parent_id_idx" ON "pages_blocks_logo_strip_logos" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_logo_strip_logos_image_idx" ON "pages_blocks_logo_strip_logos" USING btree ("image_id");
  CREATE INDEX "pages_blocks_logo_strip_order_idx" ON "pages_blocks_logo_strip" USING btree ("_order");
  CREATE INDEX "pages_blocks_logo_strip_parent_id_idx" ON "pages_blocks_logo_strip" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_logo_strip_path_idx" ON "pages_blocks_logo_strip" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_logo_strip_logos_order_idx" ON "_pages_v_blocks_logo_strip_logos" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_logo_strip_logos_parent_id_idx" ON "_pages_v_blocks_logo_strip_logos" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_logo_strip_logos_image_idx" ON "_pages_v_blocks_logo_strip_logos" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_logo_strip_order_idx" ON "_pages_v_blocks_logo_strip" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_logo_strip_parent_id_idx" ON "_pages_v_blocks_logo_strip" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_logo_strip_path_idx" ON "_pages_v_blocks_logo_strip" USING btree ("_path");
  CREATE INDEX "projects_blocks_logo_strip_logos_order_idx" ON "projects_blocks_logo_strip_logos" USING btree ("_order");
  CREATE INDEX "projects_blocks_logo_strip_logos_parent_id_idx" ON "projects_blocks_logo_strip_logos" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_logo_strip_logos_image_idx" ON "projects_blocks_logo_strip_logos" USING btree ("image_id");
  CREATE INDEX "projects_blocks_logo_strip_order_idx" ON "projects_blocks_logo_strip" USING btree ("_order");
  CREATE INDEX "projects_blocks_logo_strip_parent_id_idx" ON "projects_blocks_logo_strip" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_logo_strip_path_idx" ON "projects_blocks_logo_strip" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_logo_strip_logos_order_idx" ON "_projects_v_blocks_logo_strip_logos" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_logo_strip_logos_parent_id_idx" ON "_projects_v_blocks_logo_strip_logos" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_logo_strip_logos_image_idx" ON "_projects_v_blocks_logo_strip_logos" USING btree ("image_id");
  CREATE INDEX "_projects_v_blocks_logo_strip_order_idx" ON "_projects_v_blocks_logo_strip" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_logo_strip_parent_id_idx" ON "_projects_v_blocks_logo_strip" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_logo_strip_path_idx" ON "_projects_v_blocks_logo_strip" USING btree ("_path");
  CREATE INDEX "locations_blocks_logo_strip_logos_order_idx" ON "locations_blocks_logo_strip_logos" USING btree ("_order");
  CREATE INDEX "locations_blocks_logo_strip_logos_parent_id_idx" ON "locations_blocks_logo_strip_logos" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_logo_strip_logos_image_idx" ON "locations_blocks_logo_strip_logos" USING btree ("image_id");
  CREATE INDEX "locations_blocks_logo_strip_order_idx" ON "locations_blocks_logo_strip" USING btree ("_order");
  CREATE INDEX "locations_blocks_logo_strip_parent_id_idx" ON "locations_blocks_logo_strip" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_logo_strip_path_idx" ON "locations_blocks_logo_strip" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_logo_strip_logos_order_idx" ON "_locations_v_blocks_logo_strip_logos" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_logo_strip_logos_parent_id_idx" ON "_locations_v_blocks_logo_strip_logos" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_logo_strip_logos_image_idx" ON "_locations_v_blocks_logo_strip_logos" USING btree ("image_id");
  CREATE INDEX "_locations_v_blocks_logo_strip_order_idx" ON "_locations_v_blocks_logo_strip" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_logo_strip_parent_id_idx" ON "_locations_v_blocks_logo_strip" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_logo_strip_path_idx" ON "_locations_v_blocks_logo_strip" USING btree ("_path");
  CREATE INDEX "footer_accreditations_order_idx" ON "footer_accreditations" USING btree ("_order");
  CREATE INDEX "footer_accreditations_parent_id_idx" ON "footer_accreditations" USING btree ("_parent_id");
  CREATE INDEX "footer_accreditations_image_idx" ON "footer_accreditations" USING btree ("image_id");
  ALTER TABLE "pages_blocks_faqs" ADD CONSTRAINT "pages_blocks_faqs_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faqs" ADD CONSTRAINT "_pages_v_blocks_faqs_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_faqs" ADD CONSTRAINT "projects_blocks_faqs_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_faqs" ADD CONSTRAINT "_projects_v_blocks_faqs_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "locations_blocks_faqs" ADD CONSTRAINT "locations_blocks_faqs_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_faqs" ADD CONSTRAINT "_locations_v_blocks_faqs_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_faqs_image_idx" ON "pages_blocks_faqs" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_faqs_image_idx" ON "_pages_v_blocks_faqs" USING btree ("image_id");
  CREATE INDEX "projects_blocks_faqs_image_idx" ON "projects_blocks_faqs" USING btree ("image_id");
  CREATE INDEX "_projects_v_blocks_faqs_image_idx" ON "_projects_v_blocks_faqs" USING btree ("image_id");
  CREATE INDEX "locations_blocks_faqs_image_idx" ON "locations_blocks_faqs" USING btree ("image_id");
  CREATE INDEX "_locations_v_blocks_faqs_image_idx" ON "_locations_v_blocks_faqs" USING btree ("image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_logo_strip_logos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_logo_strip" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_logo_strip_logos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_logo_strip" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_logo_strip_logos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_logo_strip" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_logo_strip_logos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_logo_strip" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_logo_strip_logos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_logo_strip" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_logo_strip_logos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_logo_strip" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_accreditations" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_logo_strip_logos" CASCADE;
  DROP TABLE "pages_blocks_logo_strip" CASCADE;
  DROP TABLE "_pages_v_blocks_logo_strip_logos" CASCADE;
  DROP TABLE "_pages_v_blocks_logo_strip" CASCADE;
  DROP TABLE "projects_blocks_logo_strip_logos" CASCADE;
  DROP TABLE "projects_blocks_logo_strip" CASCADE;
  DROP TABLE "_projects_v_blocks_logo_strip_logos" CASCADE;
  DROP TABLE "_projects_v_blocks_logo_strip" CASCADE;
  DROP TABLE "locations_blocks_logo_strip_logos" CASCADE;
  DROP TABLE "locations_blocks_logo_strip" CASCADE;
  DROP TABLE "_locations_v_blocks_logo_strip_logos" CASCADE;
  DROP TABLE "_locations_v_blocks_logo_strip" CASCADE;
  DROP TABLE "footer_accreditations" CASCADE;
  ALTER TABLE "pages_blocks_faqs" DROP CONSTRAINT "pages_blocks_faqs_image_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_faqs" DROP CONSTRAINT "_pages_v_blocks_faqs_image_id_media_id_fk";
  
  ALTER TABLE "projects_blocks_faqs" DROP CONSTRAINT "projects_blocks_faqs_image_id_media_id_fk";
  
  ALTER TABLE "_projects_v_blocks_faqs" DROP CONSTRAINT "_projects_v_blocks_faqs_image_id_media_id_fk";
  
  ALTER TABLE "locations_blocks_faqs" DROP CONSTRAINT "locations_blocks_faqs_image_id_media_id_fk";
  
  ALTER TABLE "_locations_v_blocks_faqs" DROP CONSTRAINT "_locations_v_blocks_faqs_image_id_media_id_fk";
  
  DROP INDEX "pages_blocks_faqs_image_idx";
  DROP INDEX "_pages_v_blocks_faqs_image_idx";
  DROP INDEX "projects_blocks_faqs_image_idx";
  DROP INDEX "_projects_v_blocks_faqs_image_idx";
  DROP INDEX "locations_blocks_faqs_image_idx";
  DROP INDEX "_locations_v_blocks_faqs_image_idx";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "background";
  ALTER TABLE "pages_blocks_faqs" DROP COLUMN "image_id";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "background";
  ALTER TABLE "_pages_v_blocks_faqs" DROP COLUMN "image_id";
  ALTER TABLE "projects_blocks_hero" DROP COLUMN "background";
  ALTER TABLE "projects_blocks_faqs" DROP COLUMN "image_id";
  ALTER TABLE "_projects_v_blocks_hero" DROP COLUMN "background";
  ALTER TABLE "_projects_v_blocks_faqs" DROP COLUMN "image_id";
  ALTER TABLE "locations_blocks_hero" DROP COLUMN "background";
  ALTER TABLE "locations_blocks_faqs" DROP COLUMN "image_id";
  ALTER TABLE "_locations_v_blocks_hero" DROP COLUMN "background";
  ALTER TABLE "_locations_v_blocks_faqs" DROP COLUMN "image_id";
  DROP TYPE "public"."enum_pages_blocks_hero_background";
  DROP TYPE "public"."enum_pages_blocks_logo_strip_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_hero_background";
  DROP TYPE "public"."enum__pages_v_blocks_logo_strip_link_type";
  DROP TYPE "public"."enum_projects_blocks_hero_background";
  DROP TYPE "public"."enum_projects_blocks_logo_strip_link_type";
  DROP TYPE "public"."enum__projects_v_blocks_hero_background";
  DROP TYPE "public"."enum__projects_v_blocks_logo_strip_link_type";
  DROP TYPE "public"."enum_locations_blocks_hero_background";
  DROP TYPE "public"."enum_locations_blocks_logo_strip_link_type";
  DROP TYPE "public"."enum__locations_v_blocks_hero_background";
  DROP TYPE "public"."enum__locations_v_blocks_logo_strip_link_type";`)
}

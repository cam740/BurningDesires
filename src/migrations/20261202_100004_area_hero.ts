import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_d_hero_text_color" AS ENUM('dark', 'light');
  CREATE TYPE "public"."enum_pages_blocks_d_hero_first_step" AS ENUM('default', 'tiles', 'dropdown');
  CREATE TYPE "public"."enum__pages_v_blocks_d_hero_text_color" AS ENUM('dark', 'light');
  CREATE TYPE "public"."enum__pages_v_blocks_d_hero_first_step" AS ENUM('default', 'tiles', 'dropdown');
  CREATE TYPE "public"."enum_projects_blocks_d_hero_text_color" AS ENUM('dark', 'light');
  CREATE TYPE "public"."enum_projects_blocks_d_hero_first_step" AS ENUM('default', 'tiles', 'dropdown');
  CREATE TYPE "public"."enum__projects_v_blocks_d_hero_text_color" AS ENUM('dark', 'light');
  CREATE TYPE "public"."enum__projects_v_blocks_d_hero_first_step" AS ENUM('default', 'tiles', 'dropdown');
  CREATE TYPE "public"."enum_locations_blocks_d_hero_text_color" AS ENUM('dark', 'light');
  CREATE TYPE "public"."enum_locations_blocks_d_hero_first_step" AS ENUM('default', 'tiles', 'dropdown');
  CREATE TYPE "public"."enum__locations_v_blocks_d_hero_text_color" AS ENUM('dark', 'light');
  CREATE TYPE "public"."enum__locations_v_blocks_d_hero_first_step" AS ENUM('default', 'tiles', 'dropdown');
  CREATE TYPE "public"."enum_settings_area_hero_text_color" AS ENUM('dark', 'light');
  CREATE TYPE "public"."enum_settings_area_hero_first_step" AS ENUM('tiles', 'dropdown');
  ALTER TABLE "pages_blocks_d_hero" ADD COLUMN "text_color" "enum_pages_blocks_d_hero_text_color" DEFAULT 'dark';
  ALTER TABLE "pages_blocks_d_hero" ADD COLUMN "overlay" boolean DEFAULT false;
  ALTER TABLE "pages_blocks_d_hero" ADD COLUMN "first_step" "enum_pages_blocks_d_hero_first_step" DEFAULT 'default';
  ALTER TABLE "_pages_v_blocks_d_hero" ADD COLUMN "text_color" "enum__pages_v_blocks_d_hero_text_color" DEFAULT 'dark';
  ALTER TABLE "_pages_v_blocks_d_hero" ADD COLUMN "overlay" boolean DEFAULT false;
  ALTER TABLE "_pages_v_blocks_d_hero" ADD COLUMN "first_step" "enum__pages_v_blocks_d_hero_first_step" DEFAULT 'default';
  ALTER TABLE "projects_blocks_d_hero" ADD COLUMN "text_color" "enum_projects_blocks_d_hero_text_color" DEFAULT 'dark';
  ALTER TABLE "projects_blocks_d_hero" ADD COLUMN "overlay" boolean DEFAULT false;
  ALTER TABLE "projects_blocks_d_hero" ADD COLUMN "first_step" "enum_projects_blocks_d_hero_first_step" DEFAULT 'default';
  ALTER TABLE "_projects_v_blocks_d_hero" ADD COLUMN "text_color" "enum__projects_v_blocks_d_hero_text_color" DEFAULT 'dark';
  ALTER TABLE "_projects_v_blocks_d_hero" ADD COLUMN "overlay" boolean DEFAULT false;
  ALTER TABLE "_projects_v_blocks_d_hero" ADD COLUMN "first_step" "enum__projects_v_blocks_d_hero_first_step" DEFAULT 'default';
  ALTER TABLE "locations_blocks_d_hero" ADD COLUMN "text_color" "enum_locations_blocks_d_hero_text_color" DEFAULT 'dark';
  ALTER TABLE "locations_blocks_d_hero" ADD COLUMN "overlay" boolean DEFAULT false;
  ALTER TABLE "locations_blocks_d_hero" ADD COLUMN "first_step" "enum_locations_blocks_d_hero_first_step" DEFAULT 'default';
  ALTER TABLE "_locations_v_blocks_d_hero" ADD COLUMN "text_color" "enum__locations_v_blocks_d_hero_text_color" DEFAULT 'dark';
  ALTER TABLE "_locations_v_blocks_d_hero" ADD COLUMN "overlay" boolean DEFAULT false;
  ALTER TABLE "_locations_v_blocks_d_hero" ADD COLUMN "first_step" "enum__locations_v_blocks_d_hero_first_step" DEFAULT 'default';
  ALTER TABLE "settings" ADD COLUMN "area_hero_eyebrow" varchar DEFAULT 'Fireplace supply and installation';
  ALTER TABLE "settings" ADD COLUMN "area_hero_image_id" integer;
  ALTER TABLE "settings" ADD COLUMN "area_hero_show_rating" boolean DEFAULT true;
  ALTER TABLE "settings" ADD COLUMN "area_hero_show_help_me_choose" boolean DEFAULT true;
  ALTER TABLE "settings" ADD COLUMN "area_hero_text_color" "enum_settings_area_hero_text_color" DEFAULT 'light';
  ALTER TABLE "settings" ADD COLUMN "area_hero_overlay" boolean DEFAULT true;
  ALTER TABLE "settings" ADD COLUMN "area_hero_first_step" "enum_settings_area_hero_first_step" DEFAULT 'tiles';
  ALTER TABLE "settings" ADD CONSTRAINT "settings_area_hero_image_id_media_id_fk" FOREIGN KEY ("area_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "settings_area_hero_area_hero_image_idx" ON "settings" USING btree ("area_hero_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "settings" DROP CONSTRAINT "settings_area_hero_image_id_media_id_fk";
  
  DROP INDEX "settings_area_hero_area_hero_image_idx";
  ALTER TABLE "pages_blocks_d_hero" DROP COLUMN "text_color";
  ALTER TABLE "pages_blocks_d_hero" DROP COLUMN "overlay";
  ALTER TABLE "pages_blocks_d_hero" DROP COLUMN "first_step";
  ALTER TABLE "_pages_v_blocks_d_hero" DROP COLUMN "text_color";
  ALTER TABLE "_pages_v_blocks_d_hero" DROP COLUMN "overlay";
  ALTER TABLE "_pages_v_blocks_d_hero" DROP COLUMN "first_step";
  ALTER TABLE "projects_blocks_d_hero" DROP COLUMN "text_color";
  ALTER TABLE "projects_blocks_d_hero" DROP COLUMN "overlay";
  ALTER TABLE "projects_blocks_d_hero" DROP COLUMN "first_step";
  ALTER TABLE "_projects_v_blocks_d_hero" DROP COLUMN "text_color";
  ALTER TABLE "_projects_v_blocks_d_hero" DROP COLUMN "overlay";
  ALTER TABLE "_projects_v_blocks_d_hero" DROP COLUMN "first_step";
  ALTER TABLE "locations_blocks_d_hero" DROP COLUMN "text_color";
  ALTER TABLE "locations_blocks_d_hero" DROP COLUMN "overlay";
  ALTER TABLE "locations_blocks_d_hero" DROP COLUMN "first_step";
  ALTER TABLE "_locations_v_blocks_d_hero" DROP COLUMN "text_color";
  ALTER TABLE "_locations_v_blocks_d_hero" DROP COLUMN "overlay";
  ALTER TABLE "_locations_v_blocks_d_hero" DROP COLUMN "first_step";
  ALTER TABLE "settings" DROP COLUMN "area_hero_eyebrow";
  ALTER TABLE "settings" DROP COLUMN "area_hero_image_id";
  ALTER TABLE "settings" DROP COLUMN "area_hero_show_rating";
  ALTER TABLE "settings" DROP COLUMN "area_hero_show_help_me_choose";
  ALTER TABLE "settings" DROP COLUMN "area_hero_text_color";
  ALTER TABLE "settings" DROP COLUMN "area_hero_overlay";
  ALTER TABLE "settings" DROP COLUMN "area_hero_first_step";
  DROP TYPE "public"."enum_pages_blocks_d_hero_text_color";
  DROP TYPE "public"."enum_pages_blocks_d_hero_first_step";
  DROP TYPE "public"."enum__pages_v_blocks_d_hero_text_color";
  DROP TYPE "public"."enum__pages_v_blocks_d_hero_first_step";
  DROP TYPE "public"."enum_projects_blocks_d_hero_text_color";
  DROP TYPE "public"."enum_projects_blocks_d_hero_first_step";
  DROP TYPE "public"."enum__projects_v_blocks_d_hero_text_color";
  DROP TYPE "public"."enum__projects_v_blocks_d_hero_first_step";
  DROP TYPE "public"."enum_locations_blocks_d_hero_text_color";
  DROP TYPE "public"."enum_locations_blocks_d_hero_first_step";
  DROP TYPE "public"."enum__locations_v_blocks_d_hero_text_color";
  DROP TYPE "public"."enum__locations_v_blocks_d_hero_first_step";
  DROP TYPE "public"."enum_settings_area_hero_text_color";
  DROP TYPE "public"."enum_settings_area_hero_first_step";`)
}

import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_d_hero_style" AS ENUM('home', 'page');
  CREATE TYPE "public"."enum_pages_blocks_d_hero_background" AS ENUM('image', 'fire');
  CREATE TYPE "public"."enum_pages_blocks_d_cards_style" AS ENUM('homeCats', 'homeStyles', 'benefits', 'range');
  CREATE TYPE "public"."enum_pages_blocks_d_brands_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_d_brands_help_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_d_projects_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_d_projects_links_link_appearance" AS ENUM('primary', 'outline', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_d_projects_style" AS ENUM('home', 'band');
  CREATE TYPE "public"."enum_pages_blocks_d_projects_panel_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_d_feature_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_d_feature_links_link_appearance" AS ENUM('primary', 'outline', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_d_feature_style" AS ENUM('home', 'card');
  CREATE TYPE "public"."enum_pages_blocks_d_steps_style" AS ENUM('home', 'why');
  CREATE TYPE "public"."enum_pages_blocks_d_timeline_panel_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_d_story_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_d_range_card_style" AS ENUM('cats', 'pcards');
  CREATE TYPE "public"."enum_pages_blocks_d_range_help_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_d_showroom_cards_links_style" AS ENUM('inline', 'list');
  CREATE TYPE "public"."enum_pages_blocks_d_showroom_cards_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_d_showroom_cards_button_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_d_showroom_style" AS ENUM('home', 'flow');
  CREATE TYPE "public"."enum_pages_blocks_d_showroom_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_d_faq_style" AS ENUM('home', 'flow');
  CREATE TYPE "public"."enum_pages_template" AS ENUM('none', 'main', 'services', 'location', 'about', 'contact');
  CREATE TYPE "public"."enum__pages_v_blocks_d_hero_style" AS ENUM('home', 'page');
  CREATE TYPE "public"."enum__pages_v_blocks_d_hero_background" AS ENUM('image', 'fire');
  CREATE TYPE "public"."enum__pages_v_blocks_d_cards_style" AS ENUM('homeCats', 'homeStyles', 'benefits', 'range');
  CREATE TYPE "public"."enum__pages_v_blocks_d_brands_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_d_brands_help_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_d_projects_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_d_projects_links_link_appearance" AS ENUM('primary', 'outline', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_d_projects_style" AS ENUM('home', 'band');
  CREATE TYPE "public"."enum__pages_v_blocks_d_projects_panel_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_d_feature_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_d_feature_links_link_appearance" AS ENUM('primary', 'outline', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_d_feature_style" AS ENUM('home', 'card');
  CREATE TYPE "public"."enum__pages_v_blocks_d_steps_style" AS ENUM('home', 'why');
  CREATE TYPE "public"."enum__pages_v_blocks_d_timeline_panel_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_d_story_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_d_range_card_style" AS ENUM('cats', 'pcards');
  CREATE TYPE "public"."enum__pages_v_blocks_d_range_help_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_d_showroom_cards_links_style" AS ENUM('inline', 'list');
  CREATE TYPE "public"."enum__pages_v_blocks_d_showroom_cards_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_d_showroom_cards_button_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_d_showroom_style" AS ENUM('home', 'flow');
  CREATE TYPE "public"."enum__pages_v_blocks_d_showroom_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_d_faq_style" AS ENUM('home', 'flow');
  CREATE TYPE "public"."enum__pages_v_version_template" AS ENUM('none', 'main', 'services', 'location', 'about', 'contact');
  CREATE TYPE "public"."enum_projects_blocks_d_hero_style" AS ENUM('home', 'page');
  CREATE TYPE "public"."enum_projects_blocks_d_hero_background" AS ENUM('image', 'fire');
  CREATE TYPE "public"."enum_projects_blocks_d_cards_style" AS ENUM('homeCats', 'homeStyles', 'benefits', 'range');
  CREATE TYPE "public"."enum_projects_blocks_d_brands_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_projects_blocks_d_brands_help_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_projects_blocks_d_projects_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_projects_blocks_d_projects_links_link_appearance" AS ENUM('primary', 'outline', 'dark');
  CREATE TYPE "public"."enum_projects_blocks_d_projects_style" AS ENUM('home', 'band');
  CREATE TYPE "public"."enum_projects_blocks_d_projects_panel_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_projects_blocks_d_feature_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_projects_blocks_d_feature_links_link_appearance" AS ENUM('primary', 'outline', 'dark');
  CREATE TYPE "public"."enum_projects_blocks_d_feature_style" AS ENUM('home', 'card');
  CREATE TYPE "public"."enum_projects_blocks_d_steps_style" AS ENUM('home', 'why');
  CREATE TYPE "public"."enum_projects_blocks_d_timeline_panel_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_projects_blocks_d_story_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_projects_blocks_d_range_card_style" AS ENUM('cats', 'pcards');
  CREATE TYPE "public"."enum_projects_blocks_d_range_help_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_projects_blocks_d_showroom_cards_links_style" AS ENUM('inline', 'list');
  CREATE TYPE "public"."enum_projects_blocks_d_showroom_cards_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_projects_blocks_d_showroom_cards_button_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_projects_blocks_d_showroom_style" AS ENUM('home', 'flow');
  CREATE TYPE "public"."enum_projects_blocks_d_showroom_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_projects_blocks_d_faq_style" AS ENUM('home', 'flow');
  CREATE TYPE "public"."enum_projects_template" AS ENUM('none', 'main', 'services', 'location', 'about', 'contact');
  CREATE TYPE "public"."enum__projects_v_blocks_d_hero_style" AS ENUM('home', 'page');
  CREATE TYPE "public"."enum__projects_v_blocks_d_hero_background" AS ENUM('image', 'fire');
  CREATE TYPE "public"."enum__projects_v_blocks_d_cards_style" AS ENUM('homeCats', 'homeStyles', 'benefits', 'range');
  CREATE TYPE "public"."enum__projects_v_blocks_d_brands_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__projects_v_blocks_d_brands_help_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__projects_v_blocks_d_projects_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__projects_v_blocks_d_projects_links_link_appearance" AS ENUM('primary', 'outline', 'dark');
  CREATE TYPE "public"."enum__projects_v_blocks_d_projects_style" AS ENUM('home', 'band');
  CREATE TYPE "public"."enum__projects_v_blocks_d_projects_panel_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__projects_v_blocks_d_feature_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__projects_v_blocks_d_feature_links_link_appearance" AS ENUM('primary', 'outline', 'dark');
  CREATE TYPE "public"."enum__projects_v_blocks_d_feature_style" AS ENUM('home', 'card');
  CREATE TYPE "public"."enum__projects_v_blocks_d_steps_style" AS ENUM('home', 'why');
  CREATE TYPE "public"."enum__projects_v_blocks_d_timeline_panel_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__projects_v_blocks_d_story_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__projects_v_blocks_d_range_card_style" AS ENUM('cats', 'pcards');
  CREATE TYPE "public"."enum__projects_v_blocks_d_range_help_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__projects_v_blocks_d_showroom_cards_links_style" AS ENUM('inline', 'list');
  CREATE TYPE "public"."enum__projects_v_blocks_d_showroom_cards_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__projects_v_blocks_d_showroom_cards_button_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__projects_v_blocks_d_showroom_style" AS ENUM('home', 'flow');
  CREATE TYPE "public"."enum__projects_v_blocks_d_showroom_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__projects_v_blocks_d_faq_style" AS ENUM('home', 'flow');
  CREATE TYPE "public"."enum__projects_v_version_template" AS ENUM('none', 'main', 'services', 'location', 'about', 'contact');
  CREATE TYPE "public"."enum_locations_blocks_d_hero_style" AS ENUM('home', 'page');
  CREATE TYPE "public"."enum_locations_blocks_d_hero_background" AS ENUM('image', 'fire');
  CREATE TYPE "public"."enum_locations_blocks_d_cards_style" AS ENUM('homeCats', 'homeStyles', 'benefits', 'range');
  CREATE TYPE "public"."enum_locations_blocks_d_brands_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_locations_blocks_d_brands_help_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_locations_blocks_d_projects_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_locations_blocks_d_projects_links_link_appearance" AS ENUM('primary', 'outline', 'dark');
  CREATE TYPE "public"."enum_locations_blocks_d_projects_style" AS ENUM('home', 'band');
  CREATE TYPE "public"."enum_locations_blocks_d_projects_panel_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_locations_blocks_d_feature_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_locations_blocks_d_feature_links_link_appearance" AS ENUM('primary', 'outline', 'dark');
  CREATE TYPE "public"."enum_locations_blocks_d_feature_style" AS ENUM('home', 'card');
  CREATE TYPE "public"."enum_locations_blocks_d_steps_style" AS ENUM('home', 'why');
  CREATE TYPE "public"."enum_locations_blocks_d_timeline_panel_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_locations_blocks_d_story_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_locations_blocks_d_range_card_style" AS ENUM('cats', 'pcards');
  CREATE TYPE "public"."enum_locations_blocks_d_range_help_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_locations_blocks_d_showroom_cards_links_style" AS ENUM('inline', 'list');
  CREATE TYPE "public"."enum_locations_blocks_d_showroom_cards_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_locations_blocks_d_showroom_cards_button_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_locations_blocks_d_showroom_style" AS ENUM('home', 'flow');
  CREATE TYPE "public"."enum_locations_blocks_d_showroom_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_locations_blocks_d_faq_style" AS ENUM('home', 'flow');
  CREATE TYPE "public"."enum_locations_template" AS ENUM('none', 'main', 'services', 'location', 'about', 'contact');
  CREATE TYPE "public"."enum__locations_v_blocks_d_hero_style" AS ENUM('home', 'page');
  CREATE TYPE "public"."enum__locations_v_blocks_d_hero_background" AS ENUM('image', 'fire');
  CREATE TYPE "public"."enum__locations_v_blocks_d_cards_style" AS ENUM('homeCats', 'homeStyles', 'benefits', 'range');
  CREATE TYPE "public"."enum__locations_v_blocks_d_brands_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__locations_v_blocks_d_brands_help_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__locations_v_blocks_d_projects_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__locations_v_blocks_d_projects_links_link_appearance" AS ENUM('primary', 'outline', 'dark');
  CREATE TYPE "public"."enum__locations_v_blocks_d_projects_style" AS ENUM('home', 'band');
  CREATE TYPE "public"."enum__locations_v_blocks_d_projects_panel_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__locations_v_blocks_d_feature_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__locations_v_blocks_d_feature_links_link_appearance" AS ENUM('primary', 'outline', 'dark');
  CREATE TYPE "public"."enum__locations_v_blocks_d_feature_style" AS ENUM('home', 'card');
  CREATE TYPE "public"."enum__locations_v_blocks_d_steps_style" AS ENUM('home', 'why');
  CREATE TYPE "public"."enum__locations_v_blocks_d_timeline_panel_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__locations_v_blocks_d_story_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__locations_v_blocks_d_range_card_style" AS ENUM('cats', 'pcards');
  CREATE TYPE "public"."enum__locations_v_blocks_d_range_help_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__locations_v_blocks_d_showroom_cards_links_style" AS ENUM('inline', 'list');
  CREATE TYPE "public"."enum__locations_v_blocks_d_showroom_cards_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__locations_v_blocks_d_showroom_cards_button_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__locations_v_blocks_d_showroom_style" AS ENUM('home', 'flow');
  CREATE TYPE "public"."enum__locations_v_blocks_d_showroom_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__locations_v_blocks_d_faq_style" AS ENUM('home', 'flow');
  CREATE TYPE "public"."enum__locations_v_version_template" AS ENUM('none', 'main', 'services', 'location', 'about', 'contact');
  CREATE TYPE "public"."enum_settings_help_me_choose_first_step" AS ENUM('dropdown', 'tiles');
  CREATE TABLE "pages_blocks_d_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_pages_blocks_d_hero_style" DEFAULT 'page',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"breadcrumb_label" varchar,
  	"background" "enum_pages_blocks_d_hero_background" DEFAULT 'image',
  	"image_id" integer,
  	"image_position" varchar,
  	"show_rating" boolean DEFAULT true,
  	"show_help_me_choose" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_d_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"show_all_link" boolean DEFAULT true,
  	"show_trust" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_d_trust" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_d_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"text" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "pages_blocks_d_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_pages_blocks_d_cards_style" DEFAULT 'homeCats',
  	"alt" boolean DEFAULT false,
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_d_brands_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"url" varchar
  );
  
  CREATE TABLE "pages_blocks_d_brands" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"link_type" "enum_pages_blocks_d_brands_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"help_title" varchar,
  	"help_text" varchar,
  	"help_link_type" "enum_pages_blocks_d_brands_help_link_type" DEFAULT 'custom',
  	"help_link_new_tab" boolean,
  	"help_link_url" varchar,
  	"help_link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_d_projects_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_d_projects_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_d_projects_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "pages_blocks_d_projects_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"text" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "pages_blocks_d_projects" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_pages_blocks_d_projects_style" DEFAULT 'home',
  	"heading" varchar,
  	"panel_eyebrow" varchar,
  	"panel_title" varchar,
  	"panel_url" varchar,
  	"panel_text" jsonb,
  	"panel_link_type" "enum_pages_blocks_d_projects_panel_link_type" DEFAULT 'custom',
  	"panel_link_new_tab" boolean,
  	"panel_link_url" varchar,
  	"panel_link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_d_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"form_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_d_feature_hours" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "pages_blocks_d_feature_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_d_feature_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_d_feature_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "pages_blocks_d_feature" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_pages_blocks_d_feature_style" DEFAULT 'card',
  	"alt" boolean DEFAULT false,
  	"image_id" integer,
  	"heading" varchar,
  	"content" jsonb,
  	"hours_title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_d_steps_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_d_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_pages_blocks_d_steps_style" DEFAULT 'why',
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_d_timeline_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_d_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"panel_title" varchar,
  	"panel_content" jsonb,
  	"panel_link_type" "enum_pages_blocks_d_timeline_panel_link_type" DEFAULT 'custom',
  	"panel_link_new_tab" boolean,
  	"panel_link_url" varchar,
  	"panel_link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_d_story_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_d_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"lead" varchar,
  	"link_type" "enum_pages_blocks_d_story_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_d_range_pills" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "pages_blocks_d_range_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"text" jsonb,
  	"url" varchar
  );
  
  CREATE TABLE "pages_blocks_d_range" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"card_style" "enum_pages_blocks_d_range_card_style" DEFAULT 'cats',
  	"heading" varchar,
  	"lead" varchar,
  	"aside_title" varchar,
  	"aside_text" varchar,
  	"aside_image_id" integer,
  	"aside_content" jsonb,
  	"help_title" varchar,
  	"help_text" varchar,
  	"help_link_type" "enum_pages_blocks_d_range_help_link_type" DEFAULT 'custom',
  	"help_link_new_tab" boolean,
  	"help_link_url" varchar,
  	"help_link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_d_showroom_cards_hours" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "pages_blocks_d_showroom_cards_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "pages_blocks_d_showroom_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" jsonb,
  	"links_style" "enum_pages_blocks_d_showroom_cards_links_style" DEFAULT 'inline',
  	"link_type" "enum_pages_blocks_d_showroom_cards_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"button_type" "enum_pages_blocks_d_showroom_cards_button_type" DEFAULT 'custom',
  	"button_new_tab" boolean,
  	"button_url" varchar,
  	"button_label" varchar
  );
  
  CREATE TABLE "pages_blocks_d_showroom_chips" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "pages_blocks_d_showroom_areas" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "pages_blocks_d_showroom" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_pages_blocks_d_showroom_style" DEFAULT 'flow',
  	"alt" boolean DEFAULT false,
  	"heading" varchar,
  	"intro" varchar,
  	"image_id" integer,
  	"map_url" varchar,
  	"link_type" "enum_pages_blocks_d_showroom_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"chips_title" varchar,
  	"areas_title" varchar,
  	"note" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_d_faq_questions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb
  );
  
  CREATE TABLE "pages_blocks_d_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_pages_blocks_d_faq_style" DEFAULT 'flow',
  	"heading" varchar,
  	"image_id" integer,
  	"image_position" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_d_blog" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_d_instagram" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__pages_v_blocks_d_hero_style" DEFAULT 'page',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"breadcrumb_label" varchar,
  	"background" "enum__pages_v_blocks_d_hero_background" DEFAULT 'image',
  	"image_id" integer,
  	"image_position" varchar,
  	"show_rating" boolean DEFAULT true,
  	"show_help_me_choose" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"show_all_link" boolean DEFAULT true,
  	"show_trust" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_trust" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"text" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__pages_v_blocks_d_cards_style" DEFAULT 'homeCats',
  	"alt" boolean DEFAULT false,
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_brands_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_brands" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"link_type" "enum__pages_v_blocks_d_brands_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"help_title" varchar,
  	"help_text" varchar,
  	"help_link_type" "enum__pages_v_blocks_d_brands_help_link_type" DEFAULT 'custom',
  	"help_link_new_tab" boolean,
  	"help_link_url" varchar,
  	"help_link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_projects_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_d_projects_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_d_projects_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_projects_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"text" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_projects" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__pages_v_blocks_d_projects_style" DEFAULT 'home',
  	"heading" varchar,
  	"panel_eyebrow" varchar,
  	"panel_title" varchar,
  	"panel_url" varchar,
  	"panel_text" jsonb,
  	"panel_link_type" "enum__pages_v_blocks_d_projects_panel_link_type" DEFAULT 'custom',
  	"panel_link_new_tab" boolean,
  	"panel_link_url" varchar,
  	"panel_link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"form_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_feature_hours" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_feature_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_d_feature_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_d_feature_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_feature" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__pages_v_blocks_d_feature_style" DEFAULT 'card',
  	"alt" boolean DEFAULT false,
  	"image_id" integer,
  	"heading" varchar,
  	"content" jsonb,
  	"hours_title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_steps_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__pages_v_blocks_d_steps_style" DEFAULT 'why',
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_timeline_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"panel_title" varchar,
  	"panel_content" jsonb,
  	"panel_link_type" "enum__pages_v_blocks_d_timeline_panel_link_type" DEFAULT 'custom',
  	"panel_link_new_tab" boolean,
  	"panel_link_url" varchar,
  	"panel_link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_story_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"lead" varchar,
  	"link_type" "enum__pages_v_blocks_d_story_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_range_pills" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_range_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"text" jsonb,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_range" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"card_style" "enum__pages_v_blocks_d_range_card_style" DEFAULT 'cats',
  	"heading" varchar,
  	"lead" varchar,
  	"aside_title" varchar,
  	"aside_text" varchar,
  	"aside_image_id" integer,
  	"aside_content" jsonb,
  	"help_title" varchar,
  	"help_text" varchar,
  	"help_link_type" "enum__pages_v_blocks_d_range_help_link_type" DEFAULT 'custom',
  	"help_link_new_tab" boolean,
  	"help_link_url" varchar,
  	"help_link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_showroom_cards_hours" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_showroom_cards_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_showroom_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" jsonb,
  	"links_style" "enum__pages_v_blocks_d_showroom_cards_links_style" DEFAULT 'inline',
  	"link_type" "enum__pages_v_blocks_d_showroom_cards_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"button_type" "enum__pages_v_blocks_d_showroom_cards_button_type" DEFAULT 'custom',
  	"button_new_tab" boolean,
  	"button_url" varchar,
  	"button_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_showroom_chips" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_showroom_areas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_showroom" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__pages_v_blocks_d_showroom_style" DEFAULT 'flow',
  	"alt" boolean DEFAULT false,
  	"heading" varchar,
  	"intro" varchar,
  	"image_id" integer,
  	"map_url" varchar,
  	"link_type" "enum__pages_v_blocks_d_showroom_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"chips_title" varchar,
  	"areas_title" varchar,
  	"note" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_faq_questions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__pages_v_blocks_d_faq_style" DEFAULT 'flow',
  	"heading" varchar,
  	"image_id" integer,
  	"image_position" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_blog" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_d_instagram" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_d_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_projects_blocks_d_hero_style" DEFAULT 'page',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"breadcrumb_label" varchar,
  	"background" "enum_projects_blocks_d_hero_background" DEFAULT 'image',
  	"image_id" integer,
  	"image_position" varchar,
  	"show_rating" boolean DEFAULT true,
  	"show_help_me_choose" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_d_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"show_all_link" boolean DEFAULT true,
  	"show_trust" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_d_trust" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_d_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"text" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "projects_blocks_d_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_projects_blocks_d_cards_style" DEFAULT 'homeCats',
  	"alt" boolean DEFAULT false,
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_d_brands_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"url" varchar
  );
  
  CREATE TABLE "projects_blocks_d_brands" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"link_type" "enum_projects_blocks_d_brands_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"help_title" varchar,
  	"help_text" varchar,
  	"help_link_type" "enum_projects_blocks_d_brands_help_link_type" DEFAULT 'custom',
  	"help_link_new_tab" boolean,
  	"help_link_url" varchar,
  	"help_link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_d_projects_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_projects_blocks_d_projects_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_projects_blocks_d_projects_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "projects_blocks_d_projects_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"text" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "projects_blocks_d_projects" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_projects_blocks_d_projects_style" DEFAULT 'home',
  	"heading" varchar,
  	"panel_eyebrow" varchar,
  	"panel_title" varchar,
  	"panel_url" varchar,
  	"panel_text" jsonb,
  	"panel_link_type" "enum_projects_blocks_d_projects_panel_link_type" DEFAULT 'custom',
  	"panel_link_new_tab" boolean,
  	"panel_link_url" varchar,
  	"panel_link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_d_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"form_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_d_feature_hours" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "projects_blocks_d_feature_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_projects_blocks_d_feature_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_projects_blocks_d_feature_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "projects_blocks_d_feature" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_projects_blocks_d_feature_style" DEFAULT 'card',
  	"alt" boolean DEFAULT false,
  	"image_id" integer,
  	"heading" varchar,
  	"content" jsonb,
  	"hours_title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_d_steps_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "projects_blocks_d_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_projects_blocks_d_steps_style" DEFAULT 'why',
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_d_timeline_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "projects_blocks_d_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"panel_title" varchar,
  	"panel_content" jsonb,
  	"panel_link_type" "enum_projects_blocks_d_timeline_panel_link_type" DEFAULT 'custom',
  	"panel_link_new_tab" boolean,
  	"panel_link_url" varchar,
  	"panel_link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_d_story_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "projects_blocks_d_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"lead" varchar,
  	"link_type" "enum_projects_blocks_d_story_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_d_range_pills" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "projects_blocks_d_range_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"text" jsonb,
  	"url" varchar
  );
  
  CREATE TABLE "projects_blocks_d_range" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"card_style" "enum_projects_blocks_d_range_card_style" DEFAULT 'cats',
  	"heading" varchar,
  	"lead" varchar,
  	"aside_title" varchar,
  	"aside_text" varchar,
  	"aside_image_id" integer,
  	"aside_content" jsonb,
  	"help_title" varchar,
  	"help_text" varchar,
  	"help_link_type" "enum_projects_blocks_d_range_help_link_type" DEFAULT 'custom',
  	"help_link_new_tab" boolean,
  	"help_link_url" varchar,
  	"help_link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_d_showroom_cards_hours" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "projects_blocks_d_showroom_cards_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "projects_blocks_d_showroom_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" jsonb,
  	"links_style" "enum_projects_blocks_d_showroom_cards_links_style" DEFAULT 'inline',
  	"link_type" "enum_projects_blocks_d_showroom_cards_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"button_type" "enum_projects_blocks_d_showroom_cards_button_type" DEFAULT 'custom',
  	"button_new_tab" boolean,
  	"button_url" varchar,
  	"button_label" varchar
  );
  
  CREATE TABLE "projects_blocks_d_showroom_chips" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "projects_blocks_d_showroom_areas" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "projects_blocks_d_showroom" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_projects_blocks_d_showroom_style" DEFAULT 'flow',
  	"alt" boolean DEFAULT false,
  	"heading" varchar,
  	"intro" varchar,
  	"image_id" integer,
  	"map_url" varchar,
  	"link_type" "enum_projects_blocks_d_showroom_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"chips_title" varchar,
  	"areas_title" varchar,
  	"note" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_d_faq_questions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb
  );
  
  CREATE TABLE "projects_blocks_d_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_projects_blocks_d_faq_style" DEFAULT 'flow',
  	"heading" varchar,
  	"image_id" integer,
  	"image_position" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_d_blog" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_d_instagram" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__projects_v_blocks_d_hero_style" DEFAULT 'page',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"breadcrumb_label" varchar,
  	"background" "enum__projects_v_blocks_d_hero_background" DEFAULT 'image',
  	"image_id" integer,
  	"image_position" varchar,
  	"show_rating" boolean DEFAULT true,
  	"show_help_me_choose" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"show_all_link" boolean DEFAULT true,
  	"show_trust" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_trust" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"text" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__projects_v_blocks_d_cards_style" DEFAULT 'homeCats',
  	"alt" boolean DEFAULT false,
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_brands_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_brands" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"link_type" "enum__projects_v_blocks_d_brands_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"help_title" varchar,
  	"help_text" varchar,
  	"help_link_type" "enum__projects_v_blocks_d_brands_help_link_type" DEFAULT 'custom',
  	"help_link_new_tab" boolean,
  	"help_link_url" varchar,
  	"help_link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_projects_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__projects_v_blocks_d_projects_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__projects_v_blocks_d_projects_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_projects_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"text" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_projects" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__projects_v_blocks_d_projects_style" DEFAULT 'home',
  	"heading" varchar,
  	"panel_eyebrow" varchar,
  	"panel_title" varchar,
  	"panel_url" varchar,
  	"panel_text" jsonb,
  	"panel_link_type" "enum__projects_v_blocks_d_projects_panel_link_type" DEFAULT 'custom',
  	"panel_link_new_tab" boolean,
  	"panel_link_url" varchar,
  	"panel_link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"form_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_feature_hours" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_feature_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__projects_v_blocks_d_feature_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__projects_v_blocks_d_feature_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_feature" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__projects_v_blocks_d_feature_style" DEFAULT 'card',
  	"alt" boolean DEFAULT false,
  	"image_id" integer,
  	"heading" varchar,
  	"content" jsonb,
  	"hours_title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_steps_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__projects_v_blocks_d_steps_style" DEFAULT 'why',
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_timeline_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"panel_title" varchar,
  	"panel_content" jsonb,
  	"panel_link_type" "enum__projects_v_blocks_d_timeline_panel_link_type" DEFAULT 'custom',
  	"panel_link_new_tab" boolean,
  	"panel_link_url" varchar,
  	"panel_link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_story_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"lead" varchar,
  	"link_type" "enum__projects_v_blocks_d_story_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_range_pills" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_range_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"text" jsonb,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_range" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"card_style" "enum__projects_v_blocks_d_range_card_style" DEFAULT 'cats',
  	"heading" varchar,
  	"lead" varchar,
  	"aside_title" varchar,
  	"aside_text" varchar,
  	"aside_image_id" integer,
  	"aside_content" jsonb,
  	"help_title" varchar,
  	"help_text" varchar,
  	"help_link_type" "enum__projects_v_blocks_d_range_help_link_type" DEFAULT 'custom',
  	"help_link_new_tab" boolean,
  	"help_link_url" varchar,
  	"help_link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_showroom_cards_hours" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_showroom_cards_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_showroom_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" jsonb,
  	"links_style" "enum__projects_v_blocks_d_showroom_cards_links_style" DEFAULT 'inline',
  	"link_type" "enum__projects_v_blocks_d_showroom_cards_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"button_type" "enum__projects_v_blocks_d_showroom_cards_button_type" DEFAULT 'custom',
  	"button_new_tab" boolean,
  	"button_url" varchar,
  	"button_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_showroom_chips" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_showroom_areas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_showroom" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__projects_v_blocks_d_showroom_style" DEFAULT 'flow',
  	"alt" boolean DEFAULT false,
  	"heading" varchar,
  	"intro" varchar,
  	"image_id" integer,
  	"map_url" varchar,
  	"link_type" "enum__projects_v_blocks_d_showroom_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"chips_title" varchar,
  	"areas_title" varchar,
  	"note" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_faq_questions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__projects_v_blocks_d_faq_style" DEFAULT 'flow',
  	"heading" varchar,
  	"image_id" integer,
  	"image_position" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_blog" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_d_instagram" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_d_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_locations_blocks_d_hero_style" DEFAULT 'page',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"breadcrumb_label" varchar,
  	"background" "enum_locations_blocks_d_hero_background" DEFAULT 'image',
  	"image_id" integer,
  	"image_position" varchar,
  	"show_rating" boolean DEFAULT true,
  	"show_help_me_choose" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_d_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"show_all_link" boolean DEFAULT true,
  	"show_trust" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_d_trust" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_d_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"text" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "locations_blocks_d_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_locations_blocks_d_cards_style" DEFAULT 'homeCats',
  	"alt" boolean DEFAULT false,
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_d_brands_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"url" varchar
  );
  
  CREATE TABLE "locations_blocks_d_brands" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"link_type" "enum_locations_blocks_d_brands_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"help_title" varchar,
  	"help_text" varchar,
  	"help_link_type" "enum_locations_blocks_d_brands_help_link_type" DEFAULT 'custom',
  	"help_link_new_tab" boolean,
  	"help_link_url" varchar,
  	"help_link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_d_projects_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_locations_blocks_d_projects_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_locations_blocks_d_projects_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "locations_blocks_d_projects_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"text" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "locations_blocks_d_projects" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_locations_blocks_d_projects_style" DEFAULT 'home',
  	"heading" varchar,
  	"panel_eyebrow" varchar,
  	"panel_title" varchar,
  	"panel_url" varchar,
  	"panel_text" jsonb,
  	"panel_link_type" "enum_locations_blocks_d_projects_panel_link_type" DEFAULT 'custom',
  	"panel_link_new_tab" boolean,
  	"panel_link_url" varchar,
  	"panel_link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_d_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"form_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_d_feature_hours" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "locations_blocks_d_feature_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_locations_blocks_d_feature_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_locations_blocks_d_feature_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "locations_blocks_d_feature" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_locations_blocks_d_feature_style" DEFAULT 'card',
  	"alt" boolean DEFAULT false,
  	"image_id" integer,
  	"heading" varchar,
  	"content" jsonb,
  	"hours_title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_d_steps_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "locations_blocks_d_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_locations_blocks_d_steps_style" DEFAULT 'why',
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_d_timeline_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "locations_blocks_d_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"panel_title" varchar,
  	"panel_content" jsonb,
  	"panel_link_type" "enum_locations_blocks_d_timeline_panel_link_type" DEFAULT 'custom',
  	"panel_link_new_tab" boolean,
  	"panel_link_url" varchar,
  	"panel_link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_d_story_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "locations_blocks_d_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"lead" varchar,
  	"link_type" "enum_locations_blocks_d_story_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_d_range_pills" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "locations_blocks_d_range_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"text" jsonb,
  	"url" varchar
  );
  
  CREATE TABLE "locations_blocks_d_range" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"card_style" "enum_locations_blocks_d_range_card_style" DEFAULT 'cats',
  	"heading" varchar,
  	"lead" varchar,
  	"aside_title" varchar,
  	"aside_text" varchar,
  	"aside_image_id" integer,
  	"aside_content" jsonb,
  	"help_title" varchar,
  	"help_text" varchar,
  	"help_link_type" "enum_locations_blocks_d_range_help_link_type" DEFAULT 'custom',
  	"help_link_new_tab" boolean,
  	"help_link_url" varchar,
  	"help_link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_d_showroom_cards_hours" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "locations_blocks_d_showroom_cards_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "locations_blocks_d_showroom_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" jsonb,
  	"links_style" "enum_locations_blocks_d_showroom_cards_links_style" DEFAULT 'inline',
  	"link_type" "enum_locations_blocks_d_showroom_cards_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"button_type" "enum_locations_blocks_d_showroom_cards_button_type" DEFAULT 'custom',
  	"button_new_tab" boolean,
  	"button_url" varchar,
  	"button_label" varchar
  );
  
  CREATE TABLE "locations_blocks_d_showroom_chips" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "locations_blocks_d_showroom_areas" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "locations_blocks_d_showroom" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_locations_blocks_d_showroom_style" DEFAULT 'flow',
  	"alt" boolean DEFAULT false,
  	"heading" varchar,
  	"intro" varchar,
  	"image_id" integer,
  	"map_url" varchar,
  	"link_type" "enum_locations_blocks_d_showroom_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"chips_title" varchar,
  	"areas_title" varchar,
  	"note" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_d_faq_questions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb
  );
  
  CREATE TABLE "locations_blocks_d_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_locations_blocks_d_faq_style" DEFAULT 'flow',
  	"heading" varchar,
  	"image_id" integer,
  	"image_position" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_d_blog" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_d_instagram" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__locations_v_blocks_d_hero_style" DEFAULT 'page',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"breadcrumb_label" varchar,
  	"background" "enum__locations_v_blocks_d_hero_background" DEFAULT 'image',
  	"image_id" integer,
  	"image_position" varchar,
  	"show_rating" boolean DEFAULT true,
  	"show_help_me_choose" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"show_all_link" boolean DEFAULT true,
  	"show_trust" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_trust" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"text" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__locations_v_blocks_d_cards_style" DEFAULT 'homeCats',
  	"alt" boolean DEFAULT false,
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_brands_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_brands" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"link_type" "enum__locations_v_blocks_d_brands_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"help_title" varchar,
  	"help_text" varchar,
  	"help_link_type" "enum__locations_v_blocks_d_brands_help_link_type" DEFAULT 'custom',
  	"help_link_new_tab" boolean,
  	"help_link_url" varchar,
  	"help_link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_projects_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__locations_v_blocks_d_projects_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__locations_v_blocks_d_projects_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_projects_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"text" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_projects" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__locations_v_blocks_d_projects_style" DEFAULT 'home',
  	"heading" varchar,
  	"panel_eyebrow" varchar,
  	"panel_title" varchar,
  	"panel_url" varchar,
  	"panel_text" jsonb,
  	"panel_link_type" "enum__locations_v_blocks_d_projects_panel_link_type" DEFAULT 'custom',
  	"panel_link_new_tab" boolean,
  	"panel_link_url" varchar,
  	"panel_link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"form_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_feature_hours" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_feature_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__locations_v_blocks_d_feature_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__locations_v_blocks_d_feature_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_feature" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__locations_v_blocks_d_feature_style" DEFAULT 'card',
  	"alt" boolean DEFAULT false,
  	"image_id" integer,
  	"heading" varchar,
  	"content" jsonb,
  	"hours_title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_steps_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__locations_v_blocks_d_steps_style" DEFAULT 'why',
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_timeline_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"panel_title" varchar,
  	"panel_content" jsonb,
  	"panel_link_type" "enum__locations_v_blocks_d_timeline_panel_link_type" DEFAULT 'custom',
  	"panel_link_new_tab" boolean,
  	"panel_link_url" varchar,
  	"panel_link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_story_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"lead" varchar,
  	"link_type" "enum__locations_v_blocks_d_story_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_range_pills" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_range_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"text" jsonb,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_range" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"card_style" "enum__locations_v_blocks_d_range_card_style" DEFAULT 'cats',
  	"heading" varchar,
  	"lead" varchar,
  	"aside_title" varchar,
  	"aside_text" varchar,
  	"aside_image_id" integer,
  	"aside_content" jsonb,
  	"help_title" varchar,
  	"help_text" varchar,
  	"help_link_type" "enum__locations_v_blocks_d_range_help_link_type" DEFAULT 'custom',
  	"help_link_new_tab" boolean,
  	"help_link_url" varchar,
  	"help_link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_showroom_cards_hours" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_showroom_cards_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_showroom_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" jsonb,
  	"links_style" "enum__locations_v_blocks_d_showroom_cards_links_style" DEFAULT 'inline',
  	"link_type" "enum__locations_v_blocks_d_showroom_cards_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"button_type" "enum__locations_v_blocks_d_showroom_cards_button_type" DEFAULT 'custom',
  	"button_new_tab" boolean,
  	"button_url" varchar,
  	"button_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_showroom_chips" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_showroom_areas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_showroom" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__locations_v_blocks_d_showroom_style" DEFAULT 'flow',
  	"alt" boolean DEFAULT false,
  	"heading" varchar,
  	"intro" varchar,
  	"image_id" integer,
  	"map_url" varchar,
  	"link_type" "enum__locations_v_blocks_d_showroom_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"chips_title" varchar,
  	"areas_title" varchar,
  	"note" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_faq_questions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__locations_v_blocks_d_faq_style" DEFAULT 'flow',
  	"heading" varchar,
  	"image_id" integer,
  	"image_position" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_blog" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_d_instagram" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "header_mobile_nav" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar
  );
  
  CREATE TABLE "footer_hours" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "settings_trust_strip" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"label" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "settings_help_me_choose_tile_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"image_id" integer
  );
  
  ALTER TABLE "pages" ADD COLUMN "template" "enum_pages_template" DEFAULT 'none';
  ALTER TABLE "_pages_v" ADD COLUMN "version_template" "enum__pages_v_version_template" DEFAULT 'none';
  ALTER TABLE "projects" ADD COLUMN "template" "enum_projects_template" DEFAULT 'none';
  ALTER TABLE "_projects_v" ADD COLUMN "version_template" "enum__projects_v_version_template" DEFAULT 'none';
  ALTER TABLE "locations" ADD COLUMN "template" "enum_locations_template" DEFAULT 'none';
  ALTER TABLE "_locations_v" ADD COLUMN "version_template" "enum__locations_v_version_template" DEFAULT 'none';
  ALTER TABLE "posts" ADD COLUMN "sidebar_card_image_id" integer;
  ALTER TABLE "posts" ADD COLUMN "sidebar_card_title" varchar;
  ALTER TABLE "posts" ADD COLUMN "sidebar_card_url" varchar;
  ALTER TABLE "posts" ADD COLUMN "sidebar_card_text" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_sidebar_card_image_id" integer;
  ALTER TABLE "_posts_v" ADD COLUMN "version_sidebar_card_title" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_sidebar_card_url" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_sidebar_card_text" varchar;
  ALTER TABLE "reviews" ADD COLUMN "date" timestamp(3) with time zone;
  ALTER TABLE "header" ADD COLUMN "mobile_bar_call_label" varchar DEFAULT 'Call';
  ALTER TABLE "header" ADD COLUMN "mobile_bar_label" varchar DEFAULT 'Book a consultation';
  ALTER TABLE "header" ADD COLUMN "mobile_bar_url" varchar DEFAULT '/contact-us';
  ALTER TABLE "footer_accreditations" ADD COLUMN "stars" boolean DEFAULT false;
  ALTER TABLE "settings" ADD COLUMN "rating_label" varchar DEFAULT 'Rated on Google';
  ALTER TABLE "settings" ADD COLUMN "reviews_link_label" varchar DEFAULT 'Read all reviews on';
  ALTER TABLE "settings" ADD COLUMN "help_me_choose_form_id" integer;
  ALTER TABLE "settings" ADD COLUMN "help_me_choose_title" varchar DEFAULT 'Help me choose';
  ALTER TABLE "settings" ADD COLUMN "help_me_choose_step2_title" varchar DEFAULT 'Tell us about your home';
  ALTER TABLE "settings" ADD COLUMN "help_me_choose_step3_title" varchar DEFAULT 'Where should we send your ideas?';
  ALTER TABLE "settings" ADD COLUMN "help_me_choose_next_label" varchar DEFAULT 'Next';
  ALTER TABLE "settings" ADD COLUMN "help_me_choose_back_label" varchar DEFAULT 'Back';
  ALTER TABLE "settings" ADD COLUMN "help_me_choose_call_label" varchar DEFAULT 'or call';
  ALTER TABLE "settings" ADD COLUMN "help_me_choose_send_another_label" varchar DEFAULT 'Send another';
  ALTER TABLE "settings" ADD COLUMN "help_me_choose_of_label" varchar DEFAULT 'of';
  ALTER TABLE "settings" ADD COLUMN "help_me_choose_last_step_label" varchar DEFAULT 'Last step';
  ALTER TABLE "settings" ADD COLUMN "help_me_choose_done_label" varchar DEFAULT 'Done';
  ALTER TABLE "settings" ADD COLUMN "help_me_choose_first_step" "enum_settings_help_me_choose_first_step" DEFAULT 'dropdown';
  ALTER TABLE "settings" ADD COLUMN "quote_heading" varchar;
  ALTER TABLE "settings" ADD COLUMN "quote_text" varchar;
  ALTER TABLE "settings" ADD COLUMN "quote_form_id" integer;
  ALTER TABLE "settings" ADD COLUMN "quote_call_label" varchar DEFAULT 'Call';
  ALTER TABLE "settings" ADD COLUMN "quote_note" varchar;
  ALTER TABLE "settings" ADD COLUMN "blog_eyebrow" varchar DEFAULT 'News and advice';
  ALTER TABLE "settings" ADD COLUMN "blog_page_title" varchar;
  ALTER TABLE "settings" ADD COLUMN "reviews_heading" varchar DEFAULT 'Hear from our fireplace customers';
  ALTER TABLE "settings" ADD COLUMN "map_url" varchar;
  ALTER TABLE "pages_blocks_d_hero" ADD CONSTRAINT "pages_blocks_d_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_hero" ADD CONSTRAINT "pages_blocks_d_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_reviews" ADD CONSTRAINT "pages_blocks_d_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_trust" ADD CONSTRAINT "pages_blocks_d_trust_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_cards_items" ADD CONSTRAINT "pages_blocks_d_cards_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_cards_items" ADD CONSTRAINT "pages_blocks_d_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_d_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_cards" ADD CONSTRAINT "pages_blocks_d_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_brands_logos" ADD CONSTRAINT "pages_blocks_d_brands_logos_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_brands_logos" ADD CONSTRAINT "pages_blocks_d_brands_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_d_brands"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_brands" ADD CONSTRAINT "pages_blocks_d_brands_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_projects_links" ADD CONSTRAINT "pages_blocks_d_projects_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_d_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_projects_items" ADD CONSTRAINT "pages_blocks_d_projects_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_projects_items" ADD CONSTRAINT "pages_blocks_d_projects_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_d_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_projects" ADD CONSTRAINT "pages_blocks_d_projects_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_quote" ADD CONSTRAINT "pages_blocks_d_quote_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_quote" ADD CONSTRAINT "pages_blocks_d_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_feature_hours" ADD CONSTRAINT "pages_blocks_d_feature_hours_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_d_feature"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_feature_links" ADD CONSTRAINT "pages_blocks_d_feature_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_d_feature"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_feature" ADD CONSTRAINT "pages_blocks_d_feature_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_feature" ADD CONSTRAINT "pages_blocks_d_feature_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_steps_items" ADD CONSTRAINT "pages_blocks_d_steps_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_d_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_steps" ADD CONSTRAINT "pages_blocks_d_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_timeline_items" ADD CONSTRAINT "pages_blocks_d_timeline_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_d_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_timeline" ADD CONSTRAINT "pages_blocks_d_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_story_items" ADD CONSTRAINT "pages_blocks_d_story_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_d_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_story" ADD CONSTRAINT "pages_blocks_d_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_range_pills" ADD CONSTRAINT "pages_blocks_d_range_pills_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_d_range"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_range_items" ADD CONSTRAINT "pages_blocks_d_range_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_range_items" ADD CONSTRAINT "pages_blocks_d_range_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_d_range"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_range" ADD CONSTRAINT "pages_blocks_d_range_aside_image_id_media_id_fk" FOREIGN KEY ("aside_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_range" ADD CONSTRAINT "pages_blocks_d_range_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_showroom_cards_hours" ADD CONSTRAINT "pages_blocks_d_showroom_cards_hours_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_d_showroom_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_showroom_cards_links" ADD CONSTRAINT "pages_blocks_d_showroom_cards_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_d_showroom_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_showroom_cards" ADD CONSTRAINT "pages_blocks_d_showroom_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_d_showroom"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_showroom_chips" ADD CONSTRAINT "pages_blocks_d_showroom_chips_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_d_showroom"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_showroom_areas" ADD CONSTRAINT "pages_blocks_d_showroom_areas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_d_showroom"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_showroom" ADD CONSTRAINT "pages_blocks_d_showroom_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_showroom" ADD CONSTRAINT "pages_blocks_d_showroom_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_faq_questions" ADD CONSTRAINT "pages_blocks_d_faq_questions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_d_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_faq" ADD CONSTRAINT "pages_blocks_d_faq_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_faq" ADD CONSTRAINT "pages_blocks_d_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_blog" ADD CONSTRAINT "pages_blocks_d_blog_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_d_instagram" ADD CONSTRAINT "pages_blocks_d_instagram_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_hero" ADD CONSTRAINT "_pages_v_blocks_d_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_hero" ADD CONSTRAINT "_pages_v_blocks_d_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_reviews" ADD CONSTRAINT "_pages_v_blocks_d_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_trust" ADD CONSTRAINT "_pages_v_blocks_d_trust_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_cards_items" ADD CONSTRAINT "_pages_v_blocks_d_cards_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_cards_items" ADD CONSTRAINT "_pages_v_blocks_d_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_d_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_cards" ADD CONSTRAINT "_pages_v_blocks_d_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_brands_logos" ADD CONSTRAINT "_pages_v_blocks_d_brands_logos_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_brands_logos" ADD CONSTRAINT "_pages_v_blocks_d_brands_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_d_brands"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_brands" ADD CONSTRAINT "_pages_v_blocks_d_brands_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_projects_links" ADD CONSTRAINT "_pages_v_blocks_d_projects_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_d_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_projects_items" ADD CONSTRAINT "_pages_v_blocks_d_projects_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_projects_items" ADD CONSTRAINT "_pages_v_blocks_d_projects_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_d_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_projects" ADD CONSTRAINT "_pages_v_blocks_d_projects_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_quote" ADD CONSTRAINT "_pages_v_blocks_d_quote_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_quote" ADD CONSTRAINT "_pages_v_blocks_d_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_feature_hours" ADD CONSTRAINT "_pages_v_blocks_d_feature_hours_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_d_feature"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_feature_links" ADD CONSTRAINT "_pages_v_blocks_d_feature_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_d_feature"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_feature" ADD CONSTRAINT "_pages_v_blocks_d_feature_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_feature" ADD CONSTRAINT "_pages_v_blocks_d_feature_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_steps_items" ADD CONSTRAINT "_pages_v_blocks_d_steps_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_d_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_steps" ADD CONSTRAINT "_pages_v_blocks_d_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_timeline_items" ADD CONSTRAINT "_pages_v_blocks_d_timeline_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_d_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_timeline" ADD CONSTRAINT "_pages_v_blocks_d_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_story_items" ADD CONSTRAINT "_pages_v_blocks_d_story_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_d_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_story" ADD CONSTRAINT "_pages_v_blocks_d_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_range_pills" ADD CONSTRAINT "_pages_v_blocks_d_range_pills_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_d_range"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_range_items" ADD CONSTRAINT "_pages_v_blocks_d_range_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_range_items" ADD CONSTRAINT "_pages_v_blocks_d_range_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_d_range"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_range" ADD CONSTRAINT "_pages_v_blocks_d_range_aside_image_id_media_id_fk" FOREIGN KEY ("aside_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_range" ADD CONSTRAINT "_pages_v_blocks_d_range_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_showroom_cards_hours" ADD CONSTRAINT "_pages_v_blocks_d_showroom_cards_hours_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_d_showroom_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_showroom_cards_links" ADD CONSTRAINT "_pages_v_blocks_d_showroom_cards_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_d_showroom_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_showroom_cards" ADD CONSTRAINT "_pages_v_blocks_d_showroom_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_d_showroom"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_showroom_chips" ADD CONSTRAINT "_pages_v_blocks_d_showroom_chips_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_d_showroom"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_showroom_areas" ADD CONSTRAINT "_pages_v_blocks_d_showroom_areas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_d_showroom"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_showroom" ADD CONSTRAINT "_pages_v_blocks_d_showroom_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_showroom" ADD CONSTRAINT "_pages_v_blocks_d_showroom_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_faq_questions" ADD CONSTRAINT "_pages_v_blocks_d_faq_questions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_d_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_faq" ADD CONSTRAINT "_pages_v_blocks_d_faq_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_faq" ADD CONSTRAINT "_pages_v_blocks_d_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_blog" ADD CONSTRAINT "_pages_v_blocks_d_blog_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_d_instagram" ADD CONSTRAINT "_pages_v_blocks_d_instagram_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_hero" ADD CONSTRAINT "projects_blocks_d_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_hero" ADD CONSTRAINT "projects_blocks_d_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_reviews" ADD CONSTRAINT "projects_blocks_d_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_trust" ADD CONSTRAINT "projects_blocks_d_trust_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_cards_items" ADD CONSTRAINT "projects_blocks_d_cards_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_cards_items" ADD CONSTRAINT "projects_blocks_d_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_d_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_cards" ADD CONSTRAINT "projects_blocks_d_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_brands_logos" ADD CONSTRAINT "projects_blocks_d_brands_logos_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_brands_logos" ADD CONSTRAINT "projects_blocks_d_brands_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_d_brands"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_brands" ADD CONSTRAINT "projects_blocks_d_brands_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_projects_links" ADD CONSTRAINT "projects_blocks_d_projects_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_d_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_projects_items" ADD CONSTRAINT "projects_blocks_d_projects_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_projects_items" ADD CONSTRAINT "projects_blocks_d_projects_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_d_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_projects" ADD CONSTRAINT "projects_blocks_d_projects_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_quote" ADD CONSTRAINT "projects_blocks_d_quote_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_quote" ADD CONSTRAINT "projects_blocks_d_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_feature_hours" ADD CONSTRAINT "projects_blocks_d_feature_hours_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_d_feature"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_feature_links" ADD CONSTRAINT "projects_blocks_d_feature_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_d_feature"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_feature" ADD CONSTRAINT "projects_blocks_d_feature_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_feature" ADD CONSTRAINT "projects_blocks_d_feature_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_steps_items" ADD CONSTRAINT "projects_blocks_d_steps_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_d_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_steps" ADD CONSTRAINT "projects_blocks_d_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_timeline_items" ADD CONSTRAINT "projects_blocks_d_timeline_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_d_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_timeline" ADD CONSTRAINT "projects_blocks_d_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_story_items" ADD CONSTRAINT "projects_blocks_d_story_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_d_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_story" ADD CONSTRAINT "projects_blocks_d_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_range_pills" ADD CONSTRAINT "projects_blocks_d_range_pills_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_d_range"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_range_items" ADD CONSTRAINT "projects_blocks_d_range_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_range_items" ADD CONSTRAINT "projects_blocks_d_range_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_d_range"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_range" ADD CONSTRAINT "projects_blocks_d_range_aside_image_id_media_id_fk" FOREIGN KEY ("aside_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_range" ADD CONSTRAINT "projects_blocks_d_range_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_showroom_cards_hours" ADD CONSTRAINT "projects_blocks_d_showroom_cards_hours_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_d_showroom_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_showroom_cards_links" ADD CONSTRAINT "projects_blocks_d_showroom_cards_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_d_showroom_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_showroom_cards" ADD CONSTRAINT "projects_blocks_d_showroom_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_d_showroom"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_showroom_chips" ADD CONSTRAINT "projects_blocks_d_showroom_chips_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_d_showroom"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_showroom_areas" ADD CONSTRAINT "projects_blocks_d_showroom_areas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_d_showroom"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_showroom" ADD CONSTRAINT "projects_blocks_d_showroom_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_showroom" ADD CONSTRAINT "projects_blocks_d_showroom_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_faq_questions" ADD CONSTRAINT "projects_blocks_d_faq_questions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_d_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_faq" ADD CONSTRAINT "projects_blocks_d_faq_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_faq" ADD CONSTRAINT "projects_blocks_d_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_blog" ADD CONSTRAINT "projects_blocks_d_blog_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_d_instagram" ADD CONSTRAINT "projects_blocks_d_instagram_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_hero" ADD CONSTRAINT "_projects_v_blocks_d_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_hero" ADD CONSTRAINT "_projects_v_blocks_d_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_reviews" ADD CONSTRAINT "_projects_v_blocks_d_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_trust" ADD CONSTRAINT "_projects_v_blocks_d_trust_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_cards_items" ADD CONSTRAINT "_projects_v_blocks_d_cards_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_cards_items" ADD CONSTRAINT "_projects_v_blocks_d_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_d_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_cards" ADD CONSTRAINT "_projects_v_blocks_d_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_brands_logos" ADD CONSTRAINT "_projects_v_blocks_d_brands_logos_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_brands_logos" ADD CONSTRAINT "_projects_v_blocks_d_brands_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_d_brands"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_brands" ADD CONSTRAINT "_projects_v_blocks_d_brands_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_projects_links" ADD CONSTRAINT "_projects_v_blocks_d_projects_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_d_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_projects_items" ADD CONSTRAINT "_projects_v_blocks_d_projects_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_projects_items" ADD CONSTRAINT "_projects_v_blocks_d_projects_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_d_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_projects" ADD CONSTRAINT "_projects_v_blocks_d_projects_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_quote" ADD CONSTRAINT "_projects_v_blocks_d_quote_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_quote" ADD CONSTRAINT "_projects_v_blocks_d_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_feature_hours" ADD CONSTRAINT "_projects_v_blocks_d_feature_hours_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_d_feature"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_feature_links" ADD CONSTRAINT "_projects_v_blocks_d_feature_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_d_feature"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_feature" ADD CONSTRAINT "_projects_v_blocks_d_feature_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_feature" ADD CONSTRAINT "_projects_v_blocks_d_feature_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_steps_items" ADD CONSTRAINT "_projects_v_blocks_d_steps_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_d_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_steps" ADD CONSTRAINT "_projects_v_blocks_d_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_timeline_items" ADD CONSTRAINT "_projects_v_blocks_d_timeline_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_d_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_timeline" ADD CONSTRAINT "_projects_v_blocks_d_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_story_items" ADD CONSTRAINT "_projects_v_blocks_d_story_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_d_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_story" ADD CONSTRAINT "_projects_v_blocks_d_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_range_pills" ADD CONSTRAINT "_projects_v_blocks_d_range_pills_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_d_range"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_range_items" ADD CONSTRAINT "_projects_v_blocks_d_range_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_range_items" ADD CONSTRAINT "_projects_v_blocks_d_range_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_d_range"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_range" ADD CONSTRAINT "_projects_v_blocks_d_range_aside_image_id_media_id_fk" FOREIGN KEY ("aside_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_range" ADD CONSTRAINT "_projects_v_blocks_d_range_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_showroom_cards_hours" ADD CONSTRAINT "_projects_v_blocks_d_showroom_cards_hours_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_d_showroom_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_showroom_cards_links" ADD CONSTRAINT "_projects_v_blocks_d_showroom_cards_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_d_showroom_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_showroom_cards" ADD CONSTRAINT "_projects_v_blocks_d_showroom_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_d_showroom"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_showroom_chips" ADD CONSTRAINT "_projects_v_blocks_d_showroom_chips_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_d_showroom"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_showroom_areas" ADD CONSTRAINT "_projects_v_blocks_d_showroom_areas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_d_showroom"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_showroom" ADD CONSTRAINT "_projects_v_blocks_d_showroom_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_showroom" ADD CONSTRAINT "_projects_v_blocks_d_showroom_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_faq_questions" ADD CONSTRAINT "_projects_v_blocks_d_faq_questions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_d_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_faq" ADD CONSTRAINT "_projects_v_blocks_d_faq_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_faq" ADD CONSTRAINT "_projects_v_blocks_d_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_blog" ADD CONSTRAINT "_projects_v_blocks_d_blog_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_d_instagram" ADD CONSTRAINT "_projects_v_blocks_d_instagram_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_hero" ADD CONSTRAINT "locations_blocks_d_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_hero" ADD CONSTRAINT "locations_blocks_d_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_reviews" ADD CONSTRAINT "locations_blocks_d_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_trust" ADD CONSTRAINT "locations_blocks_d_trust_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_cards_items" ADD CONSTRAINT "locations_blocks_d_cards_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_cards_items" ADD CONSTRAINT "locations_blocks_d_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations_blocks_d_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_cards" ADD CONSTRAINT "locations_blocks_d_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_brands_logos" ADD CONSTRAINT "locations_blocks_d_brands_logos_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_brands_logos" ADD CONSTRAINT "locations_blocks_d_brands_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations_blocks_d_brands"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_brands" ADD CONSTRAINT "locations_blocks_d_brands_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_projects_links" ADD CONSTRAINT "locations_blocks_d_projects_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations_blocks_d_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_projects_items" ADD CONSTRAINT "locations_blocks_d_projects_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_projects_items" ADD CONSTRAINT "locations_blocks_d_projects_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations_blocks_d_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_projects" ADD CONSTRAINT "locations_blocks_d_projects_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_quote" ADD CONSTRAINT "locations_blocks_d_quote_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_quote" ADD CONSTRAINT "locations_blocks_d_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_feature_hours" ADD CONSTRAINT "locations_blocks_d_feature_hours_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations_blocks_d_feature"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_feature_links" ADD CONSTRAINT "locations_blocks_d_feature_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations_blocks_d_feature"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_feature" ADD CONSTRAINT "locations_blocks_d_feature_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_feature" ADD CONSTRAINT "locations_blocks_d_feature_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_steps_items" ADD CONSTRAINT "locations_blocks_d_steps_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations_blocks_d_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_steps" ADD CONSTRAINT "locations_blocks_d_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_timeline_items" ADD CONSTRAINT "locations_blocks_d_timeline_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations_blocks_d_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_timeline" ADD CONSTRAINT "locations_blocks_d_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_story_items" ADD CONSTRAINT "locations_blocks_d_story_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations_blocks_d_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_story" ADD CONSTRAINT "locations_blocks_d_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_range_pills" ADD CONSTRAINT "locations_blocks_d_range_pills_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations_blocks_d_range"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_range_items" ADD CONSTRAINT "locations_blocks_d_range_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_range_items" ADD CONSTRAINT "locations_blocks_d_range_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations_blocks_d_range"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_range" ADD CONSTRAINT "locations_blocks_d_range_aside_image_id_media_id_fk" FOREIGN KEY ("aside_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_range" ADD CONSTRAINT "locations_blocks_d_range_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_showroom_cards_hours" ADD CONSTRAINT "locations_blocks_d_showroom_cards_hours_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations_blocks_d_showroom_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_showroom_cards_links" ADD CONSTRAINT "locations_blocks_d_showroom_cards_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations_blocks_d_showroom_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_showroom_cards" ADD CONSTRAINT "locations_blocks_d_showroom_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations_blocks_d_showroom"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_showroom_chips" ADD CONSTRAINT "locations_blocks_d_showroom_chips_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations_blocks_d_showroom"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_showroom_areas" ADD CONSTRAINT "locations_blocks_d_showroom_areas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations_blocks_d_showroom"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_showroom" ADD CONSTRAINT "locations_blocks_d_showroom_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_showroom" ADD CONSTRAINT "locations_blocks_d_showroom_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_faq_questions" ADD CONSTRAINT "locations_blocks_d_faq_questions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations_blocks_d_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_faq" ADD CONSTRAINT "locations_blocks_d_faq_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_faq" ADD CONSTRAINT "locations_blocks_d_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_blog" ADD CONSTRAINT "locations_blocks_d_blog_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_d_instagram" ADD CONSTRAINT "locations_blocks_d_instagram_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_hero" ADD CONSTRAINT "_locations_v_blocks_d_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_hero" ADD CONSTRAINT "_locations_v_blocks_d_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_reviews" ADD CONSTRAINT "_locations_v_blocks_d_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_trust" ADD CONSTRAINT "_locations_v_blocks_d_trust_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_cards_items" ADD CONSTRAINT "_locations_v_blocks_d_cards_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_cards_items" ADD CONSTRAINT "_locations_v_blocks_d_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v_blocks_d_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_cards" ADD CONSTRAINT "_locations_v_blocks_d_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_brands_logos" ADD CONSTRAINT "_locations_v_blocks_d_brands_logos_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_brands_logos" ADD CONSTRAINT "_locations_v_blocks_d_brands_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v_blocks_d_brands"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_brands" ADD CONSTRAINT "_locations_v_blocks_d_brands_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_projects_links" ADD CONSTRAINT "_locations_v_blocks_d_projects_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v_blocks_d_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_projects_items" ADD CONSTRAINT "_locations_v_blocks_d_projects_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_projects_items" ADD CONSTRAINT "_locations_v_blocks_d_projects_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v_blocks_d_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_projects" ADD CONSTRAINT "_locations_v_blocks_d_projects_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_quote" ADD CONSTRAINT "_locations_v_blocks_d_quote_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_quote" ADD CONSTRAINT "_locations_v_blocks_d_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_feature_hours" ADD CONSTRAINT "_locations_v_blocks_d_feature_hours_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v_blocks_d_feature"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_feature_links" ADD CONSTRAINT "_locations_v_blocks_d_feature_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v_blocks_d_feature"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_feature" ADD CONSTRAINT "_locations_v_blocks_d_feature_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_feature" ADD CONSTRAINT "_locations_v_blocks_d_feature_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_steps_items" ADD CONSTRAINT "_locations_v_blocks_d_steps_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v_blocks_d_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_steps" ADD CONSTRAINT "_locations_v_blocks_d_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_timeline_items" ADD CONSTRAINT "_locations_v_blocks_d_timeline_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v_blocks_d_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_timeline" ADD CONSTRAINT "_locations_v_blocks_d_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_story_items" ADD CONSTRAINT "_locations_v_blocks_d_story_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v_blocks_d_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_story" ADD CONSTRAINT "_locations_v_blocks_d_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_range_pills" ADD CONSTRAINT "_locations_v_blocks_d_range_pills_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v_blocks_d_range"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_range_items" ADD CONSTRAINT "_locations_v_blocks_d_range_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_range_items" ADD CONSTRAINT "_locations_v_blocks_d_range_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v_blocks_d_range"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_range" ADD CONSTRAINT "_locations_v_blocks_d_range_aside_image_id_media_id_fk" FOREIGN KEY ("aside_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_range" ADD CONSTRAINT "_locations_v_blocks_d_range_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_showroom_cards_hours" ADD CONSTRAINT "_locations_v_blocks_d_showroom_cards_hours_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v_blocks_d_showroom_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_showroom_cards_links" ADD CONSTRAINT "_locations_v_blocks_d_showroom_cards_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v_blocks_d_showroom_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_showroom_cards" ADD CONSTRAINT "_locations_v_blocks_d_showroom_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v_blocks_d_showroom"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_showroom_chips" ADD CONSTRAINT "_locations_v_blocks_d_showroom_chips_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v_blocks_d_showroom"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_showroom_areas" ADD CONSTRAINT "_locations_v_blocks_d_showroom_areas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v_blocks_d_showroom"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_showroom" ADD CONSTRAINT "_locations_v_blocks_d_showroom_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_showroom" ADD CONSTRAINT "_locations_v_blocks_d_showroom_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_faq_questions" ADD CONSTRAINT "_locations_v_blocks_d_faq_questions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v_blocks_d_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_faq" ADD CONSTRAINT "_locations_v_blocks_d_faq_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_faq" ADD CONSTRAINT "_locations_v_blocks_d_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_blog" ADD CONSTRAINT "_locations_v_blocks_d_blog_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_d_instagram" ADD CONSTRAINT "_locations_v_blocks_d_instagram_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_mobile_nav" ADD CONSTRAINT "header_mobile_nav_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_hours" ADD CONSTRAINT "footer_hours_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings_trust_strip" ADD CONSTRAINT "settings_trust_strip_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings_help_me_choose_tile_images" ADD CONSTRAINT "settings_help_me_choose_tile_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings_help_me_choose_tile_images" ADD CONSTRAINT "settings_help_me_choose_tile_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_d_hero_order_idx" ON "pages_blocks_d_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_hero_parent_id_idx" ON "pages_blocks_d_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_hero_path_idx" ON "pages_blocks_d_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_d_hero_image_idx" ON "pages_blocks_d_hero" USING btree ("image_id");
  CREATE INDEX "pages_blocks_d_reviews_order_idx" ON "pages_blocks_d_reviews" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_reviews_parent_id_idx" ON "pages_blocks_d_reviews" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_reviews_path_idx" ON "pages_blocks_d_reviews" USING btree ("_path");
  CREATE INDEX "pages_blocks_d_trust_order_idx" ON "pages_blocks_d_trust" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_trust_parent_id_idx" ON "pages_blocks_d_trust" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_trust_path_idx" ON "pages_blocks_d_trust" USING btree ("_path");
  CREATE INDEX "pages_blocks_d_cards_items_order_idx" ON "pages_blocks_d_cards_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_cards_items_parent_id_idx" ON "pages_blocks_d_cards_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_cards_items_image_idx" ON "pages_blocks_d_cards_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_d_cards_order_idx" ON "pages_blocks_d_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_cards_parent_id_idx" ON "pages_blocks_d_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_cards_path_idx" ON "pages_blocks_d_cards" USING btree ("_path");
  CREATE INDEX "pages_blocks_d_brands_logos_order_idx" ON "pages_blocks_d_brands_logos" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_brands_logos_parent_id_idx" ON "pages_blocks_d_brands_logos" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_brands_logos_image_idx" ON "pages_blocks_d_brands_logos" USING btree ("image_id");
  CREATE INDEX "pages_blocks_d_brands_order_idx" ON "pages_blocks_d_brands" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_brands_parent_id_idx" ON "pages_blocks_d_brands" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_brands_path_idx" ON "pages_blocks_d_brands" USING btree ("_path");
  CREATE INDEX "pages_blocks_d_projects_links_order_idx" ON "pages_blocks_d_projects_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_projects_links_parent_id_idx" ON "pages_blocks_d_projects_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_projects_items_order_idx" ON "pages_blocks_d_projects_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_projects_items_parent_id_idx" ON "pages_blocks_d_projects_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_projects_items_image_idx" ON "pages_blocks_d_projects_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_d_projects_order_idx" ON "pages_blocks_d_projects" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_projects_parent_id_idx" ON "pages_blocks_d_projects" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_projects_path_idx" ON "pages_blocks_d_projects" USING btree ("_path");
  CREATE INDEX "pages_blocks_d_quote_order_idx" ON "pages_blocks_d_quote" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_quote_parent_id_idx" ON "pages_blocks_d_quote" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_quote_path_idx" ON "pages_blocks_d_quote" USING btree ("_path");
  CREATE INDEX "pages_blocks_d_quote_form_idx" ON "pages_blocks_d_quote" USING btree ("form_id");
  CREATE INDEX "pages_blocks_d_feature_hours_order_idx" ON "pages_blocks_d_feature_hours" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_feature_hours_parent_id_idx" ON "pages_blocks_d_feature_hours" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_feature_links_order_idx" ON "pages_blocks_d_feature_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_feature_links_parent_id_idx" ON "pages_blocks_d_feature_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_feature_order_idx" ON "pages_blocks_d_feature" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_feature_parent_id_idx" ON "pages_blocks_d_feature" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_feature_path_idx" ON "pages_blocks_d_feature" USING btree ("_path");
  CREATE INDEX "pages_blocks_d_feature_image_idx" ON "pages_blocks_d_feature" USING btree ("image_id");
  CREATE INDEX "pages_blocks_d_steps_items_order_idx" ON "pages_blocks_d_steps_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_steps_items_parent_id_idx" ON "pages_blocks_d_steps_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_steps_order_idx" ON "pages_blocks_d_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_steps_parent_id_idx" ON "pages_blocks_d_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_steps_path_idx" ON "pages_blocks_d_steps" USING btree ("_path");
  CREATE INDEX "pages_blocks_d_timeline_items_order_idx" ON "pages_blocks_d_timeline_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_timeline_items_parent_id_idx" ON "pages_blocks_d_timeline_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_timeline_order_idx" ON "pages_blocks_d_timeline" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_timeline_parent_id_idx" ON "pages_blocks_d_timeline" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_timeline_path_idx" ON "pages_blocks_d_timeline" USING btree ("_path");
  CREATE INDEX "pages_blocks_d_story_items_order_idx" ON "pages_blocks_d_story_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_story_items_parent_id_idx" ON "pages_blocks_d_story_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_story_order_idx" ON "pages_blocks_d_story" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_story_parent_id_idx" ON "pages_blocks_d_story" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_story_path_idx" ON "pages_blocks_d_story" USING btree ("_path");
  CREATE INDEX "pages_blocks_d_range_pills_order_idx" ON "pages_blocks_d_range_pills" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_range_pills_parent_id_idx" ON "pages_blocks_d_range_pills" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_range_items_order_idx" ON "pages_blocks_d_range_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_range_items_parent_id_idx" ON "pages_blocks_d_range_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_range_items_image_idx" ON "pages_blocks_d_range_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_d_range_order_idx" ON "pages_blocks_d_range" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_range_parent_id_idx" ON "pages_blocks_d_range" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_range_path_idx" ON "pages_blocks_d_range" USING btree ("_path");
  CREATE INDEX "pages_blocks_d_range_aside_image_idx" ON "pages_blocks_d_range" USING btree ("aside_image_id");
  CREATE INDEX "pages_blocks_d_showroom_cards_hours_order_idx" ON "pages_blocks_d_showroom_cards_hours" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_showroom_cards_hours_parent_id_idx" ON "pages_blocks_d_showroom_cards_hours" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_showroom_cards_links_order_idx" ON "pages_blocks_d_showroom_cards_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_showroom_cards_links_parent_id_idx" ON "pages_blocks_d_showroom_cards_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_showroom_cards_order_idx" ON "pages_blocks_d_showroom_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_showroom_cards_parent_id_idx" ON "pages_blocks_d_showroom_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_showroom_chips_order_idx" ON "pages_blocks_d_showroom_chips" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_showroom_chips_parent_id_idx" ON "pages_blocks_d_showroom_chips" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_showroom_areas_order_idx" ON "pages_blocks_d_showroom_areas" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_showroom_areas_parent_id_idx" ON "pages_blocks_d_showroom_areas" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_showroom_order_idx" ON "pages_blocks_d_showroom" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_showroom_parent_id_idx" ON "pages_blocks_d_showroom" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_showroom_path_idx" ON "pages_blocks_d_showroom" USING btree ("_path");
  CREATE INDEX "pages_blocks_d_showroom_image_idx" ON "pages_blocks_d_showroom" USING btree ("image_id");
  CREATE INDEX "pages_blocks_d_faq_questions_order_idx" ON "pages_blocks_d_faq_questions" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_faq_questions_parent_id_idx" ON "pages_blocks_d_faq_questions" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_faq_order_idx" ON "pages_blocks_d_faq" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_faq_parent_id_idx" ON "pages_blocks_d_faq" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_faq_path_idx" ON "pages_blocks_d_faq" USING btree ("_path");
  CREATE INDEX "pages_blocks_d_faq_image_idx" ON "pages_blocks_d_faq" USING btree ("image_id");
  CREATE INDEX "pages_blocks_d_blog_order_idx" ON "pages_blocks_d_blog" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_blog_parent_id_idx" ON "pages_blocks_d_blog" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_blog_path_idx" ON "pages_blocks_d_blog" USING btree ("_path");
  CREATE INDEX "pages_blocks_d_instagram_order_idx" ON "pages_blocks_d_instagram" USING btree ("_order");
  CREATE INDEX "pages_blocks_d_instagram_parent_id_idx" ON "pages_blocks_d_instagram" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_d_instagram_path_idx" ON "pages_blocks_d_instagram" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_d_hero_order_idx" ON "_pages_v_blocks_d_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_hero_parent_id_idx" ON "_pages_v_blocks_d_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_hero_path_idx" ON "_pages_v_blocks_d_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_d_hero_image_idx" ON "_pages_v_blocks_d_hero" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_d_reviews_order_idx" ON "_pages_v_blocks_d_reviews" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_reviews_parent_id_idx" ON "_pages_v_blocks_d_reviews" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_reviews_path_idx" ON "_pages_v_blocks_d_reviews" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_d_trust_order_idx" ON "_pages_v_blocks_d_trust" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_trust_parent_id_idx" ON "_pages_v_blocks_d_trust" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_trust_path_idx" ON "_pages_v_blocks_d_trust" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_d_cards_items_order_idx" ON "_pages_v_blocks_d_cards_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_cards_items_parent_id_idx" ON "_pages_v_blocks_d_cards_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_cards_items_image_idx" ON "_pages_v_blocks_d_cards_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_d_cards_order_idx" ON "_pages_v_blocks_d_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_cards_parent_id_idx" ON "_pages_v_blocks_d_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_cards_path_idx" ON "_pages_v_blocks_d_cards" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_d_brands_logos_order_idx" ON "_pages_v_blocks_d_brands_logos" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_brands_logos_parent_id_idx" ON "_pages_v_blocks_d_brands_logos" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_brands_logos_image_idx" ON "_pages_v_blocks_d_brands_logos" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_d_brands_order_idx" ON "_pages_v_blocks_d_brands" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_brands_parent_id_idx" ON "_pages_v_blocks_d_brands" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_brands_path_idx" ON "_pages_v_blocks_d_brands" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_d_projects_links_order_idx" ON "_pages_v_blocks_d_projects_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_projects_links_parent_id_idx" ON "_pages_v_blocks_d_projects_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_projects_items_order_idx" ON "_pages_v_blocks_d_projects_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_projects_items_parent_id_idx" ON "_pages_v_blocks_d_projects_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_projects_items_image_idx" ON "_pages_v_blocks_d_projects_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_d_projects_order_idx" ON "_pages_v_blocks_d_projects" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_projects_parent_id_idx" ON "_pages_v_blocks_d_projects" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_projects_path_idx" ON "_pages_v_blocks_d_projects" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_d_quote_order_idx" ON "_pages_v_blocks_d_quote" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_quote_parent_id_idx" ON "_pages_v_blocks_d_quote" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_quote_path_idx" ON "_pages_v_blocks_d_quote" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_d_quote_form_idx" ON "_pages_v_blocks_d_quote" USING btree ("form_id");
  CREATE INDEX "_pages_v_blocks_d_feature_hours_order_idx" ON "_pages_v_blocks_d_feature_hours" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_feature_hours_parent_id_idx" ON "_pages_v_blocks_d_feature_hours" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_feature_links_order_idx" ON "_pages_v_blocks_d_feature_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_feature_links_parent_id_idx" ON "_pages_v_blocks_d_feature_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_feature_order_idx" ON "_pages_v_blocks_d_feature" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_feature_parent_id_idx" ON "_pages_v_blocks_d_feature" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_feature_path_idx" ON "_pages_v_blocks_d_feature" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_d_feature_image_idx" ON "_pages_v_blocks_d_feature" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_d_steps_items_order_idx" ON "_pages_v_blocks_d_steps_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_steps_items_parent_id_idx" ON "_pages_v_blocks_d_steps_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_steps_order_idx" ON "_pages_v_blocks_d_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_steps_parent_id_idx" ON "_pages_v_blocks_d_steps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_steps_path_idx" ON "_pages_v_blocks_d_steps" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_d_timeline_items_order_idx" ON "_pages_v_blocks_d_timeline_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_timeline_items_parent_id_idx" ON "_pages_v_blocks_d_timeline_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_timeline_order_idx" ON "_pages_v_blocks_d_timeline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_timeline_parent_id_idx" ON "_pages_v_blocks_d_timeline" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_timeline_path_idx" ON "_pages_v_blocks_d_timeline" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_d_story_items_order_idx" ON "_pages_v_blocks_d_story_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_story_items_parent_id_idx" ON "_pages_v_blocks_d_story_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_story_order_idx" ON "_pages_v_blocks_d_story" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_story_parent_id_idx" ON "_pages_v_blocks_d_story" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_story_path_idx" ON "_pages_v_blocks_d_story" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_d_range_pills_order_idx" ON "_pages_v_blocks_d_range_pills" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_range_pills_parent_id_idx" ON "_pages_v_blocks_d_range_pills" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_range_items_order_idx" ON "_pages_v_blocks_d_range_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_range_items_parent_id_idx" ON "_pages_v_blocks_d_range_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_range_items_image_idx" ON "_pages_v_blocks_d_range_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_d_range_order_idx" ON "_pages_v_blocks_d_range" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_range_parent_id_idx" ON "_pages_v_blocks_d_range" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_range_path_idx" ON "_pages_v_blocks_d_range" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_d_range_aside_image_idx" ON "_pages_v_blocks_d_range" USING btree ("aside_image_id");
  CREATE INDEX "_pages_v_blocks_d_showroom_cards_hours_order_idx" ON "_pages_v_blocks_d_showroom_cards_hours" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_showroom_cards_hours_parent_id_idx" ON "_pages_v_blocks_d_showroom_cards_hours" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_showroom_cards_links_order_idx" ON "_pages_v_blocks_d_showroom_cards_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_showroom_cards_links_parent_id_idx" ON "_pages_v_blocks_d_showroom_cards_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_showroom_cards_order_idx" ON "_pages_v_blocks_d_showroom_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_showroom_cards_parent_id_idx" ON "_pages_v_blocks_d_showroom_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_showroom_chips_order_idx" ON "_pages_v_blocks_d_showroom_chips" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_showroom_chips_parent_id_idx" ON "_pages_v_blocks_d_showroom_chips" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_showroom_areas_order_idx" ON "_pages_v_blocks_d_showroom_areas" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_showroom_areas_parent_id_idx" ON "_pages_v_blocks_d_showroom_areas" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_showroom_order_idx" ON "_pages_v_blocks_d_showroom" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_showroom_parent_id_idx" ON "_pages_v_blocks_d_showroom" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_showroom_path_idx" ON "_pages_v_blocks_d_showroom" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_d_showroom_image_idx" ON "_pages_v_blocks_d_showroom" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_d_faq_questions_order_idx" ON "_pages_v_blocks_d_faq_questions" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_faq_questions_parent_id_idx" ON "_pages_v_blocks_d_faq_questions" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_faq_order_idx" ON "_pages_v_blocks_d_faq" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_faq_parent_id_idx" ON "_pages_v_blocks_d_faq" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_faq_path_idx" ON "_pages_v_blocks_d_faq" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_d_faq_image_idx" ON "_pages_v_blocks_d_faq" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_d_blog_order_idx" ON "_pages_v_blocks_d_blog" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_blog_parent_id_idx" ON "_pages_v_blocks_d_blog" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_blog_path_idx" ON "_pages_v_blocks_d_blog" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_d_instagram_order_idx" ON "_pages_v_blocks_d_instagram" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_d_instagram_parent_id_idx" ON "_pages_v_blocks_d_instagram" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_d_instagram_path_idx" ON "_pages_v_blocks_d_instagram" USING btree ("_path");
  CREATE INDEX "projects_blocks_d_hero_order_idx" ON "projects_blocks_d_hero" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_hero_parent_id_idx" ON "projects_blocks_d_hero" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_hero_path_idx" ON "projects_blocks_d_hero" USING btree ("_path");
  CREATE INDEX "projects_blocks_d_hero_image_idx" ON "projects_blocks_d_hero" USING btree ("image_id");
  CREATE INDEX "projects_blocks_d_reviews_order_idx" ON "projects_blocks_d_reviews" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_reviews_parent_id_idx" ON "projects_blocks_d_reviews" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_reviews_path_idx" ON "projects_blocks_d_reviews" USING btree ("_path");
  CREATE INDEX "projects_blocks_d_trust_order_idx" ON "projects_blocks_d_trust" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_trust_parent_id_idx" ON "projects_blocks_d_trust" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_trust_path_idx" ON "projects_blocks_d_trust" USING btree ("_path");
  CREATE INDEX "projects_blocks_d_cards_items_order_idx" ON "projects_blocks_d_cards_items" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_cards_items_parent_id_idx" ON "projects_blocks_d_cards_items" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_cards_items_image_idx" ON "projects_blocks_d_cards_items" USING btree ("image_id");
  CREATE INDEX "projects_blocks_d_cards_order_idx" ON "projects_blocks_d_cards" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_cards_parent_id_idx" ON "projects_blocks_d_cards" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_cards_path_idx" ON "projects_blocks_d_cards" USING btree ("_path");
  CREATE INDEX "projects_blocks_d_brands_logos_order_idx" ON "projects_blocks_d_brands_logos" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_brands_logos_parent_id_idx" ON "projects_blocks_d_brands_logos" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_brands_logos_image_idx" ON "projects_blocks_d_brands_logos" USING btree ("image_id");
  CREATE INDEX "projects_blocks_d_brands_order_idx" ON "projects_blocks_d_brands" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_brands_parent_id_idx" ON "projects_blocks_d_brands" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_brands_path_idx" ON "projects_blocks_d_brands" USING btree ("_path");
  CREATE INDEX "projects_blocks_d_projects_links_order_idx" ON "projects_blocks_d_projects_links" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_projects_links_parent_id_idx" ON "projects_blocks_d_projects_links" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_projects_items_order_idx" ON "projects_blocks_d_projects_items" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_projects_items_parent_id_idx" ON "projects_blocks_d_projects_items" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_projects_items_image_idx" ON "projects_blocks_d_projects_items" USING btree ("image_id");
  CREATE INDEX "projects_blocks_d_projects_order_idx" ON "projects_blocks_d_projects" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_projects_parent_id_idx" ON "projects_blocks_d_projects" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_projects_path_idx" ON "projects_blocks_d_projects" USING btree ("_path");
  CREATE INDEX "projects_blocks_d_quote_order_idx" ON "projects_blocks_d_quote" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_quote_parent_id_idx" ON "projects_blocks_d_quote" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_quote_path_idx" ON "projects_blocks_d_quote" USING btree ("_path");
  CREATE INDEX "projects_blocks_d_quote_form_idx" ON "projects_blocks_d_quote" USING btree ("form_id");
  CREATE INDEX "projects_blocks_d_feature_hours_order_idx" ON "projects_blocks_d_feature_hours" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_feature_hours_parent_id_idx" ON "projects_blocks_d_feature_hours" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_feature_links_order_idx" ON "projects_blocks_d_feature_links" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_feature_links_parent_id_idx" ON "projects_blocks_d_feature_links" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_feature_order_idx" ON "projects_blocks_d_feature" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_feature_parent_id_idx" ON "projects_blocks_d_feature" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_feature_path_idx" ON "projects_blocks_d_feature" USING btree ("_path");
  CREATE INDEX "projects_blocks_d_feature_image_idx" ON "projects_blocks_d_feature" USING btree ("image_id");
  CREATE INDEX "projects_blocks_d_steps_items_order_idx" ON "projects_blocks_d_steps_items" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_steps_items_parent_id_idx" ON "projects_blocks_d_steps_items" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_steps_order_idx" ON "projects_blocks_d_steps" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_steps_parent_id_idx" ON "projects_blocks_d_steps" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_steps_path_idx" ON "projects_blocks_d_steps" USING btree ("_path");
  CREATE INDEX "projects_blocks_d_timeline_items_order_idx" ON "projects_blocks_d_timeline_items" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_timeline_items_parent_id_idx" ON "projects_blocks_d_timeline_items" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_timeline_order_idx" ON "projects_blocks_d_timeline" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_timeline_parent_id_idx" ON "projects_blocks_d_timeline" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_timeline_path_idx" ON "projects_blocks_d_timeline" USING btree ("_path");
  CREATE INDEX "projects_blocks_d_story_items_order_idx" ON "projects_blocks_d_story_items" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_story_items_parent_id_idx" ON "projects_blocks_d_story_items" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_story_order_idx" ON "projects_blocks_d_story" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_story_parent_id_idx" ON "projects_blocks_d_story" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_story_path_idx" ON "projects_blocks_d_story" USING btree ("_path");
  CREATE INDEX "projects_blocks_d_range_pills_order_idx" ON "projects_blocks_d_range_pills" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_range_pills_parent_id_idx" ON "projects_blocks_d_range_pills" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_range_items_order_idx" ON "projects_blocks_d_range_items" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_range_items_parent_id_idx" ON "projects_blocks_d_range_items" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_range_items_image_idx" ON "projects_blocks_d_range_items" USING btree ("image_id");
  CREATE INDEX "projects_blocks_d_range_order_idx" ON "projects_blocks_d_range" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_range_parent_id_idx" ON "projects_blocks_d_range" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_range_path_idx" ON "projects_blocks_d_range" USING btree ("_path");
  CREATE INDEX "projects_blocks_d_range_aside_image_idx" ON "projects_blocks_d_range" USING btree ("aside_image_id");
  CREATE INDEX "projects_blocks_d_showroom_cards_hours_order_idx" ON "projects_blocks_d_showroom_cards_hours" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_showroom_cards_hours_parent_id_idx" ON "projects_blocks_d_showroom_cards_hours" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_showroom_cards_links_order_idx" ON "projects_blocks_d_showroom_cards_links" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_showroom_cards_links_parent_id_idx" ON "projects_blocks_d_showroom_cards_links" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_showroom_cards_order_idx" ON "projects_blocks_d_showroom_cards" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_showroom_cards_parent_id_idx" ON "projects_blocks_d_showroom_cards" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_showroom_chips_order_idx" ON "projects_blocks_d_showroom_chips" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_showroom_chips_parent_id_idx" ON "projects_blocks_d_showroom_chips" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_showroom_areas_order_idx" ON "projects_blocks_d_showroom_areas" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_showroom_areas_parent_id_idx" ON "projects_blocks_d_showroom_areas" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_showroom_order_idx" ON "projects_blocks_d_showroom" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_showroom_parent_id_idx" ON "projects_blocks_d_showroom" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_showroom_path_idx" ON "projects_blocks_d_showroom" USING btree ("_path");
  CREATE INDEX "projects_blocks_d_showroom_image_idx" ON "projects_blocks_d_showroom" USING btree ("image_id");
  CREATE INDEX "projects_blocks_d_faq_questions_order_idx" ON "projects_blocks_d_faq_questions" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_faq_questions_parent_id_idx" ON "projects_blocks_d_faq_questions" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_faq_order_idx" ON "projects_blocks_d_faq" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_faq_parent_id_idx" ON "projects_blocks_d_faq" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_faq_path_idx" ON "projects_blocks_d_faq" USING btree ("_path");
  CREATE INDEX "projects_blocks_d_faq_image_idx" ON "projects_blocks_d_faq" USING btree ("image_id");
  CREATE INDEX "projects_blocks_d_blog_order_idx" ON "projects_blocks_d_blog" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_blog_parent_id_idx" ON "projects_blocks_d_blog" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_blog_path_idx" ON "projects_blocks_d_blog" USING btree ("_path");
  CREATE INDEX "projects_blocks_d_instagram_order_idx" ON "projects_blocks_d_instagram" USING btree ("_order");
  CREATE INDEX "projects_blocks_d_instagram_parent_id_idx" ON "projects_blocks_d_instagram" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_d_instagram_path_idx" ON "projects_blocks_d_instagram" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_d_hero_order_idx" ON "_projects_v_blocks_d_hero" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_hero_parent_id_idx" ON "_projects_v_blocks_d_hero" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_hero_path_idx" ON "_projects_v_blocks_d_hero" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_d_hero_image_idx" ON "_projects_v_blocks_d_hero" USING btree ("image_id");
  CREATE INDEX "_projects_v_blocks_d_reviews_order_idx" ON "_projects_v_blocks_d_reviews" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_reviews_parent_id_idx" ON "_projects_v_blocks_d_reviews" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_reviews_path_idx" ON "_projects_v_blocks_d_reviews" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_d_trust_order_idx" ON "_projects_v_blocks_d_trust" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_trust_parent_id_idx" ON "_projects_v_blocks_d_trust" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_trust_path_idx" ON "_projects_v_blocks_d_trust" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_d_cards_items_order_idx" ON "_projects_v_blocks_d_cards_items" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_cards_items_parent_id_idx" ON "_projects_v_blocks_d_cards_items" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_cards_items_image_idx" ON "_projects_v_blocks_d_cards_items" USING btree ("image_id");
  CREATE INDEX "_projects_v_blocks_d_cards_order_idx" ON "_projects_v_blocks_d_cards" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_cards_parent_id_idx" ON "_projects_v_blocks_d_cards" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_cards_path_idx" ON "_projects_v_blocks_d_cards" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_d_brands_logos_order_idx" ON "_projects_v_blocks_d_brands_logos" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_brands_logos_parent_id_idx" ON "_projects_v_blocks_d_brands_logos" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_brands_logos_image_idx" ON "_projects_v_blocks_d_brands_logos" USING btree ("image_id");
  CREATE INDEX "_projects_v_blocks_d_brands_order_idx" ON "_projects_v_blocks_d_brands" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_brands_parent_id_idx" ON "_projects_v_blocks_d_brands" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_brands_path_idx" ON "_projects_v_blocks_d_brands" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_d_projects_links_order_idx" ON "_projects_v_blocks_d_projects_links" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_projects_links_parent_id_idx" ON "_projects_v_blocks_d_projects_links" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_projects_items_order_idx" ON "_projects_v_blocks_d_projects_items" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_projects_items_parent_id_idx" ON "_projects_v_blocks_d_projects_items" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_projects_items_image_idx" ON "_projects_v_blocks_d_projects_items" USING btree ("image_id");
  CREATE INDEX "_projects_v_blocks_d_projects_order_idx" ON "_projects_v_blocks_d_projects" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_projects_parent_id_idx" ON "_projects_v_blocks_d_projects" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_projects_path_idx" ON "_projects_v_blocks_d_projects" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_d_quote_order_idx" ON "_projects_v_blocks_d_quote" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_quote_parent_id_idx" ON "_projects_v_blocks_d_quote" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_quote_path_idx" ON "_projects_v_blocks_d_quote" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_d_quote_form_idx" ON "_projects_v_blocks_d_quote" USING btree ("form_id");
  CREATE INDEX "_projects_v_blocks_d_feature_hours_order_idx" ON "_projects_v_blocks_d_feature_hours" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_feature_hours_parent_id_idx" ON "_projects_v_blocks_d_feature_hours" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_feature_links_order_idx" ON "_projects_v_blocks_d_feature_links" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_feature_links_parent_id_idx" ON "_projects_v_blocks_d_feature_links" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_feature_order_idx" ON "_projects_v_blocks_d_feature" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_feature_parent_id_idx" ON "_projects_v_blocks_d_feature" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_feature_path_idx" ON "_projects_v_blocks_d_feature" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_d_feature_image_idx" ON "_projects_v_blocks_d_feature" USING btree ("image_id");
  CREATE INDEX "_projects_v_blocks_d_steps_items_order_idx" ON "_projects_v_blocks_d_steps_items" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_steps_items_parent_id_idx" ON "_projects_v_blocks_d_steps_items" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_steps_order_idx" ON "_projects_v_blocks_d_steps" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_steps_parent_id_idx" ON "_projects_v_blocks_d_steps" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_steps_path_idx" ON "_projects_v_blocks_d_steps" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_d_timeline_items_order_idx" ON "_projects_v_blocks_d_timeline_items" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_timeline_items_parent_id_idx" ON "_projects_v_blocks_d_timeline_items" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_timeline_order_idx" ON "_projects_v_blocks_d_timeline" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_timeline_parent_id_idx" ON "_projects_v_blocks_d_timeline" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_timeline_path_idx" ON "_projects_v_blocks_d_timeline" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_d_story_items_order_idx" ON "_projects_v_blocks_d_story_items" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_story_items_parent_id_idx" ON "_projects_v_blocks_d_story_items" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_story_order_idx" ON "_projects_v_blocks_d_story" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_story_parent_id_idx" ON "_projects_v_blocks_d_story" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_story_path_idx" ON "_projects_v_blocks_d_story" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_d_range_pills_order_idx" ON "_projects_v_blocks_d_range_pills" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_range_pills_parent_id_idx" ON "_projects_v_blocks_d_range_pills" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_range_items_order_idx" ON "_projects_v_blocks_d_range_items" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_range_items_parent_id_idx" ON "_projects_v_blocks_d_range_items" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_range_items_image_idx" ON "_projects_v_blocks_d_range_items" USING btree ("image_id");
  CREATE INDEX "_projects_v_blocks_d_range_order_idx" ON "_projects_v_blocks_d_range" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_range_parent_id_idx" ON "_projects_v_blocks_d_range" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_range_path_idx" ON "_projects_v_blocks_d_range" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_d_range_aside_image_idx" ON "_projects_v_blocks_d_range" USING btree ("aside_image_id");
  CREATE INDEX "_projects_v_blocks_d_showroom_cards_hours_order_idx" ON "_projects_v_blocks_d_showroom_cards_hours" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_showroom_cards_hours_parent_id_idx" ON "_projects_v_blocks_d_showroom_cards_hours" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_showroom_cards_links_order_idx" ON "_projects_v_blocks_d_showroom_cards_links" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_showroom_cards_links_parent_id_idx" ON "_projects_v_blocks_d_showroom_cards_links" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_showroom_cards_order_idx" ON "_projects_v_blocks_d_showroom_cards" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_showroom_cards_parent_id_idx" ON "_projects_v_blocks_d_showroom_cards" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_showroom_chips_order_idx" ON "_projects_v_blocks_d_showroom_chips" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_showroom_chips_parent_id_idx" ON "_projects_v_blocks_d_showroom_chips" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_showroom_areas_order_idx" ON "_projects_v_blocks_d_showroom_areas" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_showroom_areas_parent_id_idx" ON "_projects_v_blocks_d_showroom_areas" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_showroom_order_idx" ON "_projects_v_blocks_d_showroom" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_showroom_parent_id_idx" ON "_projects_v_blocks_d_showroom" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_showroom_path_idx" ON "_projects_v_blocks_d_showroom" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_d_showroom_image_idx" ON "_projects_v_blocks_d_showroom" USING btree ("image_id");
  CREATE INDEX "_projects_v_blocks_d_faq_questions_order_idx" ON "_projects_v_blocks_d_faq_questions" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_faq_questions_parent_id_idx" ON "_projects_v_blocks_d_faq_questions" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_faq_order_idx" ON "_projects_v_blocks_d_faq" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_faq_parent_id_idx" ON "_projects_v_blocks_d_faq" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_faq_path_idx" ON "_projects_v_blocks_d_faq" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_d_faq_image_idx" ON "_projects_v_blocks_d_faq" USING btree ("image_id");
  CREATE INDEX "_projects_v_blocks_d_blog_order_idx" ON "_projects_v_blocks_d_blog" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_blog_parent_id_idx" ON "_projects_v_blocks_d_blog" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_blog_path_idx" ON "_projects_v_blocks_d_blog" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_d_instagram_order_idx" ON "_projects_v_blocks_d_instagram" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_d_instagram_parent_id_idx" ON "_projects_v_blocks_d_instagram" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_d_instagram_path_idx" ON "_projects_v_blocks_d_instagram" USING btree ("_path");
  CREATE INDEX "locations_blocks_d_hero_order_idx" ON "locations_blocks_d_hero" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_hero_parent_id_idx" ON "locations_blocks_d_hero" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_hero_path_idx" ON "locations_blocks_d_hero" USING btree ("_path");
  CREATE INDEX "locations_blocks_d_hero_image_idx" ON "locations_blocks_d_hero" USING btree ("image_id");
  CREATE INDEX "locations_blocks_d_reviews_order_idx" ON "locations_blocks_d_reviews" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_reviews_parent_id_idx" ON "locations_blocks_d_reviews" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_reviews_path_idx" ON "locations_blocks_d_reviews" USING btree ("_path");
  CREATE INDEX "locations_blocks_d_trust_order_idx" ON "locations_blocks_d_trust" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_trust_parent_id_idx" ON "locations_blocks_d_trust" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_trust_path_idx" ON "locations_blocks_d_trust" USING btree ("_path");
  CREATE INDEX "locations_blocks_d_cards_items_order_idx" ON "locations_blocks_d_cards_items" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_cards_items_parent_id_idx" ON "locations_blocks_d_cards_items" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_cards_items_image_idx" ON "locations_blocks_d_cards_items" USING btree ("image_id");
  CREATE INDEX "locations_blocks_d_cards_order_idx" ON "locations_blocks_d_cards" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_cards_parent_id_idx" ON "locations_blocks_d_cards" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_cards_path_idx" ON "locations_blocks_d_cards" USING btree ("_path");
  CREATE INDEX "locations_blocks_d_brands_logos_order_idx" ON "locations_blocks_d_brands_logos" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_brands_logos_parent_id_idx" ON "locations_blocks_d_brands_logos" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_brands_logos_image_idx" ON "locations_blocks_d_brands_logos" USING btree ("image_id");
  CREATE INDEX "locations_blocks_d_brands_order_idx" ON "locations_blocks_d_brands" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_brands_parent_id_idx" ON "locations_blocks_d_brands" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_brands_path_idx" ON "locations_blocks_d_brands" USING btree ("_path");
  CREATE INDEX "locations_blocks_d_projects_links_order_idx" ON "locations_blocks_d_projects_links" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_projects_links_parent_id_idx" ON "locations_blocks_d_projects_links" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_projects_items_order_idx" ON "locations_blocks_d_projects_items" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_projects_items_parent_id_idx" ON "locations_blocks_d_projects_items" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_projects_items_image_idx" ON "locations_blocks_d_projects_items" USING btree ("image_id");
  CREATE INDEX "locations_blocks_d_projects_order_idx" ON "locations_blocks_d_projects" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_projects_parent_id_idx" ON "locations_blocks_d_projects" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_projects_path_idx" ON "locations_blocks_d_projects" USING btree ("_path");
  CREATE INDEX "locations_blocks_d_quote_order_idx" ON "locations_blocks_d_quote" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_quote_parent_id_idx" ON "locations_blocks_d_quote" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_quote_path_idx" ON "locations_blocks_d_quote" USING btree ("_path");
  CREATE INDEX "locations_blocks_d_quote_form_idx" ON "locations_blocks_d_quote" USING btree ("form_id");
  CREATE INDEX "locations_blocks_d_feature_hours_order_idx" ON "locations_blocks_d_feature_hours" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_feature_hours_parent_id_idx" ON "locations_blocks_d_feature_hours" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_feature_links_order_idx" ON "locations_blocks_d_feature_links" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_feature_links_parent_id_idx" ON "locations_blocks_d_feature_links" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_feature_order_idx" ON "locations_blocks_d_feature" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_feature_parent_id_idx" ON "locations_blocks_d_feature" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_feature_path_idx" ON "locations_blocks_d_feature" USING btree ("_path");
  CREATE INDEX "locations_blocks_d_feature_image_idx" ON "locations_blocks_d_feature" USING btree ("image_id");
  CREATE INDEX "locations_blocks_d_steps_items_order_idx" ON "locations_blocks_d_steps_items" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_steps_items_parent_id_idx" ON "locations_blocks_d_steps_items" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_steps_order_idx" ON "locations_blocks_d_steps" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_steps_parent_id_idx" ON "locations_blocks_d_steps" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_steps_path_idx" ON "locations_blocks_d_steps" USING btree ("_path");
  CREATE INDEX "locations_blocks_d_timeline_items_order_idx" ON "locations_blocks_d_timeline_items" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_timeline_items_parent_id_idx" ON "locations_blocks_d_timeline_items" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_timeline_order_idx" ON "locations_blocks_d_timeline" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_timeline_parent_id_idx" ON "locations_blocks_d_timeline" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_timeline_path_idx" ON "locations_blocks_d_timeline" USING btree ("_path");
  CREATE INDEX "locations_blocks_d_story_items_order_idx" ON "locations_blocks_d_story_items" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_story_items_parent_id_idx" ON "locations_blocks_d_story_items" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_story_order_idx" ON "locations_blocks_d_story" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_story_parent_id_idx" ON "locations_blocks_d_story" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_story_path_idx" ON "locations_blocks_d_story" USING btree ("_path");
  CREATE INDEX "locations_blocks_d_range_pills_order_idx" ON "locations_blocks_d_range_pills" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_range_pills_parent_id_idx" ON "locations_blocks_d_range_pills" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_range_items_order_idx" ON "locations_blocks_d_range_items" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_range_items_parent_id_idx" ON "locations_blocks_d_range_items" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_range_items_image_idx" ON "locations_blocks_d_range_items" USING btree ("image_id");
  CREATE INDEX "locations_blocks_d_range_order_idx" ON "locations_blocks_d_range" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_range_parent_id_idx" ON "locations_blocks_d_range" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_range_path_idx" ON "locations_blocks_d_range" USING btree ("_path");
  CREATE INDEX "locations_blocks_d_range_aside_image_idx" ON "locations_blocks_d_range" USING btree ("aside_image_id");
  CREATE INDEX "locations_blocks_d_showroom_cards_hours_order_idx" ON "locations_blocks_d_showroom_cards_hours" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_showroom_cards_hours_parent_id_idx" ON "locations_blocks_d_showroom_cards_hours" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_showroom_cards_links_order_idx" ON "locations_blocks_d_showroom_cards_links" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_showroom_cards_links_parent_id_idx" ON "locations_blocks_d_showroom_cards_links" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_showroom_cards_order_idx" ON "locations_blocks_d_showroom_cards" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_showroom_cards_parent_id_idx" ON "locations_blocks_d_showroom_cards" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_showroom_chips_order_idx" ON "locations_blocks_d_showroom_chips" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_showroom_chips_parent_id_idx" ON "locations_blocks_d_showroom_chips" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_showroom_areas_order_idx" ON "locations_blocks_d_showroom_areas" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_showroom_areas_parent_id_idx" ON "locations_blocks_d_showroom_areas" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_showroom_order_idx" ON "locations_blocks_d_showroom" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_showroom_parent_id_idx" ON "locations_blocks_d_showroom" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_showroom_path_idx" ON "locations_blocks_d_showroom" USING btree ("_path");
  CREATE INDEX "locations_blocks_d_showroom_image_idx" ON "locations_blocks_d_showroom" USING btree ("image_id");
  CREATE INDEX "locations_blocks_d_faq_questions_order_idx" ON "locations_blocks_d_faq_questions" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_faq_questions_parent_id_idx" ON "locations_blocks_d_faq_questions" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_faq_order_idx" ON "locations_blocks_d_faq" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_faq_parent_id_idx" ON "locations_blocks_d_faq" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_faq_path_idx" ON "locations_blocks_d_faq" USING btree ("_path");
  CREATE INDEX "locations_blocks_d_faq_image_idx" ON "locations_blocks_d_faq" USING btree ("image_id");
  CREATE INDEX "locations_blocks_d_blog_order_idx" ON "locations_blocks_d_blog" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_blog_parent_id_idx" ON "locations_blocks_d_blog" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_blog_path_idx" ON "locations_blocks_d_blog" USING btree ("_path");
  CREATE INDEX "locations_blocks_d_instagram_order_idx" ON "locations_blocks_d_instagram" USING btree ("_order");
  CREATE INDEX "locations_blocks_d_instagram_parent_id_idx" ON "locations_blocks_d_instagram" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_d_instagram_path_idx" ON "locations_blocks_d_instagram" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_d_hero_order_idx" ON "_locations_v_blocks_d_hero" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_hero_parent_id_idx" ON "_locations_v_blocks_d_hero" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_hero_path_idx" ON "_locations_v_blocks_d_hero" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_d_hero_image_idx" ON "_locations_v_blocks_d_hero" USING btree ("image_id");
  CREATE INDEX "_locations_v_blocks_d_reviews_order_idx" ON "_locations_v_blocks_d_reviews" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_reviews_parent_id_idx" ON "_locations_v_blocks_d_reviews" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_reviews_path_idx" ON "_locations_v_blocks_d_reviews" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_d_trust_order_idx" ON "_locations_v_blocks_d_trust" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_trust_parent_id_idx" ON "_locations_v_blocks_d_trust" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_trust_path_idx" ON "_locations_v_blocks_d_trust" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_d_cards_items_order_idx" ON "_locations_v_blocks_d_cards_items" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_cards_items_parent_id_idx" ON "_locations_v_blocks_d_cards_items" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_cards_items_image_idx" ON "_locations_v_blocks_d_cards_items" USING btree ("image_id");
  CREATE INDEX "_locations_v_blocks_d_cards_order_idx" ON "_locations_v_blocks_d_cards" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_cards_parent_id_idx" ON "_locations_v_blocks_d_cards" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_cards_path_idx" ON "_locations_v_blocks_d_cards" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_d_brands_logos_order_idx" ON "_locations_v_blocks_d_brands_logos" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_brands_logos_parent_id_idx" ON "_locations_v_blocks_d_brands_logos" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_brands_logos_image_idx" ON "_locations_v_blocks_d_brands_logos" USING btree ("image_id");
  CREATE INDEX "_locations_v_blocks_d_brands_order_idx" ON "_locations_v_blocks_d_brands" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_brands_parent_id_idx" ON "_locations_v_blocks_d_brands" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_brands_path_idx" ON "_locations_v_blocks_d_brands" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_d_projects_links_order_idx" ON "_locations_v_blocks_d_projects_links" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_projects_links_parent_id_idx" ON "_locations_v_blocks_d_projects_links" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_projects_items_order_idx" ON "_locations_v_blocks_d_projects_items" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_projects_items_parent_id_idx" ON "_locations_v_blocks_d_projects_items" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_projects_items_image_idx" ON "_locations_v_blocks_d_projects_items" USING btree ("image_id");
  CREATE INDEX "_locations_v_blocks_d_projects_order_idx" ON "_locations_v_blocks_d_projects" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_projects_parent_id_idx" ON "_locations_v_blocks_d_projects" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_projects_path_idx" ON "_locations_v_blocks_d_projects" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_d_quote_order_idx" ON "_locations_v_blocks_d_quote" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_quote_parent_id_idx" ON "_locations_v_blocks_d_quote" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_quote_path_idx" ON "_locations_v_blocks_d_quote" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_d_quote_form_idx" ON "_locations_v_blocks_d_quote" USING btree ("form_id");
  CREATE INDEX "_locations_v_blocks_d_feature_hours_order_idx" ON "_locations_v_blocks_d_feature_hours" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_feature_hours_parent_id_idx" ON "_locations_v_blocks_d_feature_hours" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_feature_links_order_idx" ON "_locations_v_blocks_d_feature_links" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_feature_links_parent_id_idx" ON "_locations_v_blocks_d_feature_links" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_feature_order_idx" ON "_locations_v_blocks_d_feature" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_feature_parent_id_idx" ON "_locations_v_blocks_d_feature" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_feature_path_idx" ON "_locations_v_blocks_d_feature" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_d_feature_image_idx" ON "_locations_v_blocks_d_feature" USING btree ("image_id");
  CREATE INDEX "_locations_v_blocks_d_steps_items_order_idx" ON "_locations_v_blocks_d_steps_items" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_steps_items_parent_id_idx" ON "_locations_v_blocks_d_steps_items" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_steps_order_idx" ON "_locations_v_blocks_d_steps" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_steps_parent_id_idx" ON "_locations_v_blocks_d_steps" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_steps_path_idx" ON "_locations_v_blocks_d_steps" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_d_timeline_items_order_idx" ON "_locations_v_blocks_d_timeline_items" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_timeline_items_parent_id_idx" ON "_locations_v_blocks_d_timeline_items" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_timeline_order_idx" ON "_locations_v_blocks_d_timeline" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_timeline_parent_id_idx" ON "_locations_v_blocks_d_timeline" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_timeline_path_idx" ON "_locations_v_blocks_d_timeline" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_d_story_items_order_idx" ON "_locations_v_blocks_d_story_items" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_story_items_parent_id_idx" ON "_locations_v_blocks_d_story_items" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_story_order_idx" ON "_locations_v_blocks_d_story" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_story_parent_id_idx" ON "_locations_v_blocks_d_story" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_story_path_idx" ON "_locations_v_blocks_d_story" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_d_range_pills_order_idx" ON "_locations_v_blocks_d_range_pills" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_range_pills_parent_id_idx" ON "_locations_v_blocks_d_range_pills" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_range_items_order_idx" ON "_locations_v_blocks_d_range_items" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_range_items_parent_id_idx" ON "_locations_v_blocks_d_range_items" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_range_items_image_idx" ON "_locations_v_blocks_d_range_items" USING btree ("image_id");
  CREATE INDEX "_locations_v_blocks_d_range_order_idx" ON "_locations_v_blocks_d_range" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_range_parent_id_idx" ON "_locations_v_blocks_d_range" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_range_path_idx" ON "_locations_v_blocks_d_range" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_d_range_aside_image_idx" ON "_locations_v_blocks_d_range" USING btree ("aside_image_id");
  CREATE INDEX "_locations_v_blocks_d_showroom_cards_hours_order_idx" ON "_locations_v_blocks_d_showroom_cards_hours" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_showroom_cards_hours_parent_id_idx" ON "_locations_v_blocks_d_showroom_cards_hours" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_showroom_cards_links_order_idx" ON "_locations_v_blocks_d_showroom_cards_links" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_showroom_cards_links_parent_id_idx" ON "_locations_v_blocks_d_showroom_cards_links" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_showroom_cards_order_idx" ON "_locations_v_blocks_d_showroom_cards" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_showroom_cards_parent_id_idx" ON "_locations_v_blocks_d_showroom_cards" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_showroom_chips_order_idx" ON "_locations_v_blocks_d_showroom_chips" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_showroom_chips_parent_id_idx" ON "_locations_v_blocks_d_showroom_chips" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_showroom_areas_order_idx" ON "_locations_v_blocks_d_showroom_areas" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_showroom_areas_parent_id_idx" ON "_locations_v_blocks_d_showroom_areas" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_showroom_order_idx" ON "_locations_v_blocks_d_showroom" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_showroom_parent_id_idx" ON "_locations_v_blocks_d_showroom" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_showroom_path_idx" ON "_locations_v_blocks_d_showroom" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_d_showroom_image_idx" ON "_locations_v_blocks_d_showroom" USING btree ("image_id");
  CREATE INDEX "_locations_v_blocks_d_faq_questions_order_idx" ON "_locations_v_blocks_d_faq_questions" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_faq_questions_parent_id_idx" ON "_locations_v_blocks_d_faq_questions" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_faq_order_idx" ON "_locations_v_blocks_d_faq" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_faq_parent_id_idx" ON "_locations_v_blocks_d_faq" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_faq_path_idx" ON "_locations_v_blocks_d_faq" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_d_faq_image_idx" ON "_locations_v_blocks_d_faq" USING btree ("image_id");
  CREATE INDEX "_locations_v_blocks_d_blog_order_idx" ON "_locations_v_blocks_d_blog" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_blog_parent_id_idx" ON "_locations_v_blocks_d_blog" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_blog_path_idx" ON "_locations_v_blocks_d_blog" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_d_instagram_order_idx" ON "_locations_v_blocks_d_instagram" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_d_instagram_parent_id_idx" ON "_locations_v_blocks_d_instagram" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_d_instagram_path_idx" ON "_locations_v_blocks_d_instagram" USING btree ("_path");
  CREATE INDEX "header_mobile_nav_order_idx" ON "header_mobile_nav" USING btree ("_order");
  CREATE INDEX "header_mobile_nav_parent_id_idx" ON "header_mobile_nav" USING btree ("_parent_id");
  CREATE INDEX "footer_hours_order_idx" ON "footer_hours" USING btree ("_order");
  CREATE INDEX "footer_hours_parent_id_idx" ON "footer_hours" USING btree ("_parent_id");
  CREATE INDEX "settings_trust_strip_order_idx" ON "settings_trust_strip" USING btree ("_order");
  CREATE INDEX "settings_trust_strip_parent_id_idx" ON "settings_trust_strip" USING btree ("_parent_id");
  CREATE INDEX "settings_help_me_choose_tile_images_order_idx" ON "settings_help_me_choose_tile_images" USING btree ("_order");
  CREATE INDEX "settings_help_me_choose_tile_images_parent_id_idx" ON "settings_help_me_choose_tile_images" USING btree ("_parent_id");
  CREATE INDEX "settings_help_me_choose_tile_images_image_idx" ON "settings_help_me_choose_tile_images" USING btree ("image_id");
  ALTER TABLE "posts" ADD CONSTRAINT "posts_sidebar_card_image_id_media_id_fk" FOREIGN KEY ("sidebar_card_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_sidebar_card_image_id_media_id_fk" FOREIGN KEY ("version_sidebar_card_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_help_me_choose_form_id_forms_id_fk" FOREIGN KEY ("help_me_choose_form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_quote_form_id_forms_id_fk" FOREIGN KEY ("quote_form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "posts_sidebar_card_sidebar_card_image_idx" ON "posts" USING btree ("sidebar_card_image_id");
  CREATE INDEX "_posts_v_version_sidebar_card_version_sidebar_card_image_idx" ON "_posts_v" USING btree ("version_sidebar_card_image_id");
  CREATE INDEX "settings_help_me_choose_help_me_choose_form_idx" ON "settings" USING btree ("help_me_choose_form_id");
  CREATE INDEX "settings_quote_quote_form_idx" ON "settings" USING btree ("quote_form_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_d_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_d_reviews" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_d_trust" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_d_cards_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_d_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_d_brands_logos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_d_brands" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_d_projects_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_d_projects_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_d_projects" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_d_quote" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_d_feature_hours" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_d_feature_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_d_feature" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_d_steps_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_d_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_d_timeline_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_d_timeline" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_d_story_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_d_story" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_d_range_pills" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_d_range_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_d_range" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_d_showroom_cards_hours" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_d_showroom_cards_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_d_showroom_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_d_showroom_chips" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_d_showroom_areas" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_d_showroom" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_d_faq_questions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_d_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_d_blog" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_d_instagram" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_reviews" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_trust" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_cards_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_brands_logos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_brands" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_projects_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_projects_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_projects" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_quote" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_feature_hours" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_feature_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_feature" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_steps_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_timeline_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_timeline" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_story_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_story" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_range_pills" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_range_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_range" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_showroom_cards_hours" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_showroom_cards_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_showroom_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_showroom_chips" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_showroom_areas" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_showroom" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_faq_questions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_blog" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_d_instagram" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_reviews" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_trust" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_cards_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_brands_logos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_brands" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_projects_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_projects_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_projects" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_quote" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_feature_hours" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_feature_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_feature" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_steps_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_timeline_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_timeline" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_story_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_story" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_range_pills" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_range_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_range" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_showroom_cards_hours" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_showroom_cards_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_showroom_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_showroom_chips" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_showroom_areas" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_showroom" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_faq_questions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_blog" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_d_instagram" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_reviews" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_trust" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_cards_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_brands_logos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_brands" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_projects_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_projects_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_projects" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_quote" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_feature_hours" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_feature_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_feature" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_steps_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_timeline_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_timeline" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_story_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_story" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_range_pills" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_range_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_range" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_showroom_cards_hours" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_showroom_cards_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_showroom_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_showroom_chips" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_showroom_areas" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_showroom" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_faq_questions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_blog" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_d_instagram" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_reviews" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_trust" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_cards_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_brands_logos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_brands" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_projects_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_projects_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_projects" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_quote" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_feature_hours" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_feature_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_feature" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_steps_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_timeline_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_timeline" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_story_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_story" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_range_pills" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_range_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_range" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_showroom_cards_hours" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_showroom_cards_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_showroom_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_showroom_chips" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_showroom_areas" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_showroom" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_faq_questions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_blog" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_blocks_d_instagram" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_reviews" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_trust" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_cards_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_brands_logos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_brands" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_projects_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_projects_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_projects" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_quote" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_feature_hours" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_feature_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_feature" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_steps_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_timeline_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_timeline" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_story_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_story" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_range_pills" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_range_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_range" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_showroom_cards_hours" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_showroom_cards_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_showroom_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_showroom_chips" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_showroom_areas" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_showroom" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_faq_questions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_blog" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_locations_v_blocks_d_instagram" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "header_mobile_nav" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_hours" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "settings_trust_strip" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "settings_help_me_choose_tile_images" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_d_hero" CASCADE;
  DROP TABLE "pages_blocks_d_reviews" CASCADE;
  DROP TABLE "pages_blocks_d_trust" CASCADE;
  DROP TABLE "pages_blocks_d_cards_items" CASCADE;
  DROP TABLE "pages_blocks_d_cards" CASCADE;
  DROP TABLE "pages_blocks_d_brands_logos" CASCADE;
  DROP TABLE "pages_blocks_d_brands" CASCADE;
  DROP TABLE "pages_blocks_d_projects_links" CASCADE;
  DROP TABLE "pages_blocks_d_projects_items" CASCADE;
  DROP TABLE "pages_blocks_d_projects" CASCADE;
  DROP TABLE "pages_blocks_d_quote" CASCADE;
  DROP TABLE "pages_blocks_d_feature_hours" CASCADE;
  DROP TABLE "pages_blocks_d_feature_links" CASCADE;
  DROP TABLE "pages_blocks_d_feature" CASCADE;
  DROP TABLE "pages_blocks_d_steps_items" CASCADE;
  DROP TABLE "pages_blocks_d_steps" CASCADE;
  DROP TABLE "pages_blocks_d_timeline_items" CASCADE;
  DROP TABLE "pages_blocks_d_timeline" CASCADE;
  DROP TABLE "pages_blocks_d_story_items" CASCADE;
  DROP TABLE "pages_blocks_d_story" CASCADE;
  DROP TABLE "pages_blocks_d_range_pills" CASCADE;
  DROP TABLE "pages_blocks_d_range_items" CASCADE;
  DROP TABLE "pages_blocks_d_range" CASCADE;
  DROP TABLE "pages_blocks_d_showroom_cards_hours" CASCADE;
  DROP TABLE "pages_blocks_d_showroom_cards_links" CASCADE;
  DROP TABLE "pages_blocks_d_showroom_cards" CASCADE;
  DROP TABLE "pages_blocks_d_showroom_chips" CASCADE;
  DROP TABLE "pages_blocks_d_showroom_areas" CASCADE;
  DROP TABLE "pages_blocks_d_showroom" CASCADE;
  DROP TABLE "pages_blocks_d_faq_questions" CASCADE;
  DROP TABLE "pages_blocks_d_faq" CASCADE;
  DROP TABLE "pages_blocks_d_blog" CASCADE;
  DROP TABLE "pages_blocks_d_instagram" CASCADE;
  DROP TABLE "_pages_v_blocks_d_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_d_reviews" CASCADE;
  DROP TABLE "_pages_v_blocks_d_trust" CASCADE;
  DROP TABLE "_pages_v_blocks_d_cards_items" CASCADE;
  DROP TABLE "_pages_v_blocks_d_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_d_brands_logos" CASCADE;
  DROP TABLE "_pages_v_blocks_d_brands" CASCADE;
  DROP TABLE "_pages_v_blocks_d_projects_links" CASCADE;
  DROP TABLE "_pages_v_blocks_d_projects_items" CASCADE;
  DROP TABLE "_pages_v_blocks_d_projects" CASCADE;
  DROP TABLE "_pages_v_blocks_d_quote" CASCADE;
  DROP TABLE "_pages_v_blocks_d_feature_hours" CASCADE;
  DROP TABLE "_pages_v_blocks_d_feature_links" CASCADE;
  DROP TABLE "_pages_v_blocks_d_feature" CASCADE;
  DROP TABLE "_pages_v_blocks_d_steps_items" CASCADE;
  DROP TABLE "_pages_v_blocks_d_steps" CASCADE;
  DROP TABLE "_pages_v_blocks_d_timeline_items" CASCADE;
  DROP TABLE "_pages_v_blocks_d_timeline" CASCADE;
  DROP TABLE "_pages_v_blocks_d_story_items" CASCADE;
  DROP TABLE "_pages_v_blocks_d_story" CASCADE;
  DROP TABLE "_pages_v_blocks_d_range_pills" CASCADE;
  DROP TABLE "_pages_v_blocks_d_range_items" CASCADE;
  DROP TABLE "_pages_v_blocks_d_range" CASCADE;
  DROP TABLE "_pages_v_blocks_d_showroom_cards_hours" CASCADE;
  DROP TABLE "_pages_v_blocks_d_showroom_cards_links" CASCADE;
  DROP TABLE "_pages_v_blocks_d_showroom_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_d_showroom_chips" CASCADE;
  DROP TABLE "_pages_v_blocks_d_showroom_areas" CASCADE;
  DROP TABLE "_pages_v_blocks_d_showroom" CASCADE;
  DROP TABLE "_pages_v_blocks_d_faq_questions" CASCADE;
  DROP TABLE "_pages_v_blocks_d_faq" CASCADE;
  DROP TABLE "_pages_v_blocks_d_blog" CASCADE;
  DROP TABLE "_pages_v_blocks_d_instagram" CASCADE;
  DROP TABLE "projects_blocks_d_hero" CASCADE;
  DROP TABLE "projects_blocks_d_reviews" CASCADE;
  DROP TABLE "projects_blocks_d_trust" CASCADE;
  DROP TABLE "projects_blocks_d_cards_items" CASCADE;
  DROP TABLE "projects_blocks_d_cards" CASCADE;
  DROP TABLE "projects_blocks_d_brands_logos" CASCADE;
  DROP TABLE "projects_blocks_d_brands" CASCADE;
  DROP TABLE "projects_blocks_d_projects_links" CASCADE;
  DROP TABLE "projects_blocks_d_projects_items" CASCADE;
  DROP TABLE "projects_blocks_d_projects" CASCADE;
  DROP TABLE "projects_blocks_d_quote" CASCADE;
  DROP TABLE "projects_blocks_d_feature_hours" CASCADE;
  DROP TABLE "projects_blocks_d_feature_links" CASCADE;
  DROP TABLE "projects_blocks_d_feature" CASCADE;
  DROP TABLE "projects_blocks_d_steps_items" CASCADE;
  DROP TABLE "projects_blocks_d_steps" CASCADE;
  DROP TABLE "projects_blocks_d_timeline_items" CASCADE;
  DROP TABLE "projects_blocks_d_timeline" CASCADE;
  DROP TABLE "projects_blocks_d_story_items" CASCADE;
  DROP TABLE "projects_blocks_d_story" CASCADE;
  DROP TABLE "projects_blocks_d_range_pills" CASCADE;
  DROP TABLE "projects_blocks_d_range_items" CASCADE;
  DROP TABLE "projects_blocks_d_range" CASCADE;
  DROP TABLE "projects_blocks_d_showroom_cards_hours" CASCADE;
  DROP TABLE "projects_blocks_d_showroom_cards_links" CASCADE;
  DROP TABLE "projects_blocks_d_showroom_cards" CASCADE;
  DROP TABLE "projects_blocks_d_showroom_chips" CASCADE;
  DROP TABLE "projects_blocks_d_showroom_areas" CASCADE;
  DROP TABLE "projects_blocks_d_showroom" CASCADE;
  DROP TABLE "projects_blocks_d_faq_questions" CASCADE;
  DROP TABLE "projects_blocks_d_faq" CASCADE;
  DROP TABLE "projects_blocks_d_blog" CASCADE;
  DROP TABLE "projects_blocks_d_instagram" CASCADE;
  DROP TABLE "_projects_v_blocks_d_hero" CASCADE;
  DROP TABLE "_projects_v_blocks_d_reviews" CASCADE;
  DROP TABLE "_projects_v_blocks_d_trust" CASCADE;
  DROP TABLE "_projects_v_blocks_d_cards_items" CASCADE;
  DROP TABLE "_projects_v_blocks_d_cards" CASCADE;
  DROP TABLE "_projects_v_blocks_d_brands_logos" CASCADE;
  DROP TABLE "_projects_v_blocks_d_brands" CASCADE;
  DROP TABLE "_projects_v_blocks_d_projects_links" CASCADE;
  DROP TABLE "_projects_v_blocks_d_projects_items" CASCADE;
  DROP TABLE "_projects_v_blocks_d_projects" CASCADE;
  DROP TABLE "_projects_v_blocks_d_quote" CASCADE;
  DROP TABLE "_projects_v_blocks_d_feature_hours" CASCADE;
  DROP TABLE "_projects_v_blocks_d_feature_links" CASCADE;
  DROP TABLE "_projects_v_blocks_d_feature" CASCADE;
  DROP TABLE "_projects_v_blocks_d_steps_items" CASCADE;
  DROP TABLE "_projects_v_blocks_d_steps" CASCADE;
  DROP TABLE "_projects_v_blocks_d_timeline_items" CASCADE;
  DROP TABLE "_projects_v_blocks_d_timeline" CASCADE;
  DROP TABLE "_projects_v_blocks_d_story_items" CASCADE;
  DROP TABLE "_projects_v_blocks_d_story" CASCADE;
  DROP TABLE "_projects_v_blocks_d_range_pills" CASCADE;
  DROP TABLE "_projects_v_blocks_d_range_items" CASCADE;
  DROP TABLE "_projects_v_blocks_d_range" CASCADE;
  DROP TABLE "_projects_v_blocks_d_showroom_cards_hours" CASCADE;
  DROP TABLE "_projects_v_blocks_d_showroom_cards_links" CASCADE;
  DROP TABLE "_projects_v_blocks_d_showroom_cards" CASCADE;
  DROP TABLE "_projects_v_blocks_d_showroom_chips" CASCADE;
  DROP TABLE "_projects_v_blocks_d_showroom_areas" CASCADE;
  DROP TABLE "_projects_v_blocks_d_showroom" CASCADE;
  DROP TABLE "_projects_v_blocks_d_faq_questions" CASCADE;
  DROP TABLE "_projects_v_blocks_d_faq" CASCADE;
  DROP TABLE "_projects_v_blocks_d_blog" CASCADE;
  DROP TABLE "_projects_v_blocks_d_instagram" CASCADE;
  DROP TABLE "locations_blocks_d_hero" CASCADE;
  DROP TABLE "locations_blocks_d_reviews" CASCADE;
  DROP TABLE "locations_blocks_d_trust" CASCADE;
  DROP TABLE "locations_blocks_d_cards_items" CASCADE;
  DROP TABLE "locations_blocks_d_cards" CASCADE;
  DROP TABLE "locations_blocks_d_brands_logos" CASCADE;
  DROP TABLE "locations_blocks_d_brands" CASCADE;
  DROP TABLE "locations_blocks_d_projects_links" CASCADE;
  DROP TABLE "locations_blocks_d_projects_items" CASCADE;
  DROP TABLE "locations_blocks_d_projects" CASCADE;
  DROP TABLE "locations_blocks_d_quote" CASCADE;
  DROP TABLE "locations_blocks_d_feature_hours" CASCADE;
  DROP TABLE "locations_blocks_d_feature_links" CASCADE;
  DROP TABLE "locations_blocks_d_feature" CASCADE;
  DROP TABLE "locations_blocks_d_steps_items" CASCADE;
  DROP TABLE "locations_blocks_d_steps" CASCADE;
  DROP TABLE "locations_blocks_d_timeline_items" CASCADE;
  DROP TABLE "locations_blocks_d_timeline" CASCADE;
  DROP TABLE "locations_blocks_d_story_items" CASCADE;
  DROP TABLE "locations_blocks_d_story" CASCADE;
  DROP TABLE "locations_blocks_d_range_pills" CASCADE;
  DROP TABLE "locations_blocks_d_range_items" CASCADE;
  DROP TABLE "locations_blocks_d_range" CASCADE;
  DROP TABLE "locations_blocks_d_showroom_cards_hours" CASCADE;
  DROP TABLE "locations_blocks_d_showroom_cards_links" CASCADE;
  DROP TABLE "locations_blocks_d_showroom_cards" CASCADE;
  DROP TABLE "locations_blocks_d_showroom_chips" CASCADE;
  DROP TABLE "locations_blocks_d_showroom_areas" CASCADE;
  DROP TABLE "locations_blocks_d_showroom" CASCADE;
  DROP TABLE "locations_blocks_d_faq_questions" CASCADE;
  DROP TABLE "locations_blocks_d_faq" CASCADE;
  DROP TABLE "locations_blocks_d_blog" CASCADE;
  DROP TABLE "locations_blocks_d_instagram" CASCADE;
  DROP TABLE "_locations_v_blocks_d_hero" CASCADE;
  DROP TABLE "_locations_v_blocks_d_reviews" CASCADE;
  DROP TABLE "_locations_v_blocks_d_trust" CASCADE;
  DROP TABLE "_locations_v_blocks_d_cards_items" CASCADE;
  DROP TABLE "_locations_v_blocks_d_cards" CASCADE;
  DROP TABLE "_locations_v_blocks_d_brands_logos" CASCADE;
  DROP TABLE "_locations_v_blocks_d_brands" CASCADE;
  DROP TABLE "_locations_v_blocks_d_projects_links" CASCADE;
  DROP TABLE "_locations_v_blocks_d_projects_items" CASCADE;
  DROP TABLE "_locations_v_blocks_d_projects" CASCADE;
  DROP TABLE "_locations_v_blocks_d_quote" CASCADE;
  DROP TABLE "_locations_v_blocks_d_feature_hours" CASCADE;
  DROP TABLE "_locations_v_blocks_d_feature_links" CASCADE;
  DROP TABLE "_locations_v_blocks_d_feature" CASCADE;
  DROP TABLE "_locations_v_blocks_d_steps_items" CASCADE;
  DROP TABLE "_locations_v_blocks_d_steps" CASCADE;
  DROP TABLE "_locations_v_blocks_d_timeline_items" CASCADE;
  DROP TABLE "_locations_v_blocks_d_timeline" CASCADE;
  DROP TABLE "_locations_v_blocks_d_story_items" CASCADE;
  DROP TABLE "_locations_v_blocks_d_story" CASCADE;
  DROP TABLE "_locations_v_blocks_d_range_pills" CASCADE;
  DROP TABLE "_locations_v_blocks_d_range_items" CASCADE;
  DROP TABLE "_locations_v_blocks_d_range" CASCADE;
  DROP TABLE "_locations_v_blocks_d_showroom_cards_hours" CASCADE;
  DROP TABLE "_locations_v_blocks_d_showroom_cards_links" CASCADE;
  DROP TABLE "_locations_v_blocks_d_showroom_cards" CASCADE;
  DROP TABLE "_locations_v_blocks_d_showroom_chips" CASCADE;
  DROP TABLE "_locations_v_blocks_d_showroom_areas" CASCADE;
  DROP TABLE "_locations_v_blocks_d_showroom" CASCADE;
  DROP TABLE "_locations_v_blocks_d_faq_questions" CASCADE;
  DROP TABLE "_locations_v_blocks_d_faq" CASCADE;
  DROP TABLE "_locations_v_blocks_d_blog" CASCADE;
  DROP TABLE "_locations_v_blocks_d_instagram" CASCADE;
  DROP TABLE "header_mobile_nav" CASCADE;
  DROP TABLE "footer_hours" CASCADE;
  DROP TABLE "settings_trust_strip" CASCADE;
  DROP TABLE "settings_help_me_choose_tile_images" CASCADE;
  ALTER TABLE "posts" DROP CONSTRAINT "posts_sidebar_card_image_id_media_id_fk";
  
  ALTER TABLE "_posts_v" DROP CONSTRAINT "_posts_v_version_sidebar_card_image_id_media_id_fk";
  
  ALTER TABLE "settings" DROP CONSTRAINT "settings_help_me_choose_form_id_forms_id_fk";
  
  ALTER TABLE "settings" DROP CONSTRAINT "settings_quote_form_id_forms_id_fk";
  
  DROP INDEX "posts_sidebar_card_sidebar_card_image_idx";
  DROP INDEX "_posts_v_version_sidebar_card_version_sidebar_card_image_idx";
  DROP INDEX "settings_help_me_choose_help_me_choose_form_idx";
  DROP INDEX "settings_quote_quote_form_idx";
  ALTER TABLE "pages" DROP COLUMN "template";
  ALTER TABLE "_pages_v" DROP COLUMN "version_template";
  ALTER TABLE "projects" DROP COLUMN "template";
  ALTER TABLE "_projects_v" DROP COLUMN "version_template";
  ALTER TABLE "locations" DROP COLUMN "template";
  ALTER TABLE "_locations_v" DROP COLUMN "version_template";
  ALTER TABLE "posts" DROP COLUMN "sidebar_card_image_id";
  ALTER TABLE "posts" DROP COLUMN "sidebar_card_title";
  ALTER TABLE "posts" DROP COLUMN "sidebar_card_url";
  ALTER TABLE "posts" DROP COLUMN "sidebar_card_text";
  ALTER TABLE "_posts_v" DROP COLUMN "version_sidebar_card_image_id";
  ALTER TABLE "_posts_v" DROP COLUMN "version_sidebar_card_title";
  ALTER TABLE "_posts_v" DROP COLUMN "version_sidebar_card_url";
  ALTER TABLE "_posts_v" DROP COLUMN "version_sidebar_card_text";
  ALTER TABLE "reviews" DROP COLUMN "date";
  ALTER TABLE "header" DROP COLUMN "mobile_bar_call_label";
  ALTER TABLE "header" DROP COLUMN "mobile_bar_label";
  ALTER TABLE "header" DROP COLUMN "mobile_bar_url";
  ALTER TABLE "footer_accreditations" DROP COLUMN "stars";
  ALTER TABLE "settings" DROP COLUMN "rating_label";
  ALTER TABLE "settings" DROP COLUMN "reviews_link_label";
  ALTER TABLE "settings" DROP COLUMN "help_me_choose_form_id";
  ALTER TABLE "settings" DROP COLUMN "help_me_choose_title";
  ALTER TABLE "settings" DROP COLUMN "help_me_choose_step2_title";
  ALTER TABLE "settings" DROP COLUMN "help_me_choose_step3_title";
  ALTER TABLE "settings" DROP COLUMN "help_me_choose_next_label";
  ALTER TABLE "settings" DROP COLUMN "help_me_choose_back_label";
  ALTER TABLE "settings" DROP COLUMN "help_me_choose_call_label";
  ALTER TABLE "settings" DROP COLUMN "help_me_choose_send_another_label";
  ALTER TABLE "settings" DROP COLUMN "help_me_choose_of_label";
  ALTER TABLE "settings" DROP COLUMN "help_me_choose_last_step_label";
  ALTER TABLE "settings" DROP COLUMN "help_me_choose_done_label";
  ALTER TABLE "settings" DROP COLUMN "help_me_choose_first_step";
  ALTER TABLE "settings" DROP COLUMN "quote_heading";
  ALTER TABLE "settings" DROP COLUMN "quote_text";
  ALTER TABLE "settings" DROP COLUMN "quote_form_id";
  ALTER TABLE "settings" DROP COLUMN "quote_call_label";
  ALTER TABLE "settings" DROP COLUMN "quote_note";
  ALTER TABLE "settings" DROP COLUMN "blog_eyebrow";
  ALTER TABLE "settings" DROP COLUMN "blog_page_title";
  ALTER TABLE "settings" DROP COLUMN "reviews_heading";
  ALTER TABLE "settings" DROP COLUMN "map_url";
  DROP TYPE "public"."enum_pages_blocks_d_hero_style";
  DROP TYPE "public"."enum_pages_blocks_d_hero_background";
  DROP TYPE "public"."enum_pages_blocks_d_cards_style";
  DROP TYPE "public"."enum_pages_blocks_d_brands_link_type";
  DROP TYPE "public"."enum_pages_blocks_d_brands_help_link_type";
  DROP TYPE "public"."enum_pages_blocks_d_projects_links_link_type";
  DROP TYPE "public"."enum_pages_blocks_d_projects_links_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_d_projects_style";
  DROP TYPE "public"."enum_pages_blocks_d_projects_panel_link_type";
  DROP TYPE "public"."enum_pages_blocks_d_feature_links_link_type";
  DROP TYPE "public"."enum_pages_blocks_d_feature_links_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_d_feature_style";
  DROP TYPE "public"."enum_pages_blocks_d_steps_style";
  DROP TYPE "public"."enum_pages_blocks_d_timeline_panel_link_type";
  DROP TYPE "public"."enum_pages_blocks_d_story_link_type";
  DROP TYPE "public"."enum_pages_blocks_d_range_card_style";
  DROP TYPE "public"."enum_pages_blocks_d_range_help_link_type";
  DROP TYPE "public"."enum_pages_blocks_d_showroom_cards_links_style";
  DROP TYPE "public"."enum_pages_blocks_d_showroom_cards_link_type";
  DROP TYPE "public"."enum_pages_blocks_d_showroom_cards_button_type";
  DROP TYPE "public"."enum_pages_blocks_d_showroom_style";
  DROP TYPE "public"."enum_pages_blocks_d_showroom_link_type";
  DROP TYPE "public"."enum_pages_blocks_d_faq_style";
  DROP TYPE "public"."enum_pages_template";
  DROP TYPE "public"."enum__pages_v_blocks_d_hero_style";
  DROP TYPE "public"."enum__pages_v_blocks_d_hero_background";
  DROP TYPE "public"."enum__pages_v_blocks_d_cards_style";
  DROP TYPE "public"."enum__pages_v_blocks_d_brands_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_d_brands_help_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_d_projects_links_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_d_projects_links_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_d_projects_style";
  DROP TYPE "public"."enum__pages_v_blocks_d_projects_panel_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_d_feature_links_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_d_feature_links_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_d_feature_style";
  DROP TYPE "public"."enum__pages_v_blocks_d_steps_style";
  DROP TYPE "public"."enum__pages_v_blocks_d_timeline_panel_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_d_story_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_d_range_card_style";
  DROP TYPE "public"."enum__pages_v_blocks_d_range_help_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_d_showroom_cards_links_style";
  DROP TYPE "public"."enum__pages_v_blocks_d_showroom_cards_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_d_showroom_cards_button_type";
  DROP TYPE "public"."enum__pages_v_blocks_d_showroom_style";
  DROP TYPE "public"."enum__pages_v_blocks_d_showroom_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_d_faq_style";
  DROP TYPE "public"."enum__pages_v_version_template";
  DROP TYPE "public"."enum_projects_blocks_d_hero_style";
  DROP TYPE "public"."enum_projects_blocks_d_hero_background";
  DROP TYPE "public"."enum_projects_blocks_d_cards_style";
  DROP TYPE "public"."enum_projects_blocks_d_brands_link_type";
  DROP TYPE "public"."enum_projects_blocks_d_brands_help_link_type";
  DROP TYPE "public"."enum_projects_blocks_d_projects_links_link_type";
  DROP TYPE "public"."enum_projects_blocks_d_projects_links_link_appearance";
  DROP TYPE "public"."enum_projects_blocks_d_projects_style";
  DROP TYPE "public"."enum_projects_blocks_d_projects_panel_link_type";
  DROP TYPE "public"."enum_projects_blocks_d_feature_links_link_type";
  DROP TYPE "public"."enum_projects_blocks_d_feature_links_link_appearance";
  DROP TYPE "public"."enum_projects_blocks_d_feature_style";
  DROP TYPE "public"."enum_projects_blocks_d_steps_style";
  DROP TYPE "public"."enum_projects_blocks_d_timeline_panel_link_type";
  DROP TYPE "public"."enum_projects_blocks_d_story_link_type";
  DROP TYPE "public"."enum_projects_blocks_d_range_card_style";
  DROP TYPE "public"."enum_projects_blocks_d_range_help_link_type";
  DROP TYPE "public"."enum_projects_blocks_d_showroom_cards_links_style";
  DROP TYPE "public"."enum_projects_blocks_d_showroom_cards_link_type";
  DROP TYPE "public"."enum_projects_blocks_d_showroom_cards_button_type";
  DROP TYPE "public"."enum_projects_blocks_d_showroom_style";
  DROP TYPE "public"."enum_projects_blocks_d_showroom_link_type";
  DROP TYPE "public"."enum_projects_blocks_d_faq_style";
  DROP TYPE "public"."enum_projects_template";
  DROP TYPE "public"."enum__projects_v_blocks_d_hero_style";
  DROP TYPE "public"."enum__projects_v_blocks_d_hero_background";
  DROP TYPE "public"."enum__projects_v_blocks_d_cards_style";
  DROP TYPE "public"."enum__projects_v_blocks_d_brands_link_type";
  DROP TYPE "public"."enum__projects_v_blocks_d_brands_help_link_type";
  DROP TYPE "public"."enum__projects_v_blocks_d_projects_links_link_type";
  DROP TYPE "public"."enum__projects_v_blocks_d_projects_links_link_appearance";
  DROP TYPE "public"."enum__projects_v_blocks_d_projects_style";
  DROP TYPE "public"."enum__projects_v_blocks_d_projects_panel_link_type";
  DROP TYPE "public"."enum__projects_v_blocks_d_feature_links_link_type";
  DROP TYPE "public"."enum__projects_v_blocks_d_feature_links_link_appearance";
  DROP TYPE "public"."enum__projects_v_blocks_d_feature_style";
  DROP TYPE "public"."enum__projects_v_blocks_d_steps_style";
  DROP TYPE "public"."enum__projects_v_blocks_d_timeline_panel_link_type";
  DROP TYPE "public"."enum__projects_v_blocks_d_story_link_type";
  DROP TYPE "public"."enum__projects_v_blocks_d_range_card_style";
  DROP TYPE "public"."enum__projects_v_blocks_d_range_help_link_type";
  DROP TYPE "public"."enum__projects_v_blocks_d_showroom_cards_links_style";
  DROP TYPE "public"."enum__projects_v_blocks_d_showroom_cards_link_type";
  DROP TYPE "public"."enum__projects_v_blocks_d_showroom_cards_button_type";
  DROP TYPE "public"."enum__projects_v_blocks_d_showroom_style";
  DROP TYPE "public"."enum__projects_v_blocks_d_showroom_link_type";
  DROP TYPE "public"."enum__projects_v_blocks_d_faq_style";
  DROP TYPE "public"."enum__projects_v_version_template";
  DROP TYPE "public"."enum_locations_blocks_d_hero_style";
  DROP TYPE "public"."enum_locations_blocks_d_hero_background";
  DROP TYPE "public"."enum_locations_blocks_d_cards_style";
  DROP TYPE "public"."enum_locations_blocks_d_brands_link_type";
  DROP TYPE "public"."enum_locations_blocks_d_brands_help_link_type";
  DROP TYPE "public"."enum_locations_blocks_d_projects_links_link_type";
  DROP TYPE "public"."enum_locations_blocks_d_projects_links_link_appearance";
  DROP TYPE "public"."enum_locations_blocks_d_projects_style";
  DROP TYPE "public"."enum_locations_blocks_d_projects_panel_link_type";
  DROP TYPE "public"."enum_locations_blocks_d_feature_links_link_type";
  DROP TYPE "public"."enum_locations_blocks_d_feature_links_link_appearance";
  DROP TYPE "public"."enum_locations_blocks_d_feature_style";
  DROP TYPE "public"."enum_locations_blocks_d_steps_style";
  DROP TYPE "public"."enum_locations_blocks_d_timeline_panel_link_type";
  DROP TYPE "public"."enum_locations_blocks_d_story_link_type";
  DROP TYPE "public"."enum_locations_blocks_d_range_card_style";
  DROP TYPE "public"."enum_locations_blocks_d_range_help_link_type";
  DROP TYPE "public"."enum_locations_blocks_d_showroom_cards_links_style";
  DROP TYPE "public"."enum_locations_blocks_d_showroom_cards_link_type";
  DROP TYPE "public"."enum_locations_blocks_d_showroom_cards_button_type";
  DROP TYPE "public"."enum_locations_blocks_d_showroom_style";
  DROP TYPE "public"."enum_locations_blocks_d_showroom_link_type";
  DROP TYPE "public"."enum_locations_blocks_d_faq_style";
  DROP TYPE "public"."enum_locations_template";
  DROP TYPE "public"."enum__locations_v_blocks_d_hero_style";
  DROP TYPE "public"."enum__locations_v_blocks_d_hero_background";
  DROP TYPE "public"."enum__locations_v_blocks_d_cards_style";
  DROP TYPE "public"."enum__locations_v_blocks_d_brands_link_type";
  DROP TYPE "public"."enum__locations_v_blocks_d_brands_help_link_type";
  DROP TYPE "public"."enum__locations_v_blocks_d_projects_links_link_type";
  DROP TYPE "public"."enum__locations_v_blocks_d_projects_links_link_appearance";
  DROP TYPE "public"."enum__locations_v_blocks_d_projects_style";
  DROP TYPE "public"."enum__locations_v_blocks_d_projects_panel_link_type";
  DROP TYPE "public"."enum__locations_v_blocks_d_feature_links_link_type";
  DROP TYPE "public"."enum__locations_v_blocks_d_feature_links_link_appearance";
  DROP TYPE "public"."enum__locations_v_blocks_d_feature_style";
  DROP TYPE "public"."enum__locations_v_blocks_d_steps_style";
  DROP TYPE "public"."enum__locations_v_blocks_d_timeline_panel_link_type";
  DROP TYPE "public"."enum__locations_v_blocks_d_story_link_type";
  DROP TYPE "public"."enum__locations_v_blocks_d_range_card_style";
  DROP TYPE "public"."enum__locations_v_blocks_d_range_help_link_type";
  DROP TYPE "public"."enum__locations_v_blocks_d_showroom_cards_links_style";
  DROP TYPE "public"."enum__locations_v_blocks_d_showroom_cards_link_type";
  DROP TYPE "public"."enum__locations_v_blocks_d_showroom_cards_button_type";
  DROP TYPE "public"."enum__locations_v_blocks_d_showroom_style";
  DROP TYPE "public"."enum__locations_v_blocks_d_showroom_link_type";
  DROP TYPE "public"."enum__locations_v_blocks_d_faq_style";
  DROP TYPE "public"."enum__locations_v_version_template";
  DROP TYPE "public"."enum_settings_help_me_choose_first_step";`)
}

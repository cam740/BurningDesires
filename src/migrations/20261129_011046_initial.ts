import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_hero_slides_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_hero_slides_links_link_appearance" AS ENUM('primary', 'outline', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_hero_style" AS ENUM('static', 'slider');
  CREATE TYPE "public"."enum_pages_blocks_page_header_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_page_header_links_link_appearance" AS ENUM('primary', 'outline', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_page_header_cards_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_text_block_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_columns_items_style" AS ENUM('fullImage', 'content');
  CREATE TYPE "public"."enum_pages_blocks_columns_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_columns_style" AS ENUM('image', 'icon', 'iconAside');
  CREATE TYPE "public"."enum_pages_blocks_columns_columns" AS ENUM('2', '3', '4', '5');
  CREATE TYPE "public"."enum_pages_blocks_columns_text_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum_pages_blocks_display_image_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_call_to_action_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_carousel_slides_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_carousel_style" AS ENUM('columned', 'large');
  CREATE TYPE "public"."enum_pages_blocks_carousel_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_two_column_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_two_column_background" AS ENUM('green', 'brown', 'none');
  CREATE TYPE "public"."enum_pages_blocks_two_column_repeater_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_gallery_style" AS ENUM('basic', 'slider');
  CREATE TYPE "public"."enum_pages_blocks_gallery_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_info_block_items_style" AS ENUM('cta', 'text');
  CREATE TYPE "public"."enum_pages_blocks_info_block_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_reviews_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_faqs_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_location_showroom_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_video_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_link_list_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_slides_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_slides_links_link_appearance" AS ENUM('primary', 'outline', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_style" AS ENUM('static', 'slider');
  CREATE TYPE "public"."enum__pages_v_blocks_page_header_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_page_header_links_link_appearance" AS ENUM('primary', 'outline', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_page_header_cards_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_text_block_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_columns_items_style" AS ENUM('fullImage', 'content');
  CREATE TYPE "public"."enum__pages_v_blocks_columns_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_columns_style" AS ENUM('image', 'icon', 'iconAside');
  CREATE TYPE "public"."enum__pages_v_blocks_columns_columns" AS ENUM('2', '3', '4', '5');
  CREATE TYPE "public"."enum__pages_v_blocks_columns_text_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum__pages_v_blocks_display_image_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_call_to_action_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_carousel_slides_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_carousel_style" AS ENUM('columned', 'large');
  CREATE TYPE "public"."enum__pages_v_blocks_carousel_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_two_column_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_two_column_background" AS ENUM('green', 'brown', 'none');
  CREATE TYPE "public"."enum__pages_v_blocks_two_column_repeater_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_gallery_style" AS ENUM('basic', 'slider');
  CREATE TYPE "public"."enum__pages_v_blocks_gallery_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_info_block_items_style" AS ENUM('cta', 'text');
  CREATE TYPE "public"."enum__pages_v_blocks_info_block_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_reviews_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_faqs_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_location_showroom_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_video_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_link_list_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_projects_blocks_hero_slides_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_projects_blocks_hero_slides_links_link_appearance" AS ENUM('primary', 'outline', 'dark');
  CREATE TYPE "public"."enum_projects_blocks_hero_style" AS ENUM('static', 'slider');
  CREATE TYPE "public"."enum_projects_blocks_page_header_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_projects_blocks_page_header_links_link_appearance" AS ENUM('primary', 'outline', 'dark');
  CREATE TYPE "public"."enum_projects_blocks_page_header_cards_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_projects_blocks_text_block_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_projects_blocks_columns_items_style" AS ENUM('fullImage', 'content');
  CREATE TYPE "public"."enum_projects_blocks_columns_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_projects_blocks_columns_style" AS ENUM('image', 'icon', 'iconAside');
  CREATE TYPE "public"."enum_projects_blocks_columns_columns" AS ENUM('2', '3', '4', '5');
  CREATE TYPE "public"."enum_projects_blocks_columns_text_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum_projects_blocks_display_image_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_projects_blocks_call_to_action_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_projects_blocks_carousel_slides_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_projects_blocks_carousel_style" AS ENUM('columned', 'large');
  CREATE TYPE "public"."enum_projects_blocks_carousel_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_projects_blocks_two_column_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_projects_blocks_two_column_background" AS ENUM('green', 'brown', 'none');
  CREATE TYPE "public"."enum_projects_blocks_two_column_repeater_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_projects_blocks_gallery_style" AS ENUM('basic', 'slider');
  CREATE TYPE "public"."enum_projects_blocks_gallery_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_projects_blocks_info_block_items_style" AS ENUM('cta', 'text');
  CREATE TYPE "public"."enum_projects_blocks_info_block_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_projects_blocks_reviews_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_projects_blocks_faqs_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_projects_blocks_location_showroom_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_projects_blocks_video_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_projects_blocks_link_list_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_projects_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__projects_v_blocks_hero_slides_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__projects_v_blocks_hero_slides_links_link_appearance" AS ENUM('primary', 'outline', 'dark');
  CREATE TYPE "public"."enum__projects_v_blocks_hero_style" AS ENUM('static', 'slider');
  CREATE TYPE "public"."enum__projects_v_blocks_page_header_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__projects_v_blocks_page_header_links_link_appearance" AS ENUM('primary', 'outline', 'dark');
  CREATE TYPE "public"."enum__projects_v_blocks_page_header_cards_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__projects_v_blocks_text_block_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__projects_v_blocks_columns_items_style" AS ENUM('fullImage', 'content');
  CREATE TYPE "public"."enum__projects_v_blocks_columns_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__projects_v_blocks_columns_style" AS ENUM('image', 'icon', 'iconAside');
  CREATE TYPE "public"."enum__projects_v_blocks_columns_columns" AS ENUM('2', '3', '4', '5');
  CREATE TYPE "public"."enum__projects_v_blocks_columns_text_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum__projects_v_blocks_display_image_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__projects_v_blocks_call_to_action_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__projects_v_blocks_carousel_slides_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__projects_v_blocks_carousel_style" AS ENUM('columned', 'large');
  CREATE TYPE "public"."enum__projects_v_blocks_carousel_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__projects_v_blocks_two_column_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__projects_v_blocks_two_column_background" AS ENUM('green', 'brown', 'none');
  CREATE TYPE "public"."enum__projects_v_blocks_two_column_repeater_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__projects_v_blocks_gallery_style" AS ENUM('basic', 'slider');
  CREATE TYPE "public"."enum__projects_v_blocks_gallery_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__projects_v_blocks_info_block_items_style" AS ENUM('cta', 'text');
  CREATE TYPE "public"."enum__projects_v_blocks_info_block_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__projects_v_blocks_reviews_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__projects_v_blocks_faqs_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__projects_v_blocks_location_showroom_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__projects_v_blocks_video_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__projects_v_blocks_link_list_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__projects_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_locations_blocks_hero_slides_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_locations_blocks_hero_slides_links_link_appearance" AS ENUM('primary', 'outline', 'dark');
  CREATE TYPE "public"."enum_locations_blocks_hero_style" AS ENUM('static', 'slider');
  CREATE TYPE "public"."enum_locations_blocks_page_header_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_locations_blocks_page_header_links_link_appearance" AS ENUM('primary', 'outline', 'dark');
  CREATE TYPE "public"."enum_locations_blocks_page_header_cards_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_locations_blocks_text_block_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_locations_blocks_columns_items_style" AS ENUM('fullImage', 'content');
  CREATE TYPE "public"."enum_locations_blocks_columns_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_locations_blocks_columns_style" AS ENUM('image', 'icon', 'iconAside');
  CREATE TYPE "public"."enum_locations_blocks_columns_columns" AS ENUM('2', '3', '4', '5');
  CREATE TYPE "public"."enum_locations_blocks_columns_text_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum_locations_blocks_display_image_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_locations_blocks_call_to_action_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_locations_blocks_carousel_slides_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_locations_blocks_carousel_style" AS ENUM('columned', 'large');
  CREATE TYPE "public"."enum_locations_blocks_carousel_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_locations_blocks_two_column_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_locations_blocks_two_column_background" AS ENUM('green', 'brown', 'none');
  CREATE TYPE "public"."enum_locations_blocks_two_column_repeater_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_locations_blocks_gallery_style" AS ENUM('basic', 'slider');
  CREATE TYPE "public"."enum_locations_blocks_gallery_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_locations_blocks_info_block_items_style" AS ENUM('cta', 'text');
  CREATE TYPE "public"."enum_locations_blocks_info_block_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_locations_blocks_reviews_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_locations_blocks_faqs_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_locations_blocks_location_showroom_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_locations_blocks_video_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_locations_blocks_link_list_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_locations_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__locations_v_blocks_hero_slides_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__locations_v_blocks_hero_slides_links_link_appearance" AS ENUM('primary', 'outline', 'dark');
  CREATE TYPE "public"."enum__locations_v_blocks_hero_style" AS ENUM('static', 'slider');
  CREATE TYPE "public"."enum__locations_v_blocks_page_header_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__locations_v_blocks_page_header_links_link_appearance" AS ENUM('primary', 'outline', 'dark');
  CREATE TYPE "public"."enum__locations_v_blocks_page_header_cards_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__locations_v_blocks_text_block_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__locations_v_blocks_columns_items_style" AS ENUM('fullImage', 'content');
  CREATE TYPE "public"."enum__locations_v_blocks_columns_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__locations_v_blocks_columns_style" AS ENUM('image', 'icon', 'iconAside');
  CREATE TYPE "public"."enum__locations_v_blocks_columns_columns" AS ENUM('2', '3', '4', '5');
  CREATE TYPE "public"."enum__locations_v_blocks_columns_text_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum__locations_v_blocks_display_image_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__locations_v_blocks_call_to_action_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__locations_v_blocks_carousel_slides_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__locations_v_blocks_carousel_style" AS ENUM('columned', 'large');
  CREATE TYPE "public"."enum__locations_v_blocks_carousel_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__locations_v_blocks_two_column_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__locations_v_blocks_two_column_background" AS ENUM('green', 'brown', 'none');
  CREATE TYPE "public"."enum__locations_v_blocks_two_column_repeater_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__locations_v_blocks_gallery_style" AS ENUM('basic', 'slider');
  CREATE TYPE "public"."enum__locations_v_blocks_gallery_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__locations_v_blocks_info_block_items_style" AS ENUM('cta', 'text');
  CREATE TYPE "public"."enum__locations_v_blocks_info_block_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__locations_v_blocks_reviews_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__locations_v_blocks_faqs_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__locations_v_blocks_location_showroom_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__locations_v_blocks_video_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__locations_v_blocks_link_list_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__locations_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_products_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__products_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_posts_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__posts_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_redirects_to_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_forms_confirmation_type" AS ENUM('message', 'redirect');
  CREATE TYPE "public"."enum_header_nav_items_style" AS ENUM('list', 'cards');
  CREATE TYPE "public"."enum_settings_socials_platform" AS ENUM('facebook', 'instagram', 'linkedin', 'x', 'youtube', 'tiktok', 'pinterest');
  CREATE TABLE "pages_blocks_hero_slides_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_hero_slides_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_hero_slides_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "pages_blocks_hero_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar
  );
  
  CREATE TABLE "pages_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_pages_blocks_hero_style" DEFAULT 'static',
  	"heading" varchar,
  	"subheading" jsonb,
  	"show_breadcrumbs" boolean DEFAULT true,
  	"show_trust_bar" boolean DEFAULT false,
  	"remove_bottom_margin" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_page_header_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_page_header_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_page_header_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "pages_blocks_page_header_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"image_id" integer,
  	"link_type" "enum_pages_blocks_page_header_cards_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "pages_blocks_page_header" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"show_breadcrumbs" boolean DEFAULT true,
  	"image_id" integer,
  	"card_eyebrow" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_text_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"content" jsonb,
  	"split_text" boolean DEFAULT false,
  	"content2" jsonb,
  	"outline_text" varchar,
  	"link_type" "enum_pages_blocks_text_block_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"remove_bottom_margin" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_columns_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_pages_blocks_columns_items_style" DEFAULT 'fullImage',
  	"image_id" integer,
  	"heading" varchar,
  	"subheading" varchar,
  	"content" jsonb,
  	"link_type" "enum_pages_blocks_columns_items_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"badge" varchar
  );
  
  CREATE TABLE "pages_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"style" "enum_pages_blocks_columns_style" DEFAULT 'image',
  	"columns" "enum_pages_blocks_columns_columns" DEFAULT '3',
  	"text_align" "enum_pages_blocks_columns_text_align" DEFAULT 'left',
  	"carousel" boolean DEFAULT false,
  	"mobile_carousel" boolean DEFAULT false,
  	"remove_bottom_margin" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_display_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"heading" varchar,
  	"link_type" "enum_pages_blocks_display_image_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_call_to_action" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum_pages_blocks_call_to_action_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_carousel_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum_pages_blocks_carousel_slides_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "pages_blocks_carousel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"style" "enum_pages_blocks_carousel_style" DEFAULT 'columned',
  	"link_type" "enum_pages_blocks_carousel_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_two_column" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum_pages_blocks_two_column_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"image_id" integer,
  	"background" "enum_pages_blocks_two_column_background" DEFAULT 'green',
  	"reverse" boolean DEFAULT false,
  	"full_width" boolean DEFAULT false,
  	"small_heading" boolean DEFAULT false,
  	"remove_bottom_margin" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_two_column_repeater_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum_pages_blocks_two_column_repeater_items_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "pages_blocks_two_column_repeater" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_pages_blocks_gallery_style" DEFAULT 'basic',
  	"intro" jsonb,
  	"link_type" "enum_pages_blocks_gallery_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"remove_bottom_margin" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_info_block_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_pages_blocks_info_block_items_style" DEFAULT 'text',
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum_pages_blocks_info_block_items_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "pages_blocks_info_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum_pages_blocks_reviews_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_faqs_questions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb
  );
  
  CREATE TABLE "pages_blocks_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum_pages_blocks_faqs_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_form_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"form_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_location_showroom" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"map_embed_url" varchar,
  	"contact_label" varchar DEFAULT 'Contact us',
  	"phone" varchar,
  	"email" varchar,
  	"link_type" "enum_pages_blocks_location_showroom_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_map" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"embed_url" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"video_url" varchar,
  	"video_file_id" integer,
  	"content" jsonb,
  	"link_type" "enum_pages_blocks_video_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_link_list_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_link_list_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "pages_blocks_link_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_contact_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"form_heading" varchar DEFAULT 'Get in touch',
  	"form_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_contact_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"visit_label" varchar DEFAULT 'Visit us',
  	"contact_label" varchar DEFAULT 'Contact us',
  	"follow_label" varchar DEFAULT 'Follow us',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_appointment" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"back_label" varchar DEFAULT 'Back',
  	"heading" varchar,
  	"form_id" integer,
  	"show_trust_bar" boolean DEFAULT true,
  	"note" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_breadcrumbs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"doc_id" integer,
  	"url" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"path" varchar,
  	"breadcrumb_parent_id" integer,
  	"show_latest_posts" boolean DEFAULT true,
  	"show_instagram" boolean DEFAULT true,
  	"hide_header_footer" boolean DEFAULT false,
  	"parent_id" integer,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_no_index" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "pages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"projects_id" integer,
  	"locations_id" integer,
  	"products_id" integer,
  	"reviews_id" integer
  );
  
  CREATE TABLE "_pages_v_blocks_hero_slides_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_hero_slides_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_hero_slides_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_hero_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__pages_v_blocks_hero_style" DEFAULT 'static',
  	"heading" varchar,
  	"subheading" jsonb,
  	"show_breadcrumbs" boolean DEFAULT true,
  	"show_trust_bar" boolean DEFAULT false,
  	"remove_bottom_margin" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_page_header_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_page_header_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_page_header_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_page_header_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"image_id" integer,
  	"link_type" "enum__pages_v_blocks_page_header_cards_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_page_header" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"show_breadcrumbs" boolean DEFAULT true,
  	"image_id" integer,
  	"card_eyebrow" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_text_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"content" jsonb,
  	"split_text" boolean DEFAULT false,
  	"content2" jsonb,
  	"outline_text" varchar,
  	"link_type" "enum__pages_v_blocks_text_block_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"remove_bottom_margin" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_columns_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__pages_v_blocks_columns_items_style" DEFAULT 'fullImage',
  	"image_id" integer,
  	"heading" varchar,
  	"subheading" varchar,
  	"content" jsonb,
  	"link_type" "enum__pages_v_blocks_columns_items_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"badge" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"style" "enum__pages_v_blocks_columns_style" DEFAULT 'image',
  	"columns" "enum__pages_v_blocks_columns_columns" DEFAULT '3',
  	"text_align" "enum__pages_v_blocks_columns_text_align" DEFAULT 'left',
  	"carousel" boolean DEFAULT false,
  	"mobile_carousel" boolean DEFAULT false,
  	"remove_bottom_margin" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_display_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"heading" varchar,
  	"link_type" "enum__pages_v_blocks_display_image_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_call_to_action" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum__pages_v_blocks_call_to_action_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"image_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_carousel_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum__pages_v_blocks_carousel_slides_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_carousel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"style" "enum__pages_v_blocks_carousel_style" DEFAULT 'columned',
  	"link_type" "enum__pages_v_blocks_carousel_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_two_column" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum__pages_v_blocks_two_column_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"image_id" integer,
  	"background" "enum__pages_v_blocks_two_column_background" DEFAULT 'green',
  	"reverse" boolean DEFAULT false,
  	"full_width" boolean DEFAULT false,
  	"small_heading" boolean DEFAULT false,
  	"remove_bottom_margin" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_two_column_repeater_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum__pages_v_blocks_two_column_repeater_items_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_two_column_repeater" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__pages_v_blocks_gallery_style" DEFAULT 'basic',
  	"intro" jsonb,
  	"link_type" "enum__pages_v_blocks_gallery_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"remove_bottom_margin" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_info_block_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__pages_v_blocks_info_block_items_style" DEFAULT 'text',
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum__pages_v_blocks_info_block_items_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_info_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum__pages_v_blocks_reviews_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faqs_questions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum__pages_v_blocks_faqs_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_form_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"form_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_location_showroom" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"map_embed_url" varchar,
  	"contact_label" varchar DEFAULT 'Contact us',
  	"phone" varchar,
  	"email" varchar,
  	"link_type" "enum__pages_v_blocks_location_showroom_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_map" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"embed_url" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"video_url" varchar,
  	"video_file_id" integer,
  	"content" jsonb,
  	"link_type" "enum__pages_v_blocks_video_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_link_list_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_link_list_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_link_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_contact_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"form_heading" varchar DEFAULT 'Get in touch',
  	"form_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_contact_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"visit_label" varchar DEFAULT 'Visit us',
  	"contact_label" varchar DEFAULT 'Contact us',
  	"follow_label" varchar DEFAULT 'Follow us',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_appointment" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"back_label" varchar DEFAULT 'Back',
  	"heading" varchar,
  	"form_id" integer,
  	"show_trust_bar" boolean DEFAULT true,
  	"note" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_version_breadcrumbs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"doc_id" integer,
  	"url" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_path" varchar,
  	"version_breadcrumb_parent_id" integer,
  	"version_show_latest_posts" boolean DEFAULT true,
  	"version_show_instagram" boolean DEFAULT true,
  	"version_hide_header_footer" boolean DEFAULT false,
  	"version_parent_id" integer,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_no_index" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_pages_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"projects_id" integer,
  	"locations_id" integer,
  	"products_id" integer,
  	"reviews_id" integer
  );
  
  CREATE TABLE "projects_blocks_hero_slides_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_projects_blocks_hero_slides_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_projects_blocks_hero_slides_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "projects_blocks_hero_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar
  );
  
  CREATE TABLE "projects_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_projects_blocks_hero_style" DEFAULT 'static',
  	"heading" varchar,
  	"subheading" jsonb,
  	"show_breadcrumbs" boolean DEFAULT true,
  	"show_trust_bar" boolean DEFAULT false,
  	"remove_bottom_margin" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_page_header_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_projects_blocks_page_header_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_projects_blocks_page_header_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "projects_blocks_page_header_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"image_id" integer,
  	"link_type" "enum_projects_blocks_page_header_cards_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "projects_blocks_page_header" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"show_breadcrumbs" boolean DEFAULT true,
  	"image_id" integer,
  	"card_eyebrow" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_text_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"content" jsonb,
  	"split_text" boolean DEFAULT false,
  	"content2" jsonb,
  	"outline_text" varchar,
  	"link_type" "enum_projects_blocks_text_block_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"remove_bottom_margin" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_columns_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_projects_blocks_columns_items_style" DEFAULT 'fullImage',
  	"image_id" integer,
  	"heading" varchar,
  	"subheading" varchar,
  	"content" jsonb,
  	"link_type" "enum_projects_blocks_columns_items_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"badge" varchar
  );
  
  CREATE TABLE "projects_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"style" "enum_projects_blocks_columns_style" DEFAULT 'image',
  	"columns" "enum_projects_blocks_columns_columns" DEFAULT '3',
  	"text_align" "enum_projects_blocks_columns_text_align" DEFAULT 'left',
  	"carousel" boolean DEFAULT false,
  	"mobile_carousel" boolean DEFAULT false,
  	"remove_bottom_margin" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_display_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"heading" varchar,
  	"link_type" "enum_projects_blocks_display_image_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_call_to_action" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum_projects_blocks_call_to_action_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_carousel_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum_projects_blocks_carousel_slides_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "projects_blocks_carousel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"style" "enum_projects_blocks_carousel_style" DEFAULT 'columned',
  	"link_type" "enum_projects_blocks_carousel_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_two_column" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum_projects_blocks_two_column_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"image_id" integer,
  	"background" "enum_projects_blocks_two_column_background" DEFAULT 'green',
  	"reverse" boolean DEFAULT false,
  	"full_width" boolean DEFAULT false,
  	"small_heading" boolean DEFAULT false,
  	"remove_bottom_margin" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_two_column_repeater_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum_projects_blocks_two_column_repeater_items_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "projects_blocks_two_column_repeater" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "projects_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_projects_blocks_gallery_style" DEFAULT 'basic',
  	"intro" jsonb,
  	"link_type" "enum_projects_blocks_gallery_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"remove_bottom_margin" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_info_block_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_projects_blocks_info_block_items_style" DEFAULT 'text',
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum_projects_blocks_info_block_items_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "projects_blocks_info_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum_projects_blocks_reviews_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_faqs_questions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb
  );
  
  CREATE TABLE "projects_blocks_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum_projects_blocks_faqs_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_form_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"form_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_location_showroom" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"map_embed_url" varchar,
  	"contact_label" varchar DEFAULT 'Contact us',
  	"phone" varchar,
  	"email" varchar,
  	"link_type" "enum_projects_blocks_location_showroom_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_map" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"embed_url" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"video_url" varchar,
  	"video_file_id" integer,
  	"content" jsonb,
  	"link_type" "enum_projects_blocks_video_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_link_list_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_projects_blocks_link_list_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "projects_blocks_link_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_contact_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"form_heading" varchar DEFAULT 'Get in touch',
  	"form_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_contact_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"visit_label" varchar DEFAULT 'Visit us',
  	"contact_label" varchar DEFAULT 'Contact us',
  	"follow_label" varchar DEFAULT 'Follow us',
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_appointment" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"back_label" varchar DEFAULT 'Back',
  	"heading" varchar,
  	"form_id" integer,
  	"show_trust_bar" boolean DEFAULT true,
  	"note" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"sort_order" numeric DEFAULT 0,
  	"show_latest_posts" boolean DEFAULT false,
  	"show_instagram" boolean DEFAULT false,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_no_index" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_projects_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "projects_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"projects_id" integer,
  	"locations_id" integer,
  	"products_id" integer,
  	"reviews_id" integer
  );
  
  CREATE TABLE "_projects_v_blocks_hero_slides_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__projects_v_blocks_hero_slides_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__projects_v_blocks_hero_slides_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_hero_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__projects_v_blocks_hero_style" DEFAULT 'static',
  	"heading" varchar,
  	"subheading" jsonb,
  	"show_breadcrumbs" boolean DEFAULT true,
  	"show_trust_bar" boolean DEFAULT false,
  	"remove_bottom_margin" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_page_header_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__projects_v_blocks_page_header_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__projects_v_blocks_page_header_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_page_header_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"image_id" integer,
  	"link_type" "enum__projects_v_blocks_page_header_cards_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_page_header" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"show_breadcrumbs" boolean DEFAULT true,
  	"image_id" integer,
  	"card_eyebrow" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_text_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"content" jsonb,
  	"split_text" boolean DEFAULT false,
  	"content2" jsonb,
  	"outline_text" varchar,
  	"link_type" "enum__projects_v_blocks_text_block_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"remove_bottom_margin" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_columns_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__projects_v_blocks_columns_items_style" DEFAULT 'fullImage',
  	"image_id" integer,
  	"heading" varchar,
  	"subheading" varchar,
  	"content" jsonb,
  	"link_type" "enum__projects_v_blocks_columns_items_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"badge" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"style" "enum__projects_v_blocks_columns_style" DEFAULT 'image',
  	"columns" "enum__projects_v_blocks_columns_columns" DEFAULT '3',
  	"text_align" "enum__projects_v_blocks_columns_text_align" DEFAULT 'left',
  	"carousel" boolean DEFAULT false,
  	"mobile_carousel" boolean DEFAULT false,
  	"remove_bottom_margin" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_display_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"heading" varchar,
  	"link_type" "enum__projects_v_blocks_display_image_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_call_to_action" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum__projects_v_blocks_call_to_action_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"image_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_carousel_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum__projects_v_blocks_carousel_slides_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_carousel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"style" "enum__projects_v_blocks_carousel_style" DEFAULT 'columned',
  	"link_type" "enum__projects_v_blocks_carousel_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_two_column" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum__projects_v_blocks_two_column_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"image_id" integer,
  	"background" "enum__projects_v_blocks_two_column_background" DEFAULT 'green',
  	"reverse" boolean DEFAULT false,
  	"full_width" boolean DEFAULT false,
  	"small_heading" boolean DEFAULT false,
  	"remove_bottom_margin" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_two_column_repeater_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum__projects_v_blocks_two_column_repeater_items_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_two_column_repeater" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__projects_v_blocks_gallery_style" DEFAULT 'basic',
  	"intro" jsonb,
  	"link_type" "enum__projects_v_blocks_gallery_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"remove_bottom_margin" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_info_block_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__projects_v_blocks_info_block_items_style" DEFAULT 'text',
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum__projects_v_blocks_info_block_items_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_info_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum__projects_v_blocks_reviews_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_faqs_questions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum__projects_v_blocks_faqs_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_form_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"form_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_location_showroom" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"map_embed_url" varchar,
  	"contact_label" varchar DEFAULT 'Contact us',
  	"phone" varchar,
  	"email" varchar,
  	"link_type" "enum__projects_v_blocks_location_showroom_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_map" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"embed_url" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"video_url" varchar,
  	"video_file_id" integer,
  	"content" jsonb,
  	"link_type" "enum__projects_v_blocks_video_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_link_list_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__projects_v_blocks_link_list_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_link_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_contact_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"form_heading" varchar DEFAULT 'Get in touch',
  	"form_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_contact_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"visit_label" varchar DEFAULT 'Visit us',
  	"contact_label" varchar DEFAULT 'Contact us',
  	"follow_label" varchar DEFAULT 'Follow us',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_appointment" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"back_label" varchar DEFAULT 'Back',
  	"heading" varchar,
  	"form_id" integer,
  	"show_trust_bar" boolean DEFAULT true,
  	"note" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_sort_order" numeric DEFAULT 0,
  	"version_show_latest_posts" boolean DEFAULT false,
  	"version_show_instagram" boolean DEFAULT false,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_no_index" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__projects_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_projects_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"projects_id" integer,
  	"locations_id" integer,
  	"products_id" integer,
  	"reviews_id" integer
  );
  
  CREATE TABLE "locations_blocks_hero_slides_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_locations_blocks_hero_slides_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_locations_blocks_hero_slides_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "locations_blocks_hero_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar
  );
  
  CREATE TABLE "locations_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_locations_blocks_hero_style" DEFAULT 'static',
  	"heading" varchar,
  	"subheading" jsonb,
  	"show_breadcrumbs" boolean DEFAULT true,
  	"show_trust_bar" boolean DEFAULT false,
  	"remove_bottom_margin" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_page_header_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_locations_blocks_page_header_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_locations_blocks_page_header_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "locations_blocks_page_header_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"image_id" integer,
  	"link_type" "enum_locations_blocks_page_header_cards_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "locations_blocks_page_header" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"show_breadcrumbs" boolean DEFAULT true,
  	"image_id" integer,
  	"card_eyebrow" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_text_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"content" jsonb,
  	"split_text" boolean DEFAULT false,
  	"content2" jsonb,
  	"outline_text" varchar,
  	"link_type" "enum_locations_blocks_text_block_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"remove_bottom_margin" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_columns_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_locations_blocks_columns_items_style" DEFAULT 'fullImage',
  	"image_id" integer,
  	"heading" varchar,
  	"subheading" varchar,
  	"content" jsonb,
  	"link_type" "enum_locations_blocks_columns_items_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"badge" varchar
  );
  
  CREATE TABLE "locations_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"style" "enum_locations_blocks_columns_style" DEFAULT 'image',
  	"columns" "enum_locations_blocks_columns_columns" DEFAULT '3',
  	"text_align" "enum_locations_blocks_columns_text_align" DEFAULT 'left',
  	"carousel" boolean DEFAULT false,
  	"mobile_carousel" boolean DEFAULT false,
  	"remove_bottom_margin" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_display_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"heading" varchar,
  	"link_type" "enum_locations_blocks_display_image_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_call_to_action" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum_locations_blocks_call_to_action_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_carousel_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum_locations_blocks_carousel_slides_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "locations_blocks_carousel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"style" "enum_locations_blocks_carousel_style" DEFAULT 'columned',
  	"link_type" "enum_locations_blocks_carousel_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_two_column" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum_locations_blocks_two_column_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"image_id" integer,
  	"background" "enum_locations_blocks_two_column_background" DEFAULT 'green',
  	"reverse" boolean DEFAULT false,
  	"full_width" boolean DEFAULT false,
  	"small_heading" boolean DEFAULT false,
  	"remove_bottom_margin" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_two_column_repeater_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum_locations_blocks_two_column_repeater_items_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "locations_blocks_two_column_repeater" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "locations_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_locations_blocks_gallery_style" DEFAULT 'basic',
  	"intro" jsonb,
  	"link_type" "enum_locations_blocks_gallery_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"remove_bottom_margin" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_info_block_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_locations_blocks_info_block_items_style" DEFAULT 'text',
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum_locations_blocks_info_block_items_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "locations_blocks_info_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum_locations_blocks_reviews_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_faqs_questions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb
  );
  
  CREATE TABLE "locations_blocks_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum_locations_blocks_faqs_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_form_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"form_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_location_showroom" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"map_embed_url" varchar,
  	"contact_label" varchar DEFAULT 'Contact us',
  	"phone" varchar,
  	"email" varchar,
  	"link_type" "enum_locations_blocks_location_showroom_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_map" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"embed_url" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"video_url" varchar,
  	"video_file_id" integer,
  	"content" jsonb,
  	"link_type" "enum_locations_blocks_video_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_link_list_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_locations_blocks_link_list_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "locations_blocks_link_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_contact_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"form_heading" varchar DEFAULT 'Get in touch',
  	"form_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_contact_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"visit_label" varchar DEFAULT 'Visit us',
  	"contact_label" varchar DEFAULT 'Contact us',
  	"follow_label" varchar DEFAULT 'Follow us',
  	"block_name" varchar
  );
  
  CREATE TABLE "locations_blocks_appointment" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"back_label" varchar DEFAULT 'Back',
  	"heading" varchar,
  	"form_id" integer,
  	"show_trust_bar" boolean DEFAULT true,
  	"note" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "locations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"sort_order" numeric DEFAULT 0,
  	"show_latest_posts" boolean DEFAULT false,
  	"show_instagram" boolean DEFAULT false,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_no_index" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_locations_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "locations_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"projects_id" integer,
  	"locations_id" integer,
  	"products_id" integer,
  	"reviews_id" integer
  );
  
  CREATE TABLE "_locations_v_blocks_hero_slides_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__locations_v_blocks_hero_slides_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__locations_v_blocks_hero_slides_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_hero_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__locations_v_blocks_hero_style" DEFAULT 'static',
  	"heading" varchar,
  	"subheading" jsonb,
  	"show_breadcrumbs" boolean DEFAULT true,
  	"show_trust_bar" boolean DEFAULT false,
  	"remove_bottom_margin" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_page_header_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__locations_v_blocks_page_header_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__locations_v_blocks_page_header_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_page_header_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"image_id" integer,
  	"link_type" "enum__locations_v_blocks_page_header_cards_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_page_header" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"show_breadcrumbs" boolean DEFAULT true,
  	"image_id" integer,
  	"card_eyebrow" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_text_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"content" jsonb,
  	"split_text" boolean DEFAULT false,
  	"content2" jsonb,
  	"outline_text" varchar,
  	"link_type" "enum__locations_v_blocks_text_block_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"remove_bottom_margin" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_columns_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__locations_v_blocks_columns_items_style" DEFAULT 'fullImage',
  	"image_id" integer,
  	"heading" varchar,
  	"subheading" varchar,
  	"content" jsonb,
  	"link_type" "enum__locations_v_blocks_columns_items_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"badge" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"style" "enum__locations_v_blocks_columns_style" DEFAULT 'image',
  	"columns" "enum__locations_v_blocks_columns_columns" DEFAULT '3',
  	"text_align" "enum__locations_v_blocks_columns_text_align" DEFAULT 'left',
  	"carousel" boolean DEFAULT false,
  	"mobile_carousel" boolean DEFAULT false,
  	"remove_bottom_margin" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_display_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"heading" varchar,
  	"link_type" "enum__locations_v_blocks_display_image_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_call_to_action" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum__locations_v_blocks_call_to_action_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"image_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_carousel_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum__locations_v_blocks_carousel_slides_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_carousel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"style" "enum__locations_v_blocks_carousel_style" DEFAULT 'columned',
  	"link_type" "enum__locations_v_blocks_carousel_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_two_column" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum__locations_v_blocks_two_column_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"image_id" integer,
  	"background" "enum__locations_v_blocks_two_column_background" DEFAULT 'green',
  	"reverse" boolean DEFAULT false,
  	"full_width" boolean DEFAULT false,
  	"small_heading" boolean DEFAULT false,
  	"remove_bottom_margin" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_two_column_repeater_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum__locations_v_blocks_two_column_repeater_items_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_two_column_repeater" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__locations_v_blocks_gallery_style" DEFAULT 'basic',
  	"intro" jsonb,
  	"link_type" "enum__locations_v_blocks_gallery_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"remove_bottom_margin" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_info_block_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__locations_v_blocks_info_block_items_style" DEFAULT 'text',
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum__locations_v_blocks_info_block_items_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_info_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum__locations_v_blocks_reviews_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_faqs_questions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"link_type" "enum__locations_v_blocks_faqs_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_form_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"form_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_location_showroom" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"map_embed_url" varchar,
  	"contact_label" varchar DEFAULT 'Contact us',
  	"phone" varchar,
  	"email" varchar,
  	"link_type" "enum__locations_v_blocks_location_showroom_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_map" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"embed_url" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"video_url" varchar,
  	"video_file_id" integer,
  	"content" jsonb,
  	"link_type" "enum__locations_v_blocks_video_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_link_list_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__locations_v_blocks_link_list_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_link_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_contact_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"form_heading" varchar DEFAULT 'Get in touch',
  	"form_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_contact_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"visit_label" varchar DEFAULT 'Visit us',
  	"contact_label" varchar DEFAULT 'Contact us',
  	"follow_label" varchar DEFAULT 'Follow us',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v_blocks_appointment" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"back_label" varchar DEFAULT 'Back',
  	"heading" varchar,
  	"form_id" integer,
  	"show_trust_bar" boolean DEFAULT true,
  	"note" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_locations_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_sort_order" numeric DEFAULT 0,
  	"version_show_latest_posts" boolean DEFAULT false,
  	"version_show_instagram" boolean DEFAULT false,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_no_index" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__locations_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_locations_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"projects_id" integer,
  	"locations_id" integer,
  	"products_id" integer,
  	"reviews_id" integer
  );
  
  CREATE TABLE "products_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "products_benefits" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "products" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"price" numeric,
  	"sort_order" numeric DEFAULT 0,
  	"image_id" integer,
  	"description" jsonb,
  	"supporting_heading" varchar,
  	"supporting_content" jsonb,
  	"supporting_button_label" varchar,
  	"benefits_heading" varchar,
  	"slug" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_no_index" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_products_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_products_v_version_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_products_v_version_benefits" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_products_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_price" numeric,
  	"version_sort_order" numeric DEFAULT 0,
  	"version_image_id" integer,
  	"version_description" jsonb,
  	"version_supporting_heading" varchar,
  	"version_supporting_content" jsonb,
  	"version_supporting_button_label" varchar,
  	"version_benefits_heading" varchar,
  	"version_slug" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_no_index" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__products_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "posts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"featured_image_id" integer,
  	"excerpt" varchar,
  	"content" jsonb,
  	"author" varchar,
  	"slug" varchar,
  	"published_at" timestamp(3) with time zone,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_no_index" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_posts_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "posts_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"categories_id" integer
  );
  
  CREATE TABLE "_posts_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_featured_image_id" integer,
  	"version_excerpt" varchar,
  	"version_content" jsonb,
  	"version_author" varchar,
  	"version_slug" varchar,
  	"version_published_at" timestamp(3) with time zone,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_no_index" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__posts_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_posts_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"categories_id" integer
  );
  
  CREATE TABLE "categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "reviews" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"rating" numeric DEFAULT 5,
  	"content" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar,
  	"source_url" varchar,
  	"prefix" varchar DEFAULT '',
  	"_objectkey" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumbnail_url" varchar,
  	"sizes_thumbnail_width" numeric,
  	"sizes_thumbnail_height" numeric,
  	"sizes_thumbnail_mime_type" varchar,
  	"sizes_thumbnail_filesize" numeric,
  	"sizes_thumbnail_filename" varchar,
  	"sizes_card_url" varchar,
  	"sizes_card_width" numeric,
  	"sizes_card_height" numeric,
  	"sizes_card_mime_type" varchar,
  	"sizes_card_filesize" numeric,
  	"sizes_card_filename" varchar,
  	"sizes_large_url" varchar,
  	"sizes_large_width" numeric,
  	"sizes_large_height" numeric,
  	"sizes_large_mime_type" varchar,
  	"sizes_large_filesize" numeric,
  	"sizes_large_filename" varchar
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "redirects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"from" varchar NOT NULL,
  	"to_type" "enum_redirects_to_type" DEFAULT 'reference',
  	"to_url" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "redirects_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"projects_id" integer,
  	"locations_id" integer,
  	"products_id" integer
  );
  
  CREATE TABLE "forms_blocks_checkbox" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"required" boolean,
  	"default_value" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_email" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"required" boolean,
  	"placeholder" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_message" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"message" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_number" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"default_value" numeric,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_select_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "forms_blocks_select" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"default_value" varchar,
  	"placeholder" varchar,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"default_value" varchar,
  	"required" boolean,
  	"placeholder" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_textarea" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"default_value" varchar,
  	"required" boolean,
  	"placeholder" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_emails" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"email_to" varchar,
  	"cc" varchar,
  	"bcc" varchar,
  	"reply_to" varchar,
  	"email_from" varchar,
  	"subject" varchar DEFAULT 'You''ve received a new message.' NOT NULL,
  	"message" jsonb
  );
  
  CREATE TABLE "forms" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"submit_button_label" varchar,
  	"confirmation_type" "enum_forms_confirmation_type" DEFAULT 'message',
  	"confirmation_message" jsonb,
  	"redirect_url" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "form_submissions_submission_data" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"field" varchar NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "form_submissions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"form_id" integer NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"projects_id" integer,
  	"locations_id" integer,
  	"products_id" integer,
  	"posts_id" integer,
  	"categories_id" integer,
  	"reviews_id" integer,
  	"media_id" integer,
  	"users_id" integer,
  	"redirects_id" integer,
  	"forms_id" integer,
  	"form_submissions_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "header_top_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar
  );
  
  CREATE TABLE "header_nav_items_children" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "header_nav_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar,
  	"style" "enum_header_nav_items_style" DEFAULT 'list'
  );
  
  CREATE TABLE "header" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"cta_label" varchar DEFAULT 'Visit the showroom',
  	"cta_url" varchar DEFAULT '/book-a-visit',
  	"view_all_label" varchar DEFAULT 'View all',
  	"mobile_primary_label" varchar DEFAULT 'Request an appointment',
  	"mobile_primary_url" varchar DEFAULT '/book-a-visit',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "footer_menu_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "footer_menus" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL
  );
  
  CREATE TABLE "footer_legal_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "footer" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"tagline" varchar DEFAULT 'BRING COMFORT HOME',
  	"sub_tagline" varchar DEFAULT 'Where Quality Meets Style',
  	"contact_heading" varchar DEFAULT 'Contact',
  	"phone" varchar,
  	"email" varchar,
  	"address" varchar,
  	"follow_heading" varchar DEFAULT 'Follow us',
  	"copyright" varchar DEFAULT 'Copyright ©Burning Desires. All Rights Reserved',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "settings_socials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"platform" "enum_settings_socials_platform" NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "settings_trust_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "settings_instagram_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL,
  	"url" varchar
  );
  
  CREATE TABLE "settings_product_benefits" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon_id" integer,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"site_name" varchar DEFAULT 'Burning Desires',
  	"phone" varchar,
  	"email" varchar,
  	"address" varchar,
  	"opening_hours" varchar,
  	"logo_id" integer,
  	"logo_light_id" integer,
  	"google_rating" numeric DEFAULT 4,
  	"google_review_count" numeric DEFAULT 70,
  	"google_reviews_url" varchar,
  	"default_meta_description" varchar,
  	"default_meta_image_id" integer,
  	"latest_posts_heading" varchar DEFAULT 'Latest from the Blog',
  	"blog_heading" varchar DEFAULT 'Blog',
  	"blog_all_label" varchar DEFAULT 'All blog posts',
  	"blog_read_more_label" varchar DEFAULT 'Read more',
  	"blog_related_heading" varchar DEFAULT 'Related posts',
  	"blog_meta_title" varchar,
  	"blog_meta_description" varchar,
  	"instagram_heading" varchar DEFAULT 'FOLLOW US ON INSTAGRAM',
  	"instagram_handle" varchar,
  	"instagram_url" varchar,
  	"product_enquire_label" varchar DEFAULT 'Enquire Now',
  	"product_enquire_url" varchar DEFAULT '/contact-us',
  	"product_range_heading" varchar DEFAULT 'SEE THE REST OF THE RANGE',
  	"product_view_all_label" varchar DEFAULT 'VIEW ALL RANGE',
  	"product_view_all_url" varchar DEFAULT '/products',
  	"product_benefits_heading" varchar,
  	"product_posts_heading" varchar DEFAULT 'INSPIRATION FROM BURNING DESIRES',
  	"not_found_heading" varchar DEFAULT 'Page not found',
  	"not_found_text" varchar DEFAULT 'Sorry, the page you are looking for does not exist or has been moved.',
  	"not_found_button_label" varchar DEFAULT 'Back to home',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "pages_blocks_hero_slides_links" ADD CONSTRAINT "pages_blocks_hero_slides_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero_slides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_slides" ADD CONSTRAINT "pages_blocks_hero_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_slides" ADD CONSTRAINT "pages_blocks_hero_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_page_header_links" ADD CONSTRAINT "pages_blocks_page_header_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_page_header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_page_header_cards" ADD CONSTRAINT "pages_blocks_page_header_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_page_header_cards" ADD CONSTRAINT "pages_blocks_page_header_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_page_header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_page_header" ADD CONSTRAINT "pages_blocks_page_header_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_page_header" ADD CONSTRAINT "pages_blocks_page_header_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_text_block" ADD CONSTRAINT "pages_blocks_text_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_columns_items" ADD CONSTRAINT "pages_blocks_columns_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_columns_items" ADD CONSTRAINT "pages_blocks_columns_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_columns" ADD CONSTRAINT "pages_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_display_image" ADD CONSTRAINT "pages_blocks_display_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_display_image" ADD CONSTRAINT "pages_blocks_display_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_call_to_action" ADD CONSTRAINT "pages_blocks_call_to_action_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_call_to_action" ADD CONSTRAINT "pages_blocks_call_to_action_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_carousel_slides" ADD CONSTRAINT "pages_blocks_carousel_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_carousel_slides" ADD CONSTRAINT "pages_blocks_carousel_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_carousel" ADD CONSTRAINT "pages_blocks_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_two_column" ADD CONSTRAINT "pages_blocks_two_column_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_two_column" ADD CONSTRAINT "pages_blocks_two_column_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_two_column_repeater_items" ADD CONSTRAINT "pages_blocks_two_column_repeater_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_two_column_repeater_items" ADD CONSTRAINT "pages_blocks_two_column_repeater_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_two_column_repeater"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_two_column_repeater" ADD CONSTRAINT "pages_blocks_two_column_repeater_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery_images" ADD CONSTRAINT "pages_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery_images" ADD CONSTRAINT "pages_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery" ADD CONSTRAINT "pages_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_info_block_items" ADD CONSTRAINT "pages_blocks_info_block_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_info_block"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_info_block" ADD CONSTRAINT "pages_blocks_info_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_reviews" ADD CONSTRAINT "pages_blocks_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faqs_questions" ADD CONSTRAINT "pages_blocks_faqs_questions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faqs" ADD CONSTRAINT "pages_blocks_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_form_block" ADD CONSTRAINT "pages_blocks_form_block_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_form_block" ADD CONSTRAINT "pages_blocks_form_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_location_showroom" ADD CONSTRAINT "pages_blocks_location_showroom_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_location_showroom" ADD CONSTRAINT "pages_blocks_location_showroom_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_map" ADD CONSTRAINT "pages_blocks_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_video" ADD CONSTRAINT "pages_blocks_video_video_file_id_media_id_fk" FOREIGN KEY ("video_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_video" ADD CONSTRAINT "pages_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_link_list_links" ADD CONSTRAINT "pages_blocks_link_list_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_link_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_link_list" ADD CONSTRAINT "pages_blocks_link_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_form" ADD CONSTRAINT "pages_blocks_contact_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_form" ADD CONSTRAINT "pages_blocks_contact_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_details" ADD CONSTRAINT "pages_blocks_contact_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_appointment" ADD CONSTRAINT "pages_blocks_appointment_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_appointment" ADD CONSTRAINT "pages_blocks_appointment_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_breadcrumbs" ADD CONSTRAINT "pages_breadcrumbs_doc_id_pages_id_fk" FOREIGN KEY ("doc_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_breadcrumbs" ADD CONSTRAINT "pages_breadcrumbs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_breadcrumb_parent_id_pages_id_fk" FOREIGN KEY ("breadcrumb_parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_locations_fk" FOREIGN KEY ("locations_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_reviews_fk" FOREIGN KEY ("reviews_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_slides_links" ADD CONSTRAINT "_pages_v_blocks_hero_slides_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero_slides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_slides" ADD CONSTRAINT "_pages_v_blocks_hero_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_slides" ADD CONSTRAINT "_pages_v_blocks_hero_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_page_header_links" ADD CONSTRAINT "_pages_v_blocks_page_header_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_page_header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_page_header_cards" ADD CONSTRAINT "_pages_v_blocks_page_header_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_page_header_cards" ADD CONSTRAINT "_pages_v_blocks_page_header_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_page_header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_page_header" ADD CONSTRAINT "_pages_v_blocks_page_header_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_page_header" ADD CONSTRAINT "_pages_v_blocks_page_header_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text_block" ADD CONSTRAINT "_pages_v_blocks_text_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_columns_items" ADD CONSTRAINT "_pages_v_blocks_columns_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_columns_items" ADD CONSTRAINT "_pages_v_blocks_columns_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_columns" ADD CONSTRAINT "_pages_v_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_display_image" ADD CONSTRAINT "_pages_v_blocks_display_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_display_image" ADD CONSTRAINT "_pages_v_blocks_display_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_call_to_action" ADD CONSTRAINT "_pages_v_blocks_call_to_action_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_call_to_action" ADD CONSTRAINT "_pages_v_blocks_call_to_action_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_carousel_slides" ADD CONSTRAINT "_pages_v_blocks_carousel_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_carousel_slides" ADD CONSTRAINT "_pages_v_blocks_carousel_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_carousel" ADD CONSTRAINT "_pages_v_blocks_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_two_column" ADD CONSTRAINT "_pages_v_blocks_two_column_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_two_column" ADD CONSTRAINT "_pages_v_blocks_two_column_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_two_column_repeater_items" ADD CONSTRAINT "_pages_v_blocks_two_column_repeater_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_two_column_repeater_items" ADD CONSTRAINT "_pages_v_blocks_two_column_repeater_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_two_column_repeater"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_two_column_repeater" ADD CONSTRAINT "_pages_v_blocks_two_column_repeater_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery_images" ADD CONSTRAINT "_pages_v_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery_images" ADD CONSTRAINT "_pages_v_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery" ADD CONSTRAINT "_pages_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_info_block_items" ADD CONSTRAINT "_pages_v_blocks_info_block_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_info_block"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_info_block" ADD CONSTRAINT "_pages_v_blocks_info_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_reviews" ADD CONSTRAINT "_pages_v_blocks_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faqs_questions" ADD CONSTRAINT "_pages_v_blocks_faqs_questions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faqs" ADD CONSTRAINT "_pages_v_blocks_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_form_block" ADD CONSTRAINT "_pages_v_blocks_form_block_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_form_block" ADD CONSTRAINT "_pages_v_blocks_form_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_location_showroom" ADD CONSTRAINT "_pages_v_blocks_location_showroom_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_location_showroom" ADD CONSTRAINT "_pages_v_blocks_location_showroom_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_map" ADD CONSTRAINT "_pages_v_blocks_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_video" ADD CONSTRAINT "_pages_v_blocks_video_video_file_id_media_id_fk" FOREIGN KEY ("video_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_video" ADD CONSTRAINT "_pages_v_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_link_list_links" ADD CONSTRAINT "_pages_v_blocks_link_list_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_link_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_link_list" ADD CONSTRAINT "_pages_v_blocks_link_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_form" ADD CONSTRAINT "_pages_v_blocks_contact_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_form" ADD CONSTRAINT "_pages_v_blocks_contact_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_details" ADD CONSTRAINT "_pages_v_blocks_contact_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_appointment" ADD CONSTRAINT "_pages_v_blocks_appointment_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_appointment" ADD CONSTRAINT "_pages_v_blocks_appointment_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_breadcrumbs" ADD CONSTRAINT "_pages_v_version_breadcrumbs_doc_id_pages_id_fk" FOREIGN KEY ("doc_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_version_breadcrumbs" ADD CONSTRAINT "_pages_v_version_breadcrumbs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_breadcrumb_parent_id_pages_id_fk" FOREIGN KEY ("version_breadcrumb_parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_parent_id_pages_id_fk" FOREIGN KEY ("version_parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_locations_fk" FOREIGN KEY ("locations_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_reviews_fk" FOREIGN KEY ("reviews_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_hero_slides_links" ADD CONSTRAINT "projects_blocks_hero_slides_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_hero_slides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_hero_slides" ADD CONSTRAINT "projects_blocks_hero_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_hero_slides" ADD CONSTRAINT "projects_blocks_hero_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_hero" ADD CONSTRAINT "projects_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_page_header_links" ADD CONSTRAINT "projects_blocks_page_header_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_page_header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_page_header_cards" ADD CONSTRAINT "projects_blocks_page_header_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_page_header_cards" ADD CONSTRAINT "projects_blocks_page_header_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_page_header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_page_header" ADD CONSTRAINT "projects_blocks_page_header_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_page_header" ADD CONSTRAINT "projects_blocks_page_header_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_text_block" ADD CONSTRAINT "projects_blocks_text_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_columns_items" ADD CONSTRAINT "projects_blocks_columns_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_columns_items" ADD CONSTRAINT "projects_blocks_columns_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_columns" ADD CONSTRAINT "projects_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_display_image" ADD CONSTRAINT "projects_blocks_display_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_display_image" ADD CONSTRAINT "projects_blocks_display_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_call_to_action" ADD CONSTRAINT "projects_blocks_call_to_action_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_call_to_action" ADD CONSTRAINT "projects_blocks_call_to_action_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_carousel_slides" ADD CONSTRAINT "projects_blocks_carousel_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_carousel_slides" ADD CONSTRAINT "projects_blocks_carousel_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_carousel" ADD CONSTRAINT "projects_blocks_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_two_column" ADD CONSTRAINT "projects_blocks_two_column_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_two_column" ADD CONSTRAINT "projects_blocks_two_column_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_two_column_repeater_items" ADD CONSTRAINT "projects_blocks_two_column_repeater_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_two_column_repeater_items" ADD CONSTRAINT "projects_blocks_two_column_repeater_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_two_column_repeater"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_two_column_repeater" ADD CONSTRAINT "projects_blocks_two_column_repeater_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_gallery_images" ADD CONSTRAINT "projects_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_gallery_images" ADD CONSTRAINT "projects_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_gallery" ADD CONSTRAINT "projects_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_info_block_items" ADD CONSTRAINT "projects_blocks_info_block_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_info_block"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_info_block" ADD CONSTRAINT "projects_blocks_info_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_reviews" ADD CONSTRAINT "projects_blocks_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_faqs_questions" ADD CONSTRAINT "projects_blocks_faqs_questions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_faqs" ADD CONSTRAINT "projects_blocks_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_form_block" ADD CONSTRAINT "projects_blocks_form_block_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_form_block" ADD CONSTRAINT "projects_blocks_form_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_location_showroom" ADD CONSTRAINT "projects_blocks_location_showroom_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_location_showroom" ADD CONSTRAINT "projects_blocks_location_showroom_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_map" ADD CONSTRAINT "projects_blocks_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_video" ADD CONSTRAINT "projects_blocks_video_video_file_id_media_id_fk" FOREIGN KEY ("video_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_video" ADD CONSTRAINT "projects_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_link_list_links" ADD CONSTRAINT "projects_blocks_link_list_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_link_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_link_list" ADD CONSTRAINT "projects_blocks_link_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_contact_form" ADD CONSTRAINT "projects_blocks_contact_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_contact_form" ADD CONSTRAINT "projects_blocks_contact_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_contact_details" ADD CONSTRAINT "projects_blocks_contact_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_appointment" ADD CONSTRAINT "projects_blocks_appointment_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_appointment" ADD CONSTRAINT "projects_blocks_appointment_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects" ADD CONSTRAINT "projects_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_locations_fk" FOREIGN KEY ("locations_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_reviews_fk" FOREIGN KEY ("reviews_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_hero_slides_links" ADD CONSTRAINT "_projects_v_blocks_hero_slides_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_hero_slides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_hero_slides" ADD CONSTRAINT "_projects_v_blocks_hero_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_hero_slides" ADD CONSTRAINT "_projects_v_blocks_hero_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_hero" ADD CONSTRAINT "_projects_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_page_header_links" ADD CONSTRAINT "_projects_v_blocks_page_header_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_page_header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_page_header_cards" ADD CONSTRAINT "_projects_v_blocks_page_header_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_page_header_cards" ADD CONSTRAINT "_projects_v_blocks_page_header_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_page_header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_page_header" ADD CONSTRAINT "_projects_v_blocks_page_header_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_page_header" ADD CONSTRAINT "_projects_v_blocks_page_header_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_text_block" ADD CONSTRAINT "_projects_v_blocks_text_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_columns_items" ADD CONSTRAINT "_projects_v_blocks_columns_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_columns_items" ADD CONSTRAINT "_projects_v_blocks_columns_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_columns" ADD CONSTRAINT "_projects_v_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_display_image" ADD CONSTRAINT "_projects_v_blocks_display_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_display_image" ADD CONSTRAINT "_projects_v_blocks_display_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_call_to_action" ADD CONSTRAINT "_projects_v_blocks_call_to_action_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_call_to_action" ADD CONSTRAINT "_projects_v_blocks_call_to_action_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_carousel_slides" ADD CONSTRAINT "_projects_v_blocks_carousel_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_carousel_slides" ADD CONSTRAINT "_projects_v_blocks_carousel_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_carousel" ADD CONSTRAINT "_projects_v_blocks_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_two_column" ADD CONSTRAINT "_projects_v_blocks_two_column_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_two_column" ADD CONSTRAINT "_projects_v_blocks_two_column_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_two_column_repeater_items" ADD CONSTRAINT "_projects_v_blocks_two_column_repeater_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_two_column_repeater"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_two_column_repeater_items" ADD CONSTRAINT "_projects_v_blocks_two_column_repeater_items_image__6ae63591_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_two_column_repeater" ADD CONSTRAINT "_projects_v_blocks_two_column_repeater_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_gallery_images" ADD CONSTRAINT "_projects_v_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_gallery_images" ADD CONSTRAINT "_projects_v_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_gallery" ADD CONSTRAINT "_projects_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_info_block_items" ADD CONSTRAINT "_projects_v_blocks_info_block_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_info_block"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_info_block" ADD CONSTRAINT "_projects_v_blocks_info_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_reviews" ADD CONSTRAINT "_projects_v_blocks_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_faqs_questions" ADD CONSTRAINT "_projects_v_blocks_faqs_questions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_faqs" ADD CONSTRAINT "_projects_v_blocks_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_form_block" ADD CONSTRAINT "_projects_v_blocks_form_block_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_form_block" ADD CONSTRAINT "_projects_v_blocks_form_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_location_showroom" ADD CONSTRAINT "_projects_v_blocks_location_showroom_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_location_showroom" ADD CONSTRAINT "_projects_v_blocks_location_showroom_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_map" ADD CONSTRAINT "_projects_v_blocks_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_video" ADD CONSTRAINT "_projects_v_blocks_video_video_file_id_media_id_fk" FOREIGN KEY ("video_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_video" ADD CONSTRAINT "_projects_v_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_link_list_links" ADD CONSTRAINT "_projects_v_blocks_link_list_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_link_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_link_list" ADD CONSTRAINT "_projects_v_blocks_link_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_contact_form" ADD CONSTRAINT "_projects_v_blocks_contact_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_contact_form" ADD CONSTRAINT "_projects_v_blocks_contact_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_contact_details" ADD CONSTRAINT "_projects_v_blocks_contact_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_appointment" ADD CONSTRAINT "_projects_v_blocks_appointment_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_appointment" ADD CONSTRAINT "_projects_v_blocks_appointment_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_parent_id_projects_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_locations_fk" FOREIGN KEY ("locations_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_reviews_fk" FOREIGN KEY ("reviews_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_hero_slides_links" ADD CONSTRAINT "locations_blocks_hero_slides_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations_blocks_hero_slides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_hero_slides" ADD CONSTRAINT "locations_blocks_hero_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "locations_blocks_hero_slides" ADD CONSTRAINT "locations_blocks_hero_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_hero" ADD CONSTRAINT "locations_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_page_header_links" ADD CONSTRAINT "locations_blocks_page_header_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations_blocks_page_header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_page_header_cards" ADD CONSTRAINT "locations_blocks_page_header_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "locations_blocks_page_header_cards" ADD CONSTRAINT "locations_blocks_page_header_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations_blocks_page_header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_page_header" ADD CONSTRAINT "locations_blocks_page_header_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "locations_blocks_page_header" ADD CONSTRAINT "locations_blocks_page_header_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_text_block" ADD CONSTRAINT "locations_blocks_text_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_columns_items" ADD CONSTRAINT "locations_blocks_columns_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "locations_blocks_columns_items" ADD CONSTRAINT "locations_blocks_columns_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_columns" ADD CONSTRAINT "locations_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_display_image" ADD CONSTRAINT "locations_blocks_display_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "locations_blocks_display_image" ADD CONSTRAINT "locations_blocks_display_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_call_to_action" ADD CONSTRAINT "locations_blocks_call_to_action_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "locations_blocks_call_to_action" ADD CONSTRAINT "locations_blocks_call_to_action_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_carousel_slides" ADD CONSTRAINT "locations_blocks_carousel_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "locations_blocks_carousel_slides" ADD CONSTRAINT "locations_blocks_carousel_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_carousel" ADD CONSTRAINT "locations_blocks_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_two_column" ADD CONSTRAINT "locations_blocks_two_column_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "locations_blocks_two_column" ADD CONSTRAINT "locations_blocks_two_column_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_two_column_repeater_items" ADD CONSTRAINT "locations_blocks_two_column_repeater_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "locations_blocks_two_column_repeater_items" ADD CONSTRAINT "locations_blocks_two_column_repeater_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations_blocks_two_column_repeater"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_two_column_repeater" ADD CONSTRAINT "locations_blocks_two_column_repeater_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_gallery_images" ADD CONSTRAINT "locations_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "locations_blocks_gallery_images" ADD CONSTRAINT "locations_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_gallery" ADD CONSTRAINT "locations_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_info_block_items" ADD CONSTRAINT "locations_blocks_info_block_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations_blocks_info_block"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_info_block" ADD CONSTRAINT "locations_blocks_info_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_reviews" ADD CONSTRAINT "locations_blocks_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_faqs_questions" ADD CONSTRAINT "locations_blocks_faqs_questions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations_blocks_faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_faqs" ADD CONSTRAINT "locations_blocks_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_form_block" ADD CONSTRAINT "locations_blocks_form_block_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "locations_blocks_form_block" ADD CONSTRAINT "locations_blocks_form_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_location_showroom" ADD CONSTRAINT "locations_blocks_location_showroom_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "locations_blocks_location_showroom" ADD CONSTRAINT "locations_blocks_location_showroom_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_map" ADD CONSTRAINT "locations_blocks_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_video" ADD CONSTRAINT "locations_blocks_video_video_file_id_media_id_fk" FOREIGN KEY ("video_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "locations_blocks_video" ADD CONSTRAINT "locations_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_link_list_links" ADD CONSTRAINT "locations_blocks_link_list_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations_blocks_link_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_link_list" ADD CONSTRAINT "locations_blocks_link_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_contact_form" ADD CONSTRAINT "locations_blocks_contact_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "locations_blocks_contact_form" ADD CONSTRAINT "locations_blocks_contact_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_contact_details" ADD CONSTRAINT "locations_blocks_contact_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_blocks_appointment" ADD CONSTRAINT "locations_blocks_appointment_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "locations_blocks_appointment" ADD CONSTRAINT "locations_blocks_appointment_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations" ADD CONSTRAINT "locations_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "locations_rels" ADD CONSTRAINT "locations_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_rels" ADD CONSTRAINT "locations_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_rels" ADD CONSTRAINT "locations_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_rels" ADD CONSTRAINT "locations_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_rels" ADD CONSTRAINT "locations_rels_locations_fk" FOREIGN KEY ("locations_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_rels" ADD CONSTRAINT "locations_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_rels" ADD CONSTRAINT "locations_rels_reviews_fk" FOREIGN KEY ("reviews_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_hero_slides_links" ADD CONSTRAINT "_locations_v_blocks_hero_slides_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v_blocks_hero_slides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_hero_slides" ADD CONSTRAINT "_locations_v_blocks_hero_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_hero_slides" ADD CONSTRAINT "_locations_v_blocks_hero_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_hero" ADD CONSTRAINT "_locations_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_page_header_links" ADD CONSTRAINT "_locations_v_blocks_page_header_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v_blocks_page_header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_page_header_cards" ADD CONSTRAINT "_locations_v_blocks_page_header_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_page_header_cards" ADD CONSTRAINT "_locations_v_blocks_page_header_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v_blocks_page_header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_page_header" ADD CONSTRAINT "_locations_v_blocks_page_header_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_page_header" ADD CONSTRAINT "_locations_v_blocks_page_header_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_text_block" ADD CONSTRAINT "_locations_v_blocks_text_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_columns_items" ADD CONSTRAINT "_locations_v_blocks_columns_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_columns_items" ADD CONSTRAINT "_locations_v_blocks_columns_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_columns" ADD CONSTRAINT "_locations_v_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_display_image" ADD CONSTRAINT "_locations_v_blocks_display_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_display_image" ADD CONSTRAINT "_locations_v_blocks_display_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_call_to_action" ADD CONSTRAINT "_locations_v_blocks_call_to_action_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_call_to_action" ADD CONSTRAINT "_locations_v_blocks_call_to_action_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_carousel_slides" ADD CONSTRAINT "_locations_v_blocks_carousel_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_carousel_slides" ADD CONSTRAINT "_locations_v_blocks_carousel_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v_blocks_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_carousel" ADD CONSTRAINT "_locations_v_blocks_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_two_column" ADD CONSTRAINT "_locations_v_blocks_two_column_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_two_column" ADD CONSTRAINT "_locations_v_blocks_two_column_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_two_column_repeater_items" ADD CONSTRAINT "_locations_v_blocks_two_column_repeater_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v_blocks_two_column_repeater"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_two_column_repeater_items" ADD CONSTRAINT "_locations_v_blocks_two_column_repeater_items_image_9873f107_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_two_column_repeater" ADD CONSTRAINT "_locations_v_blocks_two_column_repeater_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_gallery_images" ADD CONSTRAINT "_locations_v_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_gallery_images" ADD CONSTRAINT "_locations_v_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_gallery" ADD CONSTRAINT "_locations_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_info_block_items" ADD CONSTRAINT "_locations_v_blocks_info_block_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v_blocks_info_block"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_info_block" ADD CONSTRAINT "_locations_v_blocks_info_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_reviews" ADD CONSTRAINT "_locations_v_blocks_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_faqs_questions" ADD CONSTRAINT "_locations_v_blocks_faqs_questions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v_blocks_faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_faqs" ADD CONSTRAINT "_locations_v_blocks_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_form_block" ADD CONSTRAINT "_locations_v_blocks_form_block_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_form_block" ADD CONSTRAINT "_locations_v_blocks_form_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_location_showroom" ADD CONSTRAINT "_locations_v_blocks_location_showroom_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_location_showroom" ADD CONSTRAINT "_locations_v_blocks_location_showroom_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_map" ADD CONSTRAINT "_locations_v_blocks_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_video" ADD CONSTRAINT "_locations_v_blocks_video_video_file_id_media_id_fk" FOREIGN KEY ("video_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_video" ADD CONSTRAINT "_locations_v_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_link_list_links" ADD CONSTRAINT "_locations_v_blocks_link_list_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v_blocks_link_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_link_list" ADD CONSTRAINT "_locations_v_blocks_link_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_contact_form" ADD CONSTRAINT "_locations_v_blocks_contact_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_contact_form" ADD CONSTRAINT "_locations_v_blocks_contact_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_contact_details" ADD CONSTRAINT "_locations_v_blocks_contact_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_appointment" ADD CONSTRAINT "_locations_v_blocks_appointment_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_locations_v_blocks_appointment" ADD CONSTRAINT "_locations_v_blocks_appointment_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v" ADD CONSTRAINT "_locations_v_parent_id_locations_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."locations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_locations_v" ADD CONSTRAINT "_locations_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_locations_v_rels" ADD CONSTRAINT "_locations_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_rels" ADD CONSTRAINT "_locations_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_rels" ADD CONSTRAINT "_locations_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_rels" ADD CONSTRAINT "_locations_v_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_rels" ADD CONSTRAINT "_locations_v_rels_locations_fk" FOREIGN KEY ("locations_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_rels" ADD CONSTRAINT "_locations_v_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locations_v_rels" ADD CONSTRAINT "_locations_v_rels_reviews_fk" FOREIGN KEY ("reviews_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_gallery" ADD CONSTRAINT "products_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products_gallery" ADD CONSTRAINT "products_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_benefits" ADD CONSTRAINT "products_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products" ADD CONSTRAINT "products_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products" ADD CONSTRAINT "products_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v_version_gallery" ADD CONSTRAINT "_products_v_version_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v_version_gallery" ADD CONSTRAINT "_products_v_version_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_benefits" ADD CONSTRAINT "_products_v_version_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v" ADD CONSTRAINT "_products_v_parent_id_products_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v" ADD CONSTRAINT "_products_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v" ADD CONSTRAINT "_products_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_featured_image_id_media_id_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_parent_id_posts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_featured_image_id_media_id_fk" FOREIGN KEY ("version_featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_locations_fk" FOREIGN KEY ("locations_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_checkbox" ADD CONSTRAINT "forms_blocks_checkbox_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_email" ADD CONSTRAINT "forms_blocks_email_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_message" ADD CONSTRAINT "forms_blocks_message_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_number" ADD CONSTRAINT "forms_blocks_number_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_select_options" ADD CONSTRAINT "forms_blocks_select_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_blocks_select"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_select" ADD CONSTRAINT "forms_blocks_select_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_text" ADD CONSTRAINT "forms_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_textarea" ADD CONSTRAINT "forms_blocks_textarea_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_emails" ADD CONSTRAINT "forms_emails_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "form_submissions_submission_data" ADD CONSTRAINT "form_submissions_submission_data_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."form_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "form_submissions" ADD CONSTRAINT "form_submissions_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_locations_fk" FOREIGN KEY ("locations_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_reviews_fk" FOREIGN KEY ("reviews_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_redirects_fk" FOREIGN KEY ("redirects_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_forms_fk" FOREIGN KEY ("forms_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_form_submissions_fk" FOREIGN KEY ("form_submissions_id") REFERENCES "public"."form_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_top_links" ADD CONSTRAINT "header_top_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_items_children" ADD CONSTRAINT "header_nav_items_children_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "header_nav_items_children" ADD CONSTRAINT "header_nav_items_children_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_nav_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_items" ADD CONSTRAINT "header_nav_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_menu_links" ADD CONSTRAINT "footer_menu_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_menus"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_menus" ADD CONSTRAINT "footer_menus_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_legal_links" ADD CONSTRAINT "footer_legal_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings_socials" ADD CONSTRAINT "settings_socials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings_trust_points" ADD CONSTRAINT "settings_trust_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings_instagram_images" ADD CONSTRAINT "settings_instagram_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings_instagram_images" ADD CONSTRAINT "settings_instagram_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings_product_benefits" ADD CONSTRAINT "settings_product_benefits_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings_product_benefits" ADD CONSTRAINT "settings_product_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_logo_light_id_media_id_fk" FOREIGN KEY ("logo_light_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_default_meta_image_id_media_id_fk" FOREIGN KEY ("default_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_hero_slides_links_order_idx" ON "pages_blocks_hero_slides_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_slides_links_parent_id_idx" ON "pages_blocks_hero_slides_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_slides_order_idx" ON "pages_blocks_hero_slides" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_slides_parent_id_idx" ON "pages_blocks_hero_slides" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_slides_image_idx" ON "pages_blocks_hero_slides" USING btree ("image_id");
  CREATE INDEX "pages_blocks_hero_order_idx" ON "pages_blocks_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_parent_id_idx" ON "pages_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_path_idx" ON "pages_blocks_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_page_header_links_order_idx" ON "pages_blocks_page_header_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_page_header_links_parent_id_idx" ON "pages_blocks_page_header_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_page_header_cards_order_idx" ON "pages_blocks_page_header_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_page_header_cards_parent_id_idx" ON "pages_blocks_page_header_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_page_header_cards_image_idx" ON "pages_blocks_page_header_cards" USING btree ("image_id");
  CREATE INDEX "pages_blocks_page_header_order_idx" ON "pages_blocks_page_header" USING btree ("_order");
  CREATE INDEX "pages_blocks_page_header_parent_id_idx" ON "pages_blocks_page_header" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_page_header_path_idx" ON "pages_blocks_page_header" USING btree ("_path");
  CREATE INDEX "pages_blocks_page_header_image_idx" ON "pages_blocks_page_header" USING btree ("image_id");
  CREATE INDEX "pages_blocks_text_block_order_idx" ON "pages_blocks_text_block" USING btree ("_order");
  CREATE INDEX "pages_blocks_text_block_parent_id_idx" ON "pages_blocks_text_block" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_text_block_path_idx" ON "pages_blocks_text_block" USING btree ("_path");
  CREATE INDEX "pages_blocks_columns_items_order_idx" ON "pages_blocks_columns_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_columns_items_parent_id_idx" ON "pages_blocks_columns_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_columns_items_image_idx" ON "pages_blocks_columns_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_columns_order_idx" ON "pages_blocks_columns" USING btree ("_order");
  CREATE INDEX "pages_blocks_columns_parent_id_idx" ON "pages_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_columns_path_idx" ON "pages_blocks_columns" USING btree ("_path");
  CREATE INDEX "pages_blocks_display_image_order_idx" ON "pages_blocks_display_image" USING btree ("_order");
  CREATE INDEX "pages_blocks_display_image_parent_id_idx" ON "pages_blocks_display_image" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_display_image_path_idx" ON "pages_blocks_display_image" USING btree ("_path");
  CREATE INDEX "pages_blocks_display_image_image_idx" ON "pages_blocks_display_image" USING btree ("image_id");
  CREATE INDEX "pages_blocks_call_to_action_order_idx" ON "pages_blocks_call_to_action" USING btree ("_order");
  CREATE INDEX "pages_blocks_call_to_action_parent_id_idx" ON "pages_blocks_call_to_action" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_call_to_action_path_idx" ON "pages_blocks_call_to_action" USING btree ("_path");
  CREATE INDEX "pages_blocks_call_to_action_image_idx" ON "pages_blocks_call_to_action" USING btree ("image_id");
  CREATE INDEX "pages_blocks_carousel_slides_order_idx" ON "pages_blocks_carousel_slides" USING btree ("_order");
  CREATE INDEX "pages_blocks_carousel_slides_parent_id_idx" ON "pages_blocks_carousel_slides" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_carousel_slides_image_idx" ON "pages_blocks_carousel_slides" USING btree ("image_id");
  CREATE INDEX "pages_blocks_carousel_order_idx" ON "pages_blocks_carousel" USING btree ("_order");
  CREATE INDEX "pages_blocks_carousel_parent_id_idx" ON "pages_blocks_carousel" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_carousel_path_idx" ON "pages_blocks_carousel" USING btree ("_path");
  CREATE INDEX "pages_blocks_two_column_order_idx" ON "pages_blocks_two_column" USING btree ("_order");
  CREATE INDEX "pages_blocks_two_column_parent_id_idx" ON "pages_blocks_two_column" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_two_column_path_idx" ON "pages_blocks_two_column" USING btree ("_path");
  CREATE INDEX "pages_blocks_two_column_image_idx" ON "pages_blocks_two_column" USING btree ("image_id");
  CREATE INDEX "pages_blocks_two_column_repeater_items_order_idx" ON "pages_blocks_two_column_repeater_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_two_column_repeater_items_parent_id_idx" ON "pages_blocks_two_column_repeater_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_two_column_repeater_items_image_idx" ON "pages_blocks_two_column_repeater_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_two_column_repeater_order_idx" ON "pages_blocks_two_column_repeater" USING btree ("_order");
  CREATE INDEX "pages_blocks_two_column_repeater_parent_id_idx" ON "pages_blocks_two_column_repeater" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_two_column_repeater_path_idx" ON "pages_blocks_two_column_repeater" USING btree ("_path");
  CREATE INDEX "pages_blocks_gallery_images_order_idx" ON "pages_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "pages_blocks_gallery_images_parent_id_idx" ON "pages_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_gallery_images_image_idx" ON "pages_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "pages_blocks_gallery_order_idx" ON "pages_blocks_gallery" USING btree ("_order");
  CREATE INDEX "pages_blocks_gallery_parent_id_idx" ON "pages_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_gallery_path_idx" ON "pages_blocks_gallery" USING btree ("_path");
  CREATE INDEX "pages_blocks_info_block_items_order_idx" ON "pages_blocks_info_block_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_info_block_items_parent_id_idx" ON "pages_blocks_info_block_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_info_block_order_idx" ON "pages_blocks_info_block" USING btree ("_order");
  CREATE INDEX "pages_blocks_info_block_parent_id_idx" ON "pages_blocks_info_block" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_info_block_path_idx" ON "pages_blocks_info_block" USING btree ("_path");
  CREATE INDEX "pages_blocks_reviews_order_idx" ON "pages_blocks_reviews" USING btree ("_order");
  CREATE INDEX "pages_blocks_reviews_parent_id_idx" ON "pages_blocks_reviews" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_reviews_path_idx" ON "pages_blocks_reviews" USING btree ("_path");
  CREATE INDEX "pages_blocks_faqs_questions_order_idx" ON "pages_blocks_faqs_questions" USING btree ("_order");
  CREATE INDEX "pages_blocks_faqs_questions_parent_id_idx" ON "pages_blocks_faqs_questions" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faqs_order_idx" ON "pages_blocks_faqs" USING btree ("_order");
  CREATE INDEX "pages_blocks_faqs_parent_id_idx" ON "pages_blocks_faqs" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faqs_path_idx" ON "pages_blocks_faqs" USING btree ("_path");
  CREATE INDEX "pages_blocks_form_block_order_idx" ON "pages_blocks_form_block" USING btree ("_order");
  CREATE INDEX "pages_blocks_form_block_parent_id_idx" ON "pages_blocks_form_block" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_form_block_path_idx" ON "pages_blocks_form_block" USING btree ("_path");
  CREATE INDEX "pages_blocks_form_block_form_idx" ON "pages_blocks_form_block" USING btree ("form_id");
  CREATE INDEX "pages_blocks_location_showroom_order_idx" ON "pages_blocks_location_showroom" USING btree ("_order");
  CREATE INDEX "pages_blocks_location_showroom_parent_id_idx" ON "pages_blocks_location_showroom" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_location_showroom_path_idx" ON "pages_blocks_location_showroom" USING btree ("_path");
  CREATE INDEX "pages_blocks_location_showroom_image_idx" ON "pages_blocks_location_showroom" USING btree ("image_id");
  CREATE INDEX "pages_blocks_map_order_idx" ON "pages_blocks_map" USING btree ("_order");
  CREATE INDEX "pages_blocks_map_parent_id_idx" ON "pages_blocks_map" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_map_path_idx" ON "pages_blocks_map" USING btree ("_path");
  CREATE INDEX "pages_blocks_video_order_idx" ON "pages_blocks_video" USING btree ("_order");
  CREATE INDEX "pages_blocks_video_parent_id_idx" ON "pages_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_video_path_idx" ON "pages_blocks_video" USING btree ("_path");
  CREATE INDEX "pages_blocks_video_video_file_idx" ON "pages_blocks_video" USING btree ("video_file_id");
  CREATE INDEX "pages_blocks_link_list_links_order_idx" ON "pages_blocks_link_list_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_link_list_links_parent_id_idx" ON "pages_blocks_link_list_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_link_list_order_idx" ON "pages_blocks_link_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_link_list_parent_id_idx" ON "pages_blocks_link_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_link_list_path_idx" ON "pages_blocks_link_list" USING btree ("_path");
  CREATE INDEX "pages_blocks_contact_form_order_idx" ON "pages_blocks_contact_form" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_form_parent_id_idx" ON "pages_blocks_contact_form" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_form_path_idx" ON "pages_blocks_contact_form" USING btree ("_path");
  CREATE INDEX "pages_blocks_contact_form_form_idx" ON "pages_blocks_contact_form" USING btree ("form_id");
  CREATE INDEX "pages_blocks_contact_details_order_idx" ON "pages_blocks_contact_details" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_details_parent_id_idx" ON "pages_blocks_contact_details" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_details_path_idx" ON "pages_blocks_contact_details" USING btree ("_path");
  CREATE INDEX "pages_blocks_appointment_order_idx" ON "pages_blocks_appointment" USING btree ("_order");
  CREATE INDEX "pages_blocks_appointment_parent_id_idx" ON "pages_blocks_appointment" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_appointment_path_idx" ON "pages_blocks_appointment" USING btree ("_path");
  CREATE INDEX "pages_blocks_appointment_form_idx" ON "pages_blocks_appointment" USING btree ("form_id");
  CREATE INDEX "pages_breadcrumbs_order_idx" ON "pages_breadcrumbs" USING btree ("_order");
  CREATE INDEX "pages_breadcrumbs_parent_id_idx" ON "pages_breadcrumbs" USING btree ("_parent_id");
  CREATE INDEX "pages_breadcrumbs_doc_idx" ON "pages_breadcrumbs" USING btree ("doc_id");
  CREATE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE UNIQUE INDEX "pages_path_idx" ON "pages" USING btree ("path");
  CREATE INDEX "pages_breadcrumb_parent_idx" ON "pages" USING btree ("breadcrumb_parent_id");
  CREATE INDEX "pages_parent_idx" ON "pages" USING btree ("parent_id");
  CREATE INDEX "pages_meta_meta_image_idx" ON "pages" USING btree ("meta_image_id");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE INDEX "pages_rels_order_idx" ON "pages_rels" USING btree ("order");
  CREATE INDEX "pages_rels_parent_idx" ON "pages_rels" USING btree ("parent_id");
  CREATE INDEX "pages_rels_path_idx" ON "pages_rels" USING btree ("path");
  CREATE INDEX "pages_rels_pages_id_idx" ON "pages_rels" USING btree ("pages_id");
  CREATE INDEX "pages_rels_posts_id_idx" ON "pages_rels" USING btree ("posts_id");
  CREATE INDEX "pages_rels_projects_id_idx" ON "pages_rels" USING btree ("projects_id");
  CREATE INDEX "pages_rels_locations_id_idx" ON "pages_rels" USING btree ("locations_id");
  CREATE INDEX "pages_rels_products_id_idx" ON "pages_rels" USING btree ("products_id");
  CREATE INDEX "pages_rels_reviews_id_idx" ON "pages_rels" USING btree ("reviews_id");
  CREATE INDEX "_pages_v_blocks_hero_slides_links_order_idx" ON "_pages_v_blocks_hero_slides_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_slides_links_parent_id_idx" ON "_pages_v_blocks_hero_slides_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_slides_order_idx" ON "_pages_v_blocks_hero_slides" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_slides_parent_id_idx" ON "_pages_v_blocks_hero_slides" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_slides_image_idx" ON "_pages_v_blocks_hero_slides" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_hero_order_idx" ON "_pages_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_parent_id_idx" ON "_pages_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_path_idx" ON "_pages_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_page_header_links_order_idx" ON "_pages_v_blocks_page_header_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_page_header_links_parent_id_idx" ON "_pages_v_blocks_page_header_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_page_header_cards_order_idx" ON "_pages_v_blocks_page_header_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_page_header_cards_parent_id_idx" ON "_pages_v_blocks_page_header_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_page_header_cards_image_idx" ON "_pages_v_blocks_page_header_cards" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_page_header_order_idx" ON "_pages_v_blocks_page_header" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_page_header_parent_id_idx" ON "_pages_v_blocks_page_header" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_page_header_path_idx" ON "_pages_v_blocks_page_header" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_page_header_image_idx" ON "_pages_v_blocks_page_header" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_text_block_order_idx" ON "_pages_v_blocks_text_block" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_text_block_parent_id_idx" ON "_pages_v_blocks_text_block" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_text_block_path_idx" ON "_pages_v_blocks_text_block" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_columns_items_order_idx" ON "_pages_v_blocks_columns_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_columns_items_parent_id_idx" ON "_pages_v_blocks_columns_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_columns_items_image_idx" ON "_pages_v_blocks_columns_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_columns_order_idx" ON "_pages_v_blocks_columns" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_columns_parent_id_idx" ON "_pages_v_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_columns_path_idx" ON "_pages_v_blocks_columns" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_display_image_order_idx" ON "_pages_v_blocks_display_image" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_display_image_parent_id_idx" ON "_pages_v_blocks_display_image" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_display_image_path_idx" ON "_pages_v_blocks_display_image" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_display_image_image_idx" ON "_pages_v_blocks_display_image" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_call_to_action_order_idx" ON "_pages_v_blocks_call_to_action" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_call_to_action_parent_id_idx" ON "_pages_v_blocks_call_to_action" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_call_to_action_path_idx" ON "_pages_v_blocks_call_to_action" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_call_to_action_image_idx" ON "_pages_v_blocks_call_to_action" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_carousel_slides_order_idx" ON "_pages_v_blocks_carousel_slides" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_carousel_slides_parent_id_idx" ON "_pages_v_blocks_carousel_slides" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_carousel_slides_image_idx" ON "_pages_v_blocks_carousel_slides" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_carousel_order_idx" ON "_pages_v_blocks_carousel" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_carousel_parent_id_idx" ON "_pages_v_blocks_carousel" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_carousel_path_idx" ON "_pages_v_blocks_carousel" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_two_column_order_idx" ON "_pages_v_blocks_two_column" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_two_column_parent_id_idx" ON "_pages_v_blocks_two_column" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_two_column_path_idx" ON "_pages_v_blocks_two_column" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_two_column_image_idx" ON "_pages_v_blocks_two_column" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_two_column_repeater_items_order_idx" ON "_pages_v_blocks_two_column_repeater_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_two_column_repeater_items_parent_id_idx" ON "_pages_v_blocks_two_column_repeater_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_two_column_repeater_items_image_idx" ON "_pages_v_blocks_two_column_repeater_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_two_column_repeater_order_idx" ON "_pages_v_blocks_two_column_repeater" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_two_column_repeater_parent_id_idx" ON "_pages_v_blocks_two_column_repeater" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_two_column_repeater_path_idx" ON "_pages_v_blocks_two_column_repeater" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_gallery_images_order_idx" ON "_pages_v_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_gallery_images_parent_id_idx" ON "_pages_v_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_images_image_idx" ON "_pages_v_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_gallery_order_idx" ON "_pages_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_gallery_parent_id_idx" ON "_pages_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_path_idx" ON "_pages_v_blocks_gallery" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_info_block_items_order_idx" ON "_pages_v_blocks_info_block_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_info_block_items_parent_id_idx" ON "_pages_v_blocks_info_block_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_info_block_order_idx" ON "_pages_v_blocks_info_block" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_info_block_parent_id_idx" ON "_pages_v_blocks_info_block" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_info_block_path_idx" ON "_pages_v_blocks_info_block" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_reviews_order_idx" ON "_pages_v_blocks_reviews" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_reviews_parent_id_idx" ON "_pages_v_blocks_reviews" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_reviews_path_idx" ON "_pages_v_blocks_reviews" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_faqs_questions_order_idx" ON "_pages_v_blocks_faqs_questions" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faqs_questions_parent_id_idx" ON "_pages_v_blocks_faqs_questions" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faqs_order_idx" ON "_pages_v_blocks_faqs" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faqs_parent_id_idx" ON "_pages_v_blocks_faqs" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faqs_path_idx" ON "_pages_v_blocks_faqs" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_form_block_order_idx" ON "_pages_v_blocks_form_block" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_form_block_parent_id_idx" ON "_pages_v_blocks_form_block" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_form_block_path_idx" ON "_pages_v_blocks_form_block" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_form_block_form_idx" ON "_pages_v_blocks_form_block" USING btree ("form_id");
  CREATE INDEX "_pages_v_blocks_location_showroom_order_idx" ON "_pages_v_blocks_location_showroom" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_location_showroom_parent_id_idx" ON "_pages_v_blocks_location_showroom" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_location_showroom_path_idx" ON "_pages_v_blocks_location_showroom" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_location_showroom_image_idx" ON "_pages_v_blocks_location_showroom" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_map_order_idx" ON "_pages_v_blocks_map" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_map_parent_id_idx" ON "_pages_v_blocks_map" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_map_path_idx" ON "_pages_v_blocks_map" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_video_order_idx" ON "_pages_v_blocks_video" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_video_parent_id_idx" ON "_pages_v_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_video_path_idx" ON "_pages_v_blocks_video" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_video_video_file_idx" ON "_pages_v_blocks_video" USING btree ("video_file_id");
  CREATE INDEX "_pages_v_blocks_link_list_links_order_idx" ON "_pages_v_blocks_link_list_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_link_list_links_parent_id_idx" ON "_pages_v_blocks_link_list_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_link_list_order_idx" ON "_pages_v_blocks_link_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_link_list_parent_id_idx" ON "_pages_v_blocks_link_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_link_list_path_idx" ON "_pages_v_blocks_link_list" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_contact_form_order_idx" ON "_pages_v_blocks_contact_form" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contact_form_parent_id_idx" ON "_pages_v_blocks_contact_form" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_form_path_idx" ON "_pages_v_blocks_contact_form" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_contact_form_form_idx" ON "_pages_v_blocks_contact_form" USING btree ("form_id");
  CREATE INDEX "_pages_v_blocks_contact_details_order_idx" ON "_pages_v_blocks_contact_details" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contact_details_parent_id_idx" ON "_pages_v_blocks_contact_details" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_details_path_idx" ON "_pages_v_blocks_contact_details" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_appointment_order_idx" ON "_pages_v_blocks_appointment" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_appointment_parent_id_idx" ON "_pages_v_blocks_appointment" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_appointment_path_idx" ON "_pages_v_blocks_appointment" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_appointment_form_idx" ON "_pages_v_blocks_appointment" USING btree ("form_id");
  CREATE INDEX "_pages_v_version_breadcrumbs_order_idx" ON "_pages_v_version_breadcrumbs" USING btree ("_order");
  CREATE INDEX "_pages_v_version_breadcrumbs_parent_id_idx" ON "_pages_v_version_breadcrumbs" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_breadcrumbs_doc_idx" ON "_pages_v_version_breadcrumbs" USING btree ("doc_id");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v" USING btree ("version_slug");
  CREATE INDEX "_pages_v_version_version_path_idx" ON "_pages_v" USING btree ("version_path");
  CREATE INDEX "_pages_v_version_version_breadcrumb_parent_idx" ON "_pages_v" USING btree ("version_breadcrumb_parent_id");
  CREATE INDEX "_pages_v_version_version_parent_idx" ON "_pages_v" USING btree ("version_parent_id");
  CREATE INDEX "_pages_v_version_meta_version_meta_image_idx" ON "_pages_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE INDEX "_pages_v_autosave_idx" ON "_pages_v" USING btree ("autosave");
  CREATE INDEX "_pages_v_rels_order_idx" ON "_pages_v_rels" USING btree ("order");
  CREATE INDEX "_pages_v_rels_parent_idx" ON "_pages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_pages_v_rels_path_idx" ON "_pages_v_rels" USING btree ("path");
  CREATE INDEX "_pages_v_rels_pages_id_idx" ON "_pages_v_rels" USING btree ("pages_id");
  CREATE INDEX "_pages_v_rels_posts_id_idx" ON "_pages_v_rels" USING btree ("posts_id");
  CREATE INDEX "_pages_v_rels_projects_id_idx" ON "_pages_v_rels" USING btree ("projects_id");
  CREATE INDEX "_pages_v_rels_locations_id_idx" ON "_pages_v_rels" USING btree ("locations_id");
  CREATE INDEX "_pages_v_rels_products_id_idx" ON "_pages_v_rels" USING btree ("products_id");
  CREATE INDEX "_pages_v_rels_reviews_id_idx" ON "_pages_v_rels" USING btree ("reviews_id");
  CREATE INDEX "projects_blocks_hero_slides_links_order_idx" ON "projects_blocks_hero_slides_links" USING btree ("_order");
  CREATE INDEX "projects_blocks_hero_slides_links_parent_id_idx" ON "projects_blocks_hero_slides_links" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_hero_slides_order_idx" ON "projects_blocks_hero_slides" USING btree ("_order");
  CREATE INDEX "projects_blocks_hero_slides_parent_id_idx" ON "projects_blocks_hero_slides" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_hero_slides_image_idx" ON "projects_blocks_hero_slides" USING btree ("image_id");
  CREATE INDEX "projects_blocks_hero_order_idx" ON "projects_blocks_hero" USING btree ("_order");
  CREATE INDEX "projects_blocks_hero_parent_id_idx" ON "projects_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_hero_path_idx" ON "projects_blocks_hero" USING btree ("_path");
  CREATE INDEX "projects_blocks_page_header_links_order_idx" ON "projects_blocks_page_header_links" USING btree ("_order");
  CREATE INDEX "projects_blocks_page_header_links_parent_id_idx" ON "projects_blocks_page_header_links" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_page_header_cards_order_idx" ON "projects_blocks_page_header_cards" USING btree ("_order");
  CREATE INDEX "projects_blocks_page_header_cards_parent_id_idx" ON "projects_blocks_page_header_cards" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_page_header_cards_image_idx" ON "projects_blocks_page_header_cards" USING btree ("image_id");
  CREATE INDEX "projects_blocks_page_header_order_idx" ON "projects_blocks_page_header" USING btree ("_order");
  CREATE INDEX "projects_blocks_page_header_parent_id_idx" ON "projects_blocks_page_header" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_page_header_path_idx" ON "projects_blocks_page_header" USING btree ("_path");
  CREATE INDEX "projects_blocks_page_header_image_idx" ON "projects_blocks_page_header" USING btree ("image_id");
  CREATE INDEX "projects_blocks_text_block_order_idx" ON "projects_blocks_text_block" USING btree ("_order");
  CREATE INDEX "projects_blocks_text_block_parent_id_idx" ON "projects_blocks_text_block" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_text_block_path_idx" ON "projects_blocks_text_block" USING btree ("_path");
  CREATE INDEX "projects_blocks_columns_items_order_idx" ON "projects_blocks_columns_items" USING btree ("_order");
  CREATE INDEX "projects_blocks_columns_items_parent_id_idx" ON "projects_blocks_columns_items" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_columns_items_image_idx" ON "projects_blocks_columns_items" USING btree ("image_id");
  CREATE INDEX "projects_blocks_columns_order_idx" ON "projects_blocks_columns" USING btree ("_order");
  CREATE INDEX "projects_blocks_columns_parent_id_idx" ON "projects_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_columns_path_idx" ON "projects_blocks_columns" USING btree ("_path");
  CREATE INDEX "projects_blocks_display_image_order_idx" ON "projects_blocks_display_image" USING btree ("_order");
  CREATE INDEX "projects_blocks_display_image_parent_id_idx" ON "projects_blocks_display_image" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_display_image_path_idx" ON "projects_blocks_display_image" USING btree ("_path");
  CREATE INDEX "projects_blocks_display_image_image_idx" ON "projects_blocks_display_image" USING btree ("image_id");
  CREATE INDEX "projects_blocks_call_to_action_order_idx" ON "projects_blocks_call_to_action" USING btree ("_order");
  CREATE INDEX "projects_blocks_call_to_action_parent_id_idx" ON "projects_blocks_call_to_action" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_call_to_action_path_idx" ON "projects_blocks_call_to_action" USING btree ("_path");
  CREATE INDEX "projects_blocks_call_to_action_image_idx" ON "projects_blocks_call_to_action" USING btree ("image_id");
  CREATE INDEX "projects_blocks_carousel_slides_order_idx" ON "projects_blocks_carousel_slides" USING btree ("_order");
  CREATE INDEX "projects_blocks_carousel_slides_parent_id_idx" ON "projects_blocks_carousel_slides" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_carousel_slides_image_idx" ON "projects_blocks_carousel_slides" USING btree ("image_id");
  CREATE INDEX "projects_blocks_carousel_order_idx" ON "projects_blocks_carousel" USING btree ("_order");
  CREATE INDEX "projects_blocks_carousel_parent_id_idx" ON "projects_blocks_carousel" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_carousel_path_idx" ON "projects_blocks_carousel" USING btree ("_path");
  CREATE INDEX "projects_blocks_two_column_order_idx" ON "projects_blocks_two_column" USING btree ("_order");
  CREATE INDEX "projects_blocks_two_column_parent_id_idx" ON "projects_blocks_two_column" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_two_column_path_idx" ON "projects_blocks_two_column" USING btree ("_path");
  CREATE INDEX "projects_blocks_two_column_image_idx" ON "projects_blocks_two_column" USING btree ("image_id");
  CREATE INDEX "projects_blocks_two_column_repeater_items_order_idx" ON "projects_blocks_two_column_repeater_items" USING btree ("_order");
  CREATE INDEX "projects_blocks_two_column_repeater_items_parent_id_idx" ON "projects_blocks_two_column_repeater_items" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_two_column_repeater_items_image_idx" ON "projects_blocks_two_column_repeater_items" USING btree ("image_id");
  CREATE INDEX "projects_blocks_two_column_repeater_order_idx" ON "projects_blocks_two_column_repeater" USING btree ("_order");
  CREATE INDEX "projects_blocks_two_column_repeater_parent_id_idx" ON "projects_blocks_two_column_repeater" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_two_column_repeater_path_idx" ON "projects_blocks_two_column_repeater" USING btree ("_path");
  CREATE INDEX "projects_blocks_gallery_images_order_idx" ON "projects_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "projects_blocks_gallery_images_parent_id_idx" ON "projects_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_gallery_images_image_idx" ON "projects_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "projects_blocks_gallery_order_idx" ON "projects_blocks_gallery" USING btree ("_order");
  CREATE INDEX "projects_blocks_gallery_parent_id_idx" ON "projects_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_gallery_path_idx" ON "projects_blocks_gallery" USING btree ("_path");
  CREATE INDEX "projects_blocks_info_block_items_order_idx" ON "projects_blocks_info_block_items" USING btree ("_order");
  CREATE INDEX "projects_blocks_info_block_items_parent_id_idx" ON "projects_blocks_info_block_items" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_info_block_order_idx" ON "projects_blocks_info_block" USING btree ("_order");
  CREATE INDEX "projects_blocks_info_block_parent_id_idx" ON "projects_blocks_info_block" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_info_block_path_idx" ON "projects_blocks_info_block" USING btree ("_path");
  CREATE INDEX "projects_blocks_reviews_order_idx" ON "projects_blocks_reviews" USING btree ("_order");
  CREATE INDEX "projects_blocks_reviews_parent_id_idx" ON "projects_blocks_reviews" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_reviews_path_idx" ON "projects_blocks_reviews" USING btree ("_path");
  CREATE INDEX "projects_blocks_faqs_questions_order_idx" ON "projects_blocks_faqs_questions" USING btree ("_order");
  CREATE INDEX "projects_blocks_faqs_questions_parent_id_idx" ON "projects_blocks_faqs_questions" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_faqs_order_idx" ON "projects_blocks_faqs" USING btree ("_order");
  CREATE INDEX "projects_blocks_faqs_parent_id_idx" ON "projects_blocks_faqs" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_faqs_path_idx" ON "projects_blocks_faqs" USING btree ("_path");
  CREATE INDEX "projects_blocks_form_block_order_idx" ON "projects_blocks_form_block" USING btree ("_order");
  CREATE INDEX "projects_blocks_form_block_parent_id_idx" ON "projects_blocks_form_block" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_form_block_path_idx" ON "projects_blocks_form_block" USING btree ("_path");
  CREATE INDEX "projects_blocks_form_block_form_idx" ON "projects_blocks_form_block" USING btree ("form_id");
  CREATE INDEX "projects_blocks_location_showroom_order_idx" ON "projects_blocks_location_showroom" USING btree ("_order");
  CREATE INDEX "projects_blocks_location_showroom_parent_id_idx" ON "projects_blocks_location_showroom" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_location_showroom_path_idx" ON "projects_blocks_location_showroom" USING btree ("_path");
  CREATE INDEX "projects_blocks_location_showroom_image_idx" ON "projects_blocks_location_showroom" USING btree ("image_id");
  CREATE INDEX "projects_blocks_map_order_idx" ON "projects_blocks_map" USING btree ("_order");
  CREATE INDEX "projects_blocks_map_parent_id_idx" ON "projects_blocks_map" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_map_path_idx" ON "projects_blocks_map" USING btree ("_path");
  CREATE INDEX "projects_blocks_video_order_idx" ON "projects_blocks_video" USING btree ("_order");
  CREATE INDEX "projects_blocks_video_parent_id_idx" ON "projects_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_video_path_idx" ON "projects_blocks_video" USING btree ("_path");
  CREATE INDEX "projects_blocks_video_video_file_idx" ON "projects_blocks_video" USING btree ("video_file_id");
  CREATE INDEX "projects_blocks_link_list_links_order_idx" ON "projects_blocks_link_list_links" USING btree ("_order");
  CREATE INDEX "projects_blocks_link_list_links_parent_id_idx" ON "projects_blocks_link_list_links" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_link_list_order_idx" ON "projects_blocks_link_list" USING btree ("_order");
  CREATE INDEX "projects_blocks_link_list_parent_id_idx" ON "projects_blocks_link_list" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_link_list_path_idx" ON "projects_blocks_link_list" USING btree ("_path");
  CREATE INDEX "projects_blocks_contact_form_order_idx" ON "projects_blocks_contact_form" USING btree ("_order");
  CREATE INDEX "projects_blocks_contact_form_parent_id_idx" ON "projects_blocks_contact_form" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_contact_form_path_idx" ON "projects_blocks_contact_form" USING btree ("_path");
  CREATE INDEX "projects_blocks_contact_form_form_idx" ON "projects_blocks_contact_form" USING btree ("form_id");
  CREATE INDEX "projects_blocks_contact_details_order_idx" ON "projects_blocks_contact_details" USING btree ("_order");
  CREATE INDEX "projects_blocks_contact_details_parent_id_idx" ON "projects_blocks_contact_details" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_contact_details_path_idx" ON "projects_blocks_contact_details" USING btree ("_path");
  CREATE INDEX "projects_blocks_appointment_order_idx" ON "projects_blocks_appointment" USING btree ("_order");
  CREATE INDEX "projects_blocks_appointment_parent_id_idx" ON "projects_blocks_appointment" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_appointment_path_idx" ON "projects_blocks_appointment" USING btree ("_path");
  CREATE INDEX "projects_blocks_appointment_form_idx" ON "projects_blocks_appointment" USING btree ("form_id");
  CREATE UNIQUE INDEX "projects_slug_idx" ON "projects" USING btree ("slug");
  CREATE INDEX "projects_meta_meta_image_idx" ON "projects" USING btree ("meta_image_id");
  CREATE INDEX "projects_updated_at_idx" ON "projects" USING btree ("updated_at");
  CREATE INDEX "projects_created_at_idx" ON "projects" USING btree ("created_at");
  CREATE INDEX "projects__status_idx" ON "projects" USING btree ("_status");
  CREATE INDEX "projects_rels_order_idx" ON "projects_rels" USING btree ("order");
  CREATE INDEX "projects_rels_parent_idx" ON "projects_rels" USING btree ("parent_id");
  CREATE INDEX "projects_rels_path_idx" ON "projects_rels" USING btree ("path");
  CREATE INDEX "projects_rels_pages_id_idx" ON "projects_rels" USING btree ("pages_id");
  CREATE INDEX "projects_rels_posts_id_idx" ON "projects_rels" USING btree ("posts_id");
  CREATE INDEX "projects_rels_projects_id_idx" ON "projects_rels" USING btree ("projects_id");
  CREATE INDEX "projects_rels_locations_id_idx" ON "projects_rels" USING btree ("locations_id");
  CREATE INDEX "projects_rels_products_id_idx" ON "projects_rels" USING btree ("products_id");
  CREATE INDEX "projects_rels_reviews_id_idx" ON "projects_rels" USING btree ("reviews_id");
  CREATE INDEX "_projects_v_blocks_hero_slides_links_order_idx" ON "_projects_v_blocks_hero_slides_links" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_hero_slides_links_parent_id_idx" ON "_projects_v_blocks_hero_slides_links" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_hero_slides_order_idx" ON "_projects_v_blocks_hero_slides" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_hero_slides_parent_id_idx" ON "_projects_v_blocks_hero_slides" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_hero_slides_image_idx" ON "_projects_v_blocks_hero_slides" USING btree ("image_id");
  CREATE INDEX "_projects_v_blocks_hero_order_idx" ON "_projects_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_hero_parent_id_idx" ON "_projects_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_hero_path_idx" ON "_projects_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_page_header_links_order_idx" ON "_projects_v_blocks_page_header_links" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_page_header_links_parent_id_idx" ON "_projects_v_blocks_page_header_links" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_page_header_cards_order_idx" ON "_projects_v_blocks_page_header_cards" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_page_header_cards_parent_id_idx" ON "_projects_v_blocks_page_header_cards" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_page_header_cards_image_idx" ON "_projects_v_blocks_page_header_cards" USING btree ("image_id");
  CREATE INDEX "_projects_v_blocks_page_header_order_idx" ON "_projects_v_blocks_page_header" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_page_header_parent_id_idx" ON "_projects_v_blocks_page_header" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_page_header_path_idx" ON "_projects_v_blocks_page_header" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_page_header_image_idx" ON "_projects_v_blocks_page_header" USING btree ("image_id");
  CREATE INDEX "_projects_v_blocks_text_block_order_idx" ON "_projects_v_blocks_text_block" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_text_block_parent_id_idx" ON "_projects_v_blocks_text_block" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_text_block_path_idx" ON "_projects_v_blocks_text_block" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_columns_items_order_idx" ON "_projects_v_blocks_columns_items" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_columns_items_parent_id_idx" ON "_projects_v_blocks_columns_items" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_columns_items_image_idx" ON "_projects_v_blocks_columns_items" USING btree ("image_id");
  CREATE INDEX "_projects_v_blocks_columns_order_idx" ON "_projects_v_blocks_columns" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_columns_parent_id_idx" ON "_projects_v_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_columns_path_idx" ON "_projects_v_blocks_columns" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_display_image_order_idx" ON "_projects_v_blocks_display_image" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_display_image_parent_id_idx" ON "_projects_v_blocks_display_image" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_display_image_path_idx" ON "_projects_v_blocks_display_image" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_display_image_image_idx" ON "_projects_v_blocks_display_image" USING btree ("image_id");
  CREATE INDEX "_projects_v_blocks_call_to_action_order_idx" ON "_projects_v_blocks_call_to_action" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_call_to_action_parent_id_idx" ON "_projects_v_blocks_call_to_action" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_call_to_action_path_idx" ON "_projects_v_blocks_call_to_action" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_call_to_action_image_idx" ON "_projects_v_blocks_call_to_action" USING btree ("image_id");
  CREATE INDEX "_projects_v_blocks_carousel_slides_order_idx" ON "_projects_v_blocks_carousel_slides" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_carousel_slides_parent_id_idx" ON "_projects_v_blocks_carousel_slides" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_carousel_slides_image_idx" ON "_projects_v_blocks_carousel_slides" USING btree ("image_id");
  CREATE INDEX "_projects_v_blocks_carousel_order_idx" ON "_projects_v_blocks_carousel" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_carousel_parent_id_idx" ON "_projects_v_blocks_carousel" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_carousel_path_idx" ON "_projects_v_blocks_carousel" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_two_column_order_idx" ON "_projects_v_blocks_two_column" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_two_column_parent_id_idx" ON "_projects_v_blocks_two_column" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_two_column_path_idx" ON "_projects_v_blocks_two_column" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_two_column_image_idx" ON "_projects_v_blocks_two_column" USING btree ("image_id");
  CREATE INDEX "_projects_v_blocks_two_column_repeater_items_order_idx" ON "_projects_v_blocks_two_column_repeater_items" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_two_column_repeater_items_parent_id_idx" ON "_projects_v_blocks_two_column_repeater_items" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_two_column_repeater_items_image_idx" ON "_projects_v_blocks_two_column_repeater_items" USING btree ("image_id");
  CREATE INDEX "_projects_v_blocks_two_column_repeater_order_idx" ON "_projects_v_blocks_two_column_repeater" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_two_column_repeater_parent_id_idx" ON "_projects_v_blocks_two_column_repeater" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_two_column_repeater_path_idx" ON "_projects_v_blocks_two_column_repeater" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_gallery_images_order_idx" ON "_projects_v_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_gallery_images_parent_id_idx" ON "_projects_v_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_gallery_images_image_idx" ON "_projects_v_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "_projects_v_blocks_gallery_order_idx" ON "_projects_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_gallery_parent_id_idx" ON "_projects_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_gallery_path_idx" ON "_projects_v_blocks_gallery" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_info_block_items_order_idx" ON "_projects_v_blocks_info_block_items" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_info_block_items_parent_id_idx" ON "_projects_v_blocks_info_block_items" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_info_block_order_idx" ON "_projects_v_blocks_info_block" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_info_block_parent_id_idx" ON "_projects_v_blocks_info_block" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_info_block_path_idx" ON "_projects_v_blocks_info_block" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_reviews_order_idx" ON "_projects_v_blocks_reviews" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_reviews_parent_id_idx" ON "_projects_v_blocks_reviews" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_reviews_path_idx" ON "_projects_v_blocks_reviews" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_faqs_questions_order_idx" ON "_projects_v_blocks_faqs_questions" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_faqs_questions_parent_id_idx" ON "_projects_v_blocks_faqs_questions" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_faqs_order_idx" ON "_projects_v_blocks_faqs" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_faqs_parent_id_idx" ON "_projects_v_blocks_faqs" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_faqs_path_idx" ON "_projects_v_blocks_faqs" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_form_block_order_idx" ON "_projects_v_blocks_form_block" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_form_block_parent_id_idx" ON "_projects_v_blocks_form_block" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_form_block_path_idx" ON "_projects_v_blocks_form_block" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_form_block_form_idx" ON "_projects_v_blocks_form_block" USING btree ("form_id");
  CREATE INDEX "_projects_v_blocks_location_showroom_order_idx" ON "_projects_v_blocks_location_showroom" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_location_showroom_parent_id_idx" ON "_projects_v_blocks_location_showroom" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_location_showroom_path_idx" ON "_projects_v_blocks_location_showroom" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_location_showroom_image_idx" ON "_projects_v_blocks_location_showroom" USING btree ("image_id");
  CREATE INDEX "_projects_v_blocks_map_order_idx" ON "_projects_v_blocks_map" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_map_parent_id_idx" ON "_projects_v_blocks_map" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_map_path_idx" ON "_projects_v_blocks_map" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_video_order_idx" ON "_projects_v_blocks_video" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_video_parent_id_idx" ON "_projects_v_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_video_path_idx" ON "_projects_v_blocks_video" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_video_video_file_idx" ON "_projects_v_blocks_video" USING btree ("video_file_id");
  CREATE INDEX "_projects_v_blocks_link_list_links_order_idx" ON "_projects_v_blocks_link_list_links" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_link_list_links_parent_id_idx" ON "_projects_v_blocks_link_list_links" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_link_list_order_idx" ON "_projects_v_blocks_link_list" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_link_list_parent_id_idx" ON "_projects_v_blocks_link_list" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_link_list_path_idx" ON "_projects_v_blocks_link_list" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_contact_form_order_idx" ON "_projects_v_blocks_contact_form" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_contact_form_parent_id_idx" ON "_projects_v_blocks_contact_form" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_contact_form_path_idx" ON "_projects_v_blocks_contact_form" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_contact_form_form_idx" ON "_projects_v_blocks_contact_form" USING btree ("form_id");
  CREATE INDEX "_projects_v_blocks_contact_details_order_idx" ON "_projects_v_blocks_contact_details" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_contact_details_parent_id_idx" ON "_projects_v_blocks_contact_details" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_contact_details_path_idx" ON "_projects_v_blocks_contact_details" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_appointment_order_idx" ON "_projects_v_blocks_appointment" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_appointment_parent_id_idx" ON "_projects_v_blocks_appointment" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_appointment_path_idx" ON "_projects_v_blocks_appointment" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_appointment_form_idx" ON "_projects_v_blocks_appointment" USING btree ("form_id");
  CREATE INDEX "_projects_v_parent_idx" ON "_projects_v" USING btree ("parent_id");
  CREATE INDEX "_projects_v_version_version_slug_idx" ON "_projects_v" USING btree ("version_slug");
  CREATE INDEX "_projects_v_version_meta_version_meta_image_idx" ON "_projects_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_projects_v_version_version_updated_at_idx" ON "_projects_v" USING btree ("version_updated_at");
  CREATE INDEX "_projects_v_version_version_created_at_idx" ON "_projects_v" USING btree ("version_created_at");
  CREATE INDEX "_projects_v_version_version__status_idx" ON "_projects_v" USING btree ("version__status");
  CREATE INDEX "_projects_v_created_at_idx" ON "_projects_v" USING btree ("created_at");
  CREATE INDEX "_projects_v_updated_at_idx" ON "_projects_v" USING btree ("updated_at");
  CREATE INDEX "_projects_v_latest_idx" ON "_projects_v" USING btree ("latest");
  CREATE INDEX "_projects_v_autosave_idx" ON "_projects_v" USING btree ("autosave");
  CREATE INDEX "_projects_v_rels_order_idx" ON "_projects_v_rels" USING btree ("order");
  CREATE INDEX "_projects_v_rels_parent_idx" ON "_projects_v_rels" USING btree ("parent_id");
  CREATE INDEX "_projects_v_rels_path_idx" ON "_projects_v_rels" USING btree ("path");
  CREATE INDEX "_projects_v_rels_pages_id_idx" ON "_projects_v_rels" USING btree ("pages_id");
  CREATE INDEX "_projects_v_rels_posts_id_idx" ON "_projects_v_rels" USING btree ("posts_id");
  CREATE INDEX "_projects_v_rels_projects_id_idx" ON "_projects_v_rels" USING btree ("projects_id");
  CREATE INDEX "_projects_v_rels_locations_id_idx" ON "_projects_v_rels" USING btree ("locations_id");
  CREATE INDEX "_projects_v_rels_products_id_idx" ON "_projects_v_rels" USING btree ("products_id");
  CREATE INDEX "_projects_v_rels_reviews_id_idx" ON "_projects_v_rels" USING btree ("reviews_id");
  CREATE INDEX "locations_blocks_hero_slides_links_order_idx" ON "locations_blocks_hero_slides_links" USING btree ("_order");
  CREATE INDEX "locations_blocks_hero_slides_links_parent_id_idx" ON "locations_blocks_hero_slides_links" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_hero_slides_order_idx" ON "locations_blocks_hero_slides" USING btree ("_order");
  CREATE INDEX "locations_blocks_hero_slides_parent_id_idx" ON "locations_blocks_hero_slides" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_hero_slides_image_idx" ON "locations_blocks_hero_slides" USING btree ("image_id");
  CREATE INDEX "locations_blocks_hero_order_idx" ON "locations_blocks_hero" USING btree ("_order");
  CREATE INDEX "locations_blocks_hero_parent_id_idx" ON "locations_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_hero_path_idx" ON "locations_blocks_hero" USING btree ("_path");
  CREATE INDEX "locations_blocks_page_header_links_order_idx" ON "locations_blocks_page_header_links" USING btree ("_order");
  CREATE INDEX "locations_blocks_page_header_links_parent_id_idx" ON "locations_blocks_page_header_links" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_page_header_cards_order_idx" ON "locations_blocks_page_header_cards" USING btree ("_order");
  CREATE INDEX "locations_blocks_page_header_cards_parent_id_idx" ON "locations_blocks_page_header_cards" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_page_header_cards_image_idx" ON "locations_blocks_page_header_cards" USING btree ("image_id");
  CREATE INDEX "locations_blocks_page_header_order_idx" ON "locations_blocks_page_header" USING btree ("_order");
  CREATE INDEX "locations_blocks_page_header_parent_id_idx" ON "locations_blocks_page_header" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_page_header_path_idx" ON "locations_blocks_page_header" USING btree ("_path");
  CREATE INDEX "locations_blocks_page_header_image_idx" ON "locations_blocks_page_header" USING btree ("image_id");
  CREATE INDEX "locations_blocks_text_block_order_idx" ON "locations_blocks_text_block" USING btree ("_order");
  CREATE INDEX "locations_blocks_text_block_parent_id_idx" ON "locations_blocks_text_block" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_text_block_path_idx" ON "locations_blocks_text_block" USING btree ("_path");
  CREATE INDEX "locations_blocks_columns_items_order_idx" ON "locations_blocks_columns_items" USING btree ("_order");
  CREATE INDEX "locations_blocks_columns_items_parent_id_idx" ON "locations_blocks_columns_items" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_columns_items_image_idx" ON "locations_blocks_columns_items" USING btree ("image_id");
  CREATE INDEX "locations_blocks_columns_order_idx" ON "locations_blocks_columns" USING btree ("_order");
  CREATE INDEX "locations_blocks_columns_parent_id_idx" ON "locations_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_columns_path_idx" ON "locations_blocks_columns" USING btree ("_path");
  CREATE INDEX "locations_blocks_display_image_order_idx" ON "locations_blocks_display_image" USING btree ("_order");
  CREATE INDEX "locations_blocks_display_image_parent_id_idx" ON "locations_blocks_display_image" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_display_image_path_idx" ON "locations_blocks_display_image" USING btree ("_path");
  CREATE INDEX "locations_blocks_display_image_image_idx" ON "locations_blocks_display_image" USING btree ("image_id");
  CREATE INDEX "locations_blocks_call_to_action_order_idx" ON "locations_blocks_call_to_action" USING btree ("_order");
  CREATE INDEX "locations_blocks_call_to_action_parent_id_idx" ON "locations_blocks_call_to_action" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_call_to_action_path_idx" ON "locations_blocks_call_to_action" USING btree ("_path");
  CREATE INDEX "locations_blocks_call_to_action_image_idx" ON "locations_blocks_call_to_action" USING btree ("image_id");
  CREATE INDEX "locations_blocks_carousel_slides_order_idx" ON "locations_blocks_carousel_slides" USING btree ("_order");
  CREATE INDEX "locations_blocks_carousel_slides_parent_id_idx" ON "locations_blocks_carousel_slides" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_carousel_slides_image_idx" ON "locations_blocks_carousel_slides" USING btree ("image_id");
  CREATE INDEX "locations_blocks_carousel_order_idx" ON "locations_blocks_carousel" USING btree ("_order");
  CREATE INDEX "locations_blocks_carousel_parent_id_idx" ON "locations_blocks_carousel" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_carousel_path_idx" ON "locations_blocks_carousel" USING btree ("_path");
  CREATE INDEX "locations_blocks_two_column_order_idx" ON "locations_blocks_two_column" USING btree ("_order");
  CREATE INDEX "locations_blocks_two_column_parent_id_idx" ON "locations_blocks_two_column" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_two_column_path_idx" ON "locations_blocks_two_column" USING btree ("_path");
  CREATE INDEX "locations_blocks_two_column_image_idx" ON "locations_blocks_two_column" USING btree ("image_id");
  CREATE INDEX "locations_blocks_two_column_repeater_items_order_idx" ON "locations_blocks_two_column_repeater_items" USING btree ("_order");
  CREATE INDEX "locations_blocks_two_column_repeater_items_parent_id_idx" ON "locations_blocks_two_column_repeater_items" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_two_column_repeater_items_image_idx" ON "locations_blocks_two_column_repeater_items" USING btree ("image_id");
  CREATE INDEX "locations_blocks_two_column_repeater_order_idx" ON "locations_blocks_two_column_repeater" USING btree ("_order");
  CREATE INDEX "locations_blocks_two_column_repeater_parent_id_idx" ON "locations_blocks_two_column_repeater" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_two_column_repeater_path_idx" ON "locations_blocks_two_column_repeater" USING btree ("_path");
  CREATE INDEX "locations_blocks_gallery_images_order_idx" ON "locations_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "locations_blocks_gallery_images_parent_id_idx" ON "locations_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_gallery_images_image_idx" ON "locations_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "locations_blocks_gallery_order_idx" ON "locations_blocks_gallery" USING btree ("_order");
  CREATE INDEX "locations_blocks_gallery_parent_id_idx" ON "locations_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_gallery_path_idx" ON "locations_blocks_gallery" USING btree ("_path");
  CREATE INDEX "locations_blocks_info_block_items_order_idx" ON "locations_blocks_info_block_items" USING btree ("_order");
  CREATE INDEX "locations_blocks_info_block_items_parent_id_idx" ON "locations_blocks_info_block_items" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_info_block_order_idx" ON "locations_blocks_info_block" USING btree ("_order");
  CREATE INDEX "locations_blocks_info_block_parent_id_idx" ON "locations_blocks_info_block" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_info_block_path_idx" ON "locations_blocks_info_block" USING btree ("_path");
  CREATE INDEX "locations_blocks_reviews_order_idx" ON "locations_blocks_reviews" USING btree ("_order");
  CREATE INDEX "locations_blocks_reviews_parent_id_idx" ON "locations_blocks_reviews" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_reviews_path_idx" ON "locations_blocks_reviews" USING btree ("_path");
  CREATE INDEX "locations_blocks_faqs_questions_order_idx" ON "locations_blocks_faqs_questions" USING btree ("_order");
  CREATE INDEX "locations_blocks_faqs_questions_parent_id_idx" ON "locations_blocks_faqs_questions" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_faqs_order_idx" ON "locations_blocks_faqs" USING btree ("_order");
  CREATE INDEX "locations_blocks_faqs_parent_id_idx" ON "locations_blocks_faqs" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_faqs_path_idx" ON "locations_blocks_faqs" USING btree ("_path");
  CREATE INDEX "locations_blocks_form_block_order_idx" ON "locations_blocks_form_block" USING btree ("_order");
  CREATE INDEX "locations_blocks_form_block_parent_id_idx" ON "locations_blocks_form_block" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_form_block_path_idx" ON "locations_blocks_form_block" USING btree ("_path");
  CREATE INDEX "locations_blocks_form_block_form_idx" ON "locations_blocks_form_block" USING btree ("form_id");
  CREATE INDEX "locations_blocks_location_showroom_order_idx" ON "locations_blocks_location_showroom" USING btree ("_order");
  CREATE INDEX "locations_blocks_location_showroom_parent_id_idx" ON "locations_blocks_location_showroom" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_location_showroom_path_idx" ON "locations_blocks_location_showroom" USING btree ("_path");
  CREATE INDEX "locations_blocks_location_showroom_image_idx" ON "locations_blocks_location_showroom" USING btree ("image_id");
  CREATE INDEX "locations_blocks_map_order_idx" ON "locations_blocks_map" USING btree ("_order");
  CREATE INDEX "locations_blocks_map_parent_id_idx" ON "locations_blocks_map" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_map_path_idx" ON "locations_blocks_map" USING btree ("_path");
  CREATE INDEX "locations_blocks_video_order_idx" ON "locations_blocks_video" USING btree ("_order");
  CREATE INDEX "locations_blocks_video_parent_id_idx" ON "locations_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_video_path_idx" ON "locations_blocks_video" USING btree ("_path");
  CREATE INDEX "locations_blocks_video_video_file_idx" ON "locations_blocks_video" USING btree ("video_file_id");
  CREATE INDEX "locations_blocks_link_list_links_order_idx" ON "locations_blocks_link_list_links" USING btree ("_order");
  CREATE INDEX "locations_blocks_link_list_links_parent_id_idx" ON "locations_blocks_link_list_links" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_link_list_order_idx" ON "locations_blocks_link_list" USING btree ("_order");
  CREATE INDEX "locations_blocks_link_list_parent_id_idx" ON "locations_blocks_link_list" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_link_list_path_idx" ON "locations_blocks_link_list" USING btree ("_path");
  CREATE INDEX "locations_blocks_contact_form_order_idx" ON "locations_blocks_contact_form" USING btree ("_order");
  CREATE INDEX "locations_blocks_contact_form_parent_id_idx" ON "locations_blocks_contact_form" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_contact_form_path_idx" ON "locations_blocks_contact_form" USING btree ("_path");
  CREATE INDEX "locations_blocks_contact_form_form_idx" ON "locations_blocks_contact_form" USING btree ("form_id");
  CREATE INDEX "locations_blocks_contact_details_order_idx" ON "locations_blocks_contact_details" USING btree ("_order");
  CREATE INDEX "locations_blocks_contact_details_parent_id_idx" ON "locations_blocks_contact_details" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_contact_details_path_idx" ON "locations_blocks_contact_details" USING btree ("_path");
  CREATE INDEX "locations_blocks_appointment_order_idx" ON "locations_blocks_appointment" USING btree ("_order");
  CREATE INDEX "locations_blocks_appointment_parent_id_idx" ON "locations_blocks_appointment" USING btree ("_parent_id");
  CREATE INDEX "locations_blocks_appointment_path_idx" ON "locations_blocks_appointment" USING btree ("_path");
  CREATE INDEX "locations_blocks_appointment_form_idx" ON "locations_blocks_appointment" USING btree ("form_id");
  CREATE UNIQUE INDEX "locations_slug_idx" ON "locations" USING btree ("slug");
  CREATE INDEX "locations_meta_meta_image_idx" ON "locations" USING btree ("meta_image_id");
  CREATE INDEX "locations_updated_at_idx" ON "locations" USING btree ("updated_at");
  CREATE INDEX "locations_created_at_idx" ON "locations" USING btree ("created_at");
  CREATE INDEX "locations__status_idx" ON "locations" USING btree ("_status");
  CREATE INDEX "locations_rels_order_idx" ON "locations_rels" USING btree ("order");
  CREATE INDEX "locations_rels_parent_idx" ON "locations_rels" USING btree ("parent_id");
  CREATE INDEX "locations_rels_path_idx" ON "locations_rels" USING btree ("path");
  CREATE INDEX "locations_rels_pages_id_idx" ON "locations_rels" USING btree ("pages_id");
  CREATE INDEX "locations_rels_posts_id_idx" ON "locations_rels" USING btree ("posts_id");
  CREATE INDEX "locations_rels_projects_id_idx" ON "locations_rels" USING btree ("projects_id");
  CREATE INDEX "locations_rels_locations_id_idx" ON "locations_rels" USING btree ("locations_id");
  CREATE INDEX "locations_rels_products_id_idx" ON "locations_rels" USING btree ("products_id");
  CREATE INDEX "locations_rels_reviews_id_idx" ON "locations_rels" USING btree ("reviews_id");
  CREATE INDEX "_locations_v_blocks_hero_slides_links_order_idx" ON "_locations_v_blocks_hero_slides_links" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_hero_slides_links_parent_id_idx" ON "_locations_v_blocks_hero_slides_links" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_hero_slides_order_idx" ON "_locations_v_blocks_hero_slides" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_hero_slides_parent_id_idx" ON "_locations_v_blocks_hero_slides" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_hero_slides_image_idx" ON "_locations_v_blocks_hero_slides" USING btree ("image_id");
  CREATE INDEX "_locations_v_blocks_hero_order_idx" ON "_locations_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_hero_parent_id_idx" ON "_locations_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_hero_path_idx" ON "_locations_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_page_header_links_order_idx" ON "_locations_v_blocks_page_header_links" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_page_header_links_parent_id_idx" ON "_locations_v_blocks_page_header_links" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_page_header_cards_order_idx" ON "_locations_v_blocks_page_header_cards" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_page_header_cards_parent_id_idx" ON "_locations_v_blocks_page_header_cards" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_page_header_cards_image_idx" ON "_locations_v_blocks_page_header_cards" USING btree ("image_id");
  CREATE INDEX "_locations_v_blocks_page_header_order_idx" ON "_locations_v_blocks_page_header" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_page_header_parent_id_idx" ON "_locations_v_blocks_page_header" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_page_header_path_idx" ON "_locations_v_blocks_page_header" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_page_header_image_idx" ON "_locations_v_blocks_page_header" USING btree ("image_id");
  CREATE INDEX "_locations_v_blocks_text_block_order_idx" ON "_locations_v_blocks_text_block" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_text_block_parent_id_idx" ON "_locations_v_blocks_text_block" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_text_block_path_idx" ON "_locations_v_blocks_text_block" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_columns_items_order_idx" ON "_locations_v_blocks_columns_items" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_columns_items_parent_id_idx" ON "_locations_v_blocks_columns_items" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_columns_items_image_idx" ON "_locations_v_blocks_columns_items" USING btree ("image_id");
  CREATE INDEX "_locations_v_blocks_columns_order_idx" ON "_locations_v_blocks_columns" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_columns_parent_id_idx" ON "_locations_v_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_columns_path_idx" ON "_locations_v_blocks_columns" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_display_image_order_idx" ON "_locations_v_blocks_display_image" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_display_image_parent_id_idx" ON "_locations_v_blocks_display_image" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_display_image_path_idx" ON "_locations_v_blocks_display_image" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_display_image_image_idx" ON "_locations_v_blocks_display_image" USING btree ("image_id");
  CREATE INDEX "_locations_v_blocks_call_to_action_order_idx" ON "_locations_v_blocks_call_to_action" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_call_to_action_parent_id_idx" ON "_locations_v_blocks_call_to_action" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_call_to_action_path_idx" ON "_locations_v_blocks_call_to_action" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_call_to_action_image_idx" ON "_locations_v_blocks_call_to_action" USING btree ("image_id");
  CREATE INDEX "_locations_v_blocks_carousel_slides_order_idx" ON "_locations_v_blocks_carousel_slides" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_carousel_slides_parent_id_idx" ON "_locations_v_blocks_carousel_slides" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_carousel_slides_image_idx" ON "_locations_v_blocks_carousel_slides" USING btree ("image_id");
  CREATE INDEX "_locations_v_blocks_carousel_order_idx" ON "_locations_v_blocks_carousel" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_carousel_parent_id_idx" ON "_locations_v_blocks_carousel" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_carousel_path_idx" ON "_locations_v_blocks_carousel" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_two_column_order_idx" ON "_locations_v_blocks_two_column" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_two_column_parent_id_idx" ON "_locations_v_blocks_two_column" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_two_column_path_idx" ON "_locations_v_blocks_two_column" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_two_column_image_idx" ON "_locations_v_blocks_two_column" USING btree ("image_id");
  CREATE INDEX "_locations_v_blocks_two_column_repeater_items_order_idx" ON "_locations_v_blocks_two_column_repeater_items" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_two_column_repeater_items_parent_id_idx" ON "_locations_v_blocks_two_column_repeater_items" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_two_column_repeater_items_image_idx" ON "_locations_v_blocks_two_column_repeater_items" USING btree ("image_id");
  CREATE INDEX "_locations_v_blocks_two_column_repeater_order_idx" ON "_locations_v_blocks_two_column_repeater" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_two_column_repeater_parent_id_idx" ON "_locations_v_blocks_two_column_repeater" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_two_column_repeater_path_idx" ON "_locations_v_blocks_two_column_repeater" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_gallery_images_order_idx" ON "_locations_v_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_gallery_images_parent_id_idx" ON "_locations_v_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_gallery_images_image_idx" ON "_locations_v_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "_locations_v_blocks_gallery_order_idx" ON "_locations_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_gallery_parent_id_idx" ON "_locations_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_gallery_path_idx" ON "_locations_v_blocks_gallery" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_info_block_items_order_idx" ON "_locations_v_blocks_info_block_items" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_info_block_items_parent_id_idx" ON "_locations_v_blocks_info_block_items" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_info_block_order_idx" ON "_locations_v_blocks_info_block" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_info_block_parent_id_idx" ON "_locations_v_blocks_info_block" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_info_block_path_idx" ON "_locations_v_blocks_info_block" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_reviews_order_idx" ON "_locations_v_blocks_reviews" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_reviews_parent_id_idx" ON "_locations_v_blocks_reviews" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_reviews_path_idx" ON "_locations_v_blocks_reviews" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_faqs_questions_order_idx" ON "_locations_v_blocks_faqs_questions" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_faqs_questions_parent_id_idx" ON "_locations_v_blocks_faqs_questions" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_faqs_order_idx" ON "_locations_v_blocks_faqs" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_faqs_parent_id_idx" ON "_locations_v_blocks_faqs" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_faqs_path_idx" ON "_locations_v_blocks_faqs" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_form_block_order_idx" ON "_locations_v_blocks_form_block" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_form_block_parent_id_idx" ON "_locations_v_blocks_form_block" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_form_block_path_idx" ON "_locations_v_blocks_form_block" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_form_block_form_idx" ON "_locations_v_blocks_form_block" USING btree ("form_id");
  CREATE INDEX "_locations_v_blocks_location_showroom_order_idx" ON "_locations_v_blocks_location_showroom" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_location_showroom_parent_id_idx" ON "_locations_v_blocks_location_showroom" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_location_showroom_path_idx" ON "_locations_v_blocks_location_showroom" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_location_showroom_image_idx" ON "_locations_v_blocks_location_showroom" USING btree ("image_id");
  CREATE INDEX "_locations_v_blocks_map_order_idx" ON "_locations_v_blocks_map" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_map_parent_id_idx" ON "_locations_v_blocks_map" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_map_path_idx" ON "_locations_v_blocks_map" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_video_order_idx" ON "_locations_v_blocks_video" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_video_parent_id_idx" ON "_locations_v_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_video_path_idx" ON "_locations_v_blocks_video" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_video_video_file_idx" ON "_locations_v_blocks_video" USING btree ("video_file_id");
  CREATE INDEX "_locations_v_blocks_link_list_links_order_idx" ON "_locations_v_blocks_link_list_links" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_link_list_links_parent_id_idx" ON "_locations_v_blocks_link_list_links" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_link_list_order_idx" ON "_locations_v_blocks_link_list" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_link_list_parent_id_idx" ON "_locations_v_blocks_link_list" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_link_list_path_idx" ON "_locations_v_blocks_link_list" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_contact_form_order_idx" ON "_locations_v_blocks_contact_form" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_contact_form_parent_id_idx" ON "_locations_v_blocks_contact_form" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_contact_form_path_idx" ON "_locations_v_blocks_contact_form" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_contact_form_form_idx" ON "_locations_v_blocks_contact_form" USING btree ("form_id");
  CREATE INDEX "_locations_v_blocks_contact_details_order_idx" ON "_locations_v_blocks_contact_details" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_contact_details_parent_id_idx" ON "_locations_v_blocks_contact_details" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_contact_details_path_idx" ON "_locations_v_blocks_contact_details" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_appointment_order_idx" ON "_locations_v_blocks_appointment" USING btree ("_order");
  CREATE INDEX "_locations_v_blocks_appointment_parent_id_idx" ON "_locations_v_blocks_appointment" USING btree ("_parent_id");
  CREATE INDEX "_locations_v_blocks_appointment_path_idx" ON "_locations_v_blocks_appointment" USING btree ("_path");
  CREATE INDEX "_locations_v_blocks_appointment_form_idx" ON "_locations_v_blocks_appointment" USING btree ("form_id");
  CREATE INDEX "_locations_v_parent_idx" ON "_locations_v" USING btree ("parent_id");
  CREATE INDEX "_locations_v_version_version_slug_idx" ON "_locations_v" USING btree ("version_slug");
  CREATE INDEX "_locations_v_version_meta_version_meta_image_idx" ON "_locations_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_locations_v_version_version_updated_at_idx" ON "_locations_v" USING btree ("version_updated_at");
  CREATE INDEX "_locations_v_version_version_created_at_idx" ON "_locations_v" USING btree ("version_created_at");
  CREATE INDEX "_locations_v_version_version__status_idx" ON "_locations_v" USING btree ("version__status");
  CREATE INDEX "_locations_v_created_at_idx" ON "_locations_v" USING btree ("created_at");
  CREATE INDEX "_locations_v_updated_at_idx" ON "_locations_v" USING btree ("updated_at");
  CREATE INDEX "_locations_v_latest_idx" ON "_locations_v" USING btree ("latest");
  CREATE INDEX "_locations_v_autosave_idx" ON "_locations_v" USING btree ("autosave");
  CREATE INDEX "_locations_v_rels_order_idx" ON "_locations_v_rels" USING btree ("order");
  CREATE INDEX "_locations_v_rels_parent_idx" ON "_locations_v_rels" USING btree ("parent_id");
  CREATE INDEX "_locations_v_rels_path_idx" ON "_locations_v_rels" USING btree ("path");
  CREATE INDEX "_locations_v_rels_pages_id_idx" ON "_locations_v_rels" USING btree ("pages_id");
  CREATE INDEX "_locations_v_rels_posts_id_idx" ON "_locations_v_rels" USING btree ("posts_id");
  CREATE INDEX "_locations_v_rels_projects_id_idx" ON "_locations_v_rels" USING btree ("projects_id");
  CREATE INDEX "_locations_v_rels_locations_id_idx" ON "_locations_v_rels" USING btree ("locations_id");
  CREATE INDEX "_locations_v_rels_products_id_idx" ON "_locations_v_rels" USING btree ("products_id");
  CREATE INDEX "_locations_v_rels_reviews_id_idx" ON "_locations_v_rels" USING btree ("reviews_id");
  CREATE INDEX "products_gallery_order_idx" ON "products_gallery" USING btree ("_order");
  CREATE INDEX "products_gallery_parent_id_idx" ON "products_gallery" USING btree ("_parent_id");
  CREATE INDEX "products_gallery_image_idx" ON "products_gallery" USING btree ("image_id");
  CREATE INDEX "products_benefits_order_idx" ON "products_benefits" USING btree ("_order");
  CREATE INDEX "products_benefits_parent_id_idx" ON "products_benefits" USING btree ("_parent_id");
  CREATE INDEX "products_image_idx" ON "products" USING btree ("image_id");
  CREATE UNIQUE INDEX "products_slug_idx" ON "products" USING btree ("slug");
  CREATE INDEX "products_meta_meta_image_idx" ON "products" USING btree ("meta_image_id");
  CREATE INDEX "products_updated_at_idx" ON "products" USING btree ("updated_at");
  CREATE INDEX "products_created_at_idx" ON "products" USING btree ("created_at");
  CREATE INDEX "products__status_idx" ON "products" USING btree ("_status");
  CREATE INDEX "_products_v_version_gallery_order_idx" ON "_products_v_version_gallery" USING btree ("_order");
  CREATE INDEX "_products_v_version_gallery_parent_id_idx" ON "_products_v_version_gallery" USING btree ("_parent_id");
  CREATE INDEX "_products_v_version_gallery_image_idx" ON "_products_v_version_gallery" USING btree ("image_id");
  CREATE INDEX "_products_v_version_benefits_order_idx" ON "_products_v_version_benefits" USING btree ("_order");
  CREATE INDEX "_products_v_version_benefits_parent_id_idx" ON "_products_v_version_benefits" USING btree ("_parent_id");
  CREATE INDEX "_products_v_parent_idx" ON "_products_v" USING btree ("parent_id");
  CREATE INDEX "_products_v_version_version_image_idx" ON "_products_v" USING btree ("version_image_id");
  CREATE INDEX "_products_v_version_version_slug_idx" ON "_products_v" USING btree ("version_slug");
  CREATE INDEX "_products_v_version_meta_version_meta_image_idx" ON "_products_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_products_v_version_version_updated_at_idx" ON "_products_v" USING btree ("version_updated_at");
  CREATE INDEX "_products_v_version_version_created_at_idx" ON "_products_v" USING btree ("version_created_at");
  CREATE INDEX "_products_v_version_version__status_idx" ON "_products_v" USING btree ("version__status");
  CREATE INDEX "_products_v_created_at_idx" ON "_products_v" USING btree ("created_at");
  CREATE INDEX "_products_v_updated_at_idx" ON "_products_v" USING btree ("updated_at");
  CREATE INDEX "_products_v_latest_idx" ON "_products_v" USING btree ("latest");
  CREATE INDEX "_products_v_autosave_idx" ON "_products_v" USING btree ("autosave");
  CREATE INDEX "posts_featured_image_idx" ON "posts" USING btree ("featured_image_id");
  CREATE UNIQUE INDEX "posts_slug_idx" ON "posts" USING btree ("slug");
  CREATE INDEX "posts_meta_meta_image_idx" ON "posts" USING btree ("meta_image_id");
  CREATE INDEX "posts_updated_at_idx" ON "posts" USING btree ("updated_at");
  CREATE INDEX "posts_created_at_idx" ON "posts" USING btree ("created_at");
  CREATE INDEX "posts__status_idx" ON "posts" USING btree ("_status");
  CREATE INDEX "posts_rels_order_idx" ON "posts_rels" USING btree ("order");
  CREATE INDEX "posts_rels_parent_idx" ON "posts_rels" USING btree ("parent_id");
  CREATE INDEX "posts_rels_path_idx" ON "posts_rels" USING btree ("path");
  CREATE INDEX "posts_rels_categories_id_idx" ON "posts_rels" USING btree ("categories_id");
  CREATE INDEX "_posts_v_parent_idx" ON "_posts_v" USING btree ("parent_id");
  CREATE INDEX "_posts_v_version_version_featured_image_idx" ON "_posts_v" USING btree ("version_featured_image_id");
  CREATE INDEX "_posts_v_version_version_slug_idx" ON "_posts_v" USING btree ("version_slug");
  CREATE INDEX "_posts_v_version_meta_version_meta_image_idx" ON "_posts_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_posts_v_version_version_updated_at_idx" ON "_posts_v" USING btree ("version_updated_at");
  CREATE INDEX "_posts_v_version_version_created_at_idx" ON "_posts_v" USING btree ("version_created_at");
  CREATE INDEX "_posts_v_version_version__status_idx" ON "_posts_v" USING btree ("version__status");
  CREATE INDEX "_posts_v_created_at_idx" ON "_posts_v" USING btree ("created_at");
  CREATE INDEX "_posts_v_updated_at_idx" ON "_posts_v" USING btree ("updated_at");
  CREATE INDEX "_posts_v_latest_idx" ON "_posts_v" USING btree ("latest");
  CREATE INDEX "_posts_v_autosave_idx" ON "_posts_v" USING btree ("autosave");
  CREATE INDEX "_posts_v_rels_order_idx" ON "_posts_v_rels" USING btree ("order");
  CREATE INDEX "_posts_v_rels_parent_idx" ON "_posts_v_rels" USING btree ("parent_id");
  CREATE INDEX "_posts_v_rels_path_idx" ON "_posts_v_rels" USING btree ("path");
  CREATE INDEX "_posts_v_rels_categories_id_idx" ON "_posts_v_rels" USING btree ("categories_id");
  CREATE UNIQUE INDEX "categories_slug_idx" ON "categories" USING btree ("slug");
  CREATE INDEX "categories_updated_at_idx" ON "categories" USING btree ("updated_at");
  CREATE INDEX "categories_created_at_idx" ON "categories" USING btree ("created_at");
  CREATE INDEX "reviews_updated_at_idx" ON "reviews" USING btree ("updated_at");
  CREATE INDEX "reviews_created_at_idx" ON "reviews" USING btree ("created_at");
  CREATE INDEX "media_source_url_idx" ON "media" USING btree ("source_url");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "media" USING btree ("sizes_card_filename");
  CREATE INDEX "media_sizes_large_sizes_large_filename_idx" ON "media" USING btree ("sizes_large_filename");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "redirects_from_idx" ON "redirects" USING btree ("from");
  CREATE INDEX "redirects_updated_at_idx" ON "redirects" USING btree ("updated_at");
  CREATE INDEX "redirects_created_at_idx" ON "redirects" USING btree ("created_at");
  CREATE INDEX "redirects_rels_order_idx" ON "redirects_rels" USING btree ("order");
  CREATE INDEX "redirects_rels_parent_idx" ON "redirects_rels" USING btree ("parent_id");
  CREATE INDEX "redirects_rels_path_idx" ON "redirects_rels" USING btree ("path");
  CREATE INDEX "redirects_rels_pages_id_idx" ON "redirects_rels" USING btree ("pages_id");
  CREATE INDEX "redirects_rels_posts_id_idx" ON "redirects_rels" USING btree ("posts_id");
  CREATE INDEX "redirects_rels_projects_id_idx" ON "redirects_rels" USING btree ("projects_id");
  CREATE INDEX "redirects_rels_locations_id_idx" ON "redirects_rels" USING btree ("locations_id");
  CREATE INDEX "redirects_rels_products_id_idx" ON "redirects_rels" USING btree ("products_id");
  CREATE INDEX "forms_blocks_checkbox_order_idx" ON "forms_blocks_checkbox" USING btree ("_order");
  CREATE INDEX "forms_blocks_checkbox_parent_id_idx" ON "forms_blocks_checkbox" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_checkbox_path_idx" ON "forms_blocks_checkbox" USING btree ("_path");
  CREATE INDEX "forms_blocks_email_order_idx" ON "forms_blocks_email" USING btree ("_order");
  CREATE INDEX "forms_blocks_email_parent_id_idx" ON "forms_blocks_email" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_email_path_idx" ON "forms_blocks_email" USING btree ("_path");
  CREATE INDEX "forms_blocks_message_order_idx" ON "forms_blocks_message" USING btree ("_order");
  CREATE INDEX "forms_blocks_message_parent_id_idx" ON "forms_blocks_message" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_message_path_idx" ON "forms_blocks_message" USING btree ("_path");
  CREATE INDEX "forms_blocks_number_order_idx" ON "forms_blocks_number" USING btree ("_order");
  CREATE INDEX "forms_blocks_number_parent_id_idx" ON "forms_blocks_number" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_number_path_idx" ON "forms_blocks_number" USING btree ("_path");
  CREATE INDEX "forms_blocks_select_options_order_idx" ON "forms_blocks_select_options" USING btree ("_order");
  CREATE INDEX "forms_blocks_select_options_parent_id_idx" ON "forms_blocks_select_options" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_select_order_idx" ON "forms_blocks_select" USING btree ("_order");
  CREATE INDEX "forms_blocks_select_parent_id_idx" ON "forms_blocks_select" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_select_path_idx" ON "forms_blocks_select" USING btree ("_path");
  CREATE INDEX "forms_blocks_text_order_idx" ON "forms_blocks_text" USING btree ("_order");
  CREATE INDEX "forms_blocks_text_parent_id_idx" ON "forms_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_text_path_idx" ON "forms_blocks_text" USING btree ("_path");
  CREATE INDEX "forms_blocks_textarea_order_idx" ON "forms_blocks_textarea" USING btree ("_order");
  CREATE INDEX "forms_blocks_textarea_parent_id_idx" ON "forms_blocks_textarea" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_textarea_path_idx" ON "forms_blocks_textarea" USING btree ("_path");
  CREATE INDEX "forms_emails_order_idx" ON "forms_emails" USING btree ("_order");
  CREATE INDEX "forms_emails_parent_id_idx" ON "forms_emails" USING btree ("_parent_id");
  CREATE INDEX "forms_updated_at_idx" ON "forms" USING btree ("updated_at");
  CREATE INDEX "forms_created_at_idx" ON "forms" USING btree ("created_at");
  CREATE INDEX "form_submissions_submission_data_order_idx" ON "form_submissions_submission_data" USING btree ("_order");
  CREATE INDEX "form_submissions_submission_data_parent_id_idx" ON "form_submissions_submission_data" USING btree ("_parent_id");
  CREATE INDEX "form_submissions_form_idx" ON "form_submissions" USING btree ("form_id");
  CREATE INDEX "form_submissions_updated_at_idx" ON "form_submissions" USING btree ("updated_at");
  CREATE INDEX "form_submissions_created_at_idx" ON "form_submissions" USING btree ("created_at");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_projects_id_idx" ON "payload_locked_documents_rels" USING btree ("projects_id");
  CREATE INDEX "payload_locked_documents_rels_locations_id_idx" ON "payload_locked_documents_rels" USING btree ("locations_id");
  CREATE INDEX "payload_locked_documents_rels_products_id_idx" ON "payload_locked_documents_rels" USING btree ("products_id");
  CREATE INDEX "payload_locked_documents_rels_posts_id_idx" ON "payload_locked_documents_rels" USING btree ("posts_id");
  CREATE INDEX "payload_locked_documents_rels_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("categories_id");
  CREATE INDEX "payload_locked_documents_rels_reviews_id_idx" ON "payload_locked_documents_rels" USING btree ("reviews_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_redirects_id_idx" ON "payload_locked_documents_rels" USING btree ("redirects_id");
  CREATE INDEX "payload_locked_documents_rels_forms_id_idx" ON "payload_locked_documents_rels" USING btree ("forms_id");
  CREATE INDEX "payload_locked_documents_rels_form_submissions_id_idx" ON "payload_locked_documents_rels" USING btree ("form_submissions_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "header_top_links_order_idx" ON "header_top_links" USING btree ("_order");
  CREATE INDEX "header_top_links_parent_id_idx" ON "header_top_links" USING btree ("_parent_id");
  CREATE INDEX "header_nav_items_children_order_idx" ON "header_nav_items_children" USING btree ("_order");
  CREATE INDEX "header_nav_items_children_parent_id_idx" ON "header_nav_items_children" USING btree ("_parent_id");
  CREATE INDEX "header_nav_items_children_image_idx" ON "header_nav_items_children" USING btree ("image_id");
  CREATE INDEX "header_nav_items_order_idx" ON "header_nav_items" USING btree ("_order");
  CREATE INDEX "header_nav_items_parent_id_idx" ON "header_nav_items" USING btree ("_parent_id");
  CREATE INDEX "footer_menu_links_order_idx" ON "footer_menu_links" USING btree ("_order");
  CREATE INDEX "footer_menu_links_parent_id_idx" ON "footer_menu_links" USING btree ("_parent_id");
  CREATE INDEX "footer_menus_order_idx" ON "footer_menus" USING btree ("_order");
  CREATE INDEX "footer_menus_parent_id_idx" ON "footer_menus" USING btree ("_parent_id");
  CREATE INDEX "footer_legal_links_order_idx" ON "footer_legal_links" USING btree ("_order");
  CREATE INDEX "footer_legal_links_parent_id_idx" ON "footer_legal_links" USING btree ("_parent_id");
  CREATE INDEX "settings_socials_order_idx" ON "settings_socials" USING btree ("_order");
  CREATE INDEX "settings_socials_parent_id_idx" ON "settings_socials" USING btree ("_parent_id");
  CREATE INDEX "settings_trust_points_order_idx" ON "settings_trust_points" USING btree ("_order");
  CREATE INDEX "settings_trust_points_parent_id_idx" ON "settings_trust_points" USING btree ("_parent_id");
  CREATE INDEX "settings_instagram_images_order_idx" ON "settings_instagram_images" USING btree ("_order");
  CREATE INDEX "settings_instagram_images_parent_id_idx" ON "settings_instagram_images" USING btree ("_parent_id");
  CREATE INDEX "settings_instagram_images_image_idx" ON "settings_instagram_images" USING btree ("image_id");
  CREATE INDEX "settings_product_benefits_order_idx" ON "settings_product_benefits" USING btree ("_order");
  CREATE INDEX "settings_product_benefits_parent_id_idx" ON "settings_product_benefits" USING btree ("_parent_id");
  CREATE INDEX "settings_product_benefits_icon_idx" ON "settings_product_benefits" USING btree ("icon_id");
  CREATE INDEX "settings_logo_idx" ON "settings" USING btree ("logo_id");
  CREATE INDEX "settings_logo_light_idx" ON "settings" USING btree ("logo_light_id");
  CREATE INDEX "settings_default_meta_image_idx" ON "settings" USING btree ("default_meta_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_hero_slides_links" CASCADE;
  DROP TABLE "pages_blocks_hero_slides" CASCADE;
  DROP TABLE "pages_blocks_hero" CASCADE;
  DROP TABLE "pages_blocks_page_header_links" CASCADE;
  DROP TABLE "pages_blocks_page_header_cards" CASCADE;
  DROP TABLE "pages_blocks_page_header" CASCADE;
  DROP TABLE "pages_blocks_text_block" CASCADE;
  DROP TABLE "pages_blocks_columns_items" CASCADE;
  DROP TABLE "pages_blocks_columns" CASCADE;
  DROP TABLE "pages_blocks_display_image" CASCADE;
  DROP TABLE "pages_blocks_call_to_action" CASCADE;
  DROP TABLE "pages_blocks_carousel_slides" CASCADE;
  DROP TABLE "pages_blocks_carousel" CASCADE;
  DROP TABLE "pages_blocks_two_column" CASCADE;
  DROP TABLE "pages_blocks_two_column_repeater_items" CASCADE;
  DROP TABLE "pages_blocks_two_column_repeater" CASCADE;
  DROP TABLE "pages_blocks_gallery_images" CASCADE;
  DROP TABLE "pages_blocks_gallery" CASCADE;
  DROP TABLE "pages_blocks_info_block_items" CASCADE;
  DROP TABLE "pages_blocks_info_block" CASCADE;
  DROP TABLE "pages_blocks_reviews" CASCADE;
  DROP TABLE "pages_blocks_faqs_questions" CASCADE;
  DROP TABLE "pages_blocks_faqs" CASCADE;
  DROP TABLE "pages_blocks_form_block" CASCADE;
  DROP TABLE "pages_blocks_location_showroom" CASCADE;
  DROP TABLE "pages_blocks_map" CASCADE;
  DROP TABLE "pages_blocks_video" CASCADE;
  DROP TABLE "pages_blocks_link_list_links" CASCADE;
  DROP TABLE "pages_blocks_link_list" CASCADE;
  DROP TABLE "pages_blocks_contact_form" CASCADE;
  DROP TABLE "pages_blocks_contact_details" CASCADE;
  DROP TABLE "pages_blocks_appointment" CASCADE;
  DROP TABLE "pages_breadcrumbs" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "pages_rels" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_slides_links" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_slides" CASCADE;
  DROP TABLE "_pages_v_blocks_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_page_header_links" CASCADE;
  DROP TABLE "_pages_v_blocks_page_header_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_page_header" CASCADE;
  DROP TABLE "_pages_v_blocks_text_block" CASCADE;
  DROP TABLE "_pages_v_blocks_columns_items" CASCADE;
  DROP TABLE "_pages_v_blocks_columns" CASCADE;
  DROP TABLE "_pages_v_blocks_display_image" CASCADE;
  DROP TABLE "_pages_v_blocks_call_to_action" CASCADE;
  DROP TABLE "_pages_v_blocks_carousel_slides" CASCADE;
  DROP TABLE "_pages_v_blocks_carousel" CASCADE;
  DROP TABLE "_pages_v_blocks_two_column" CASCADE;
  DROP TABLE "_pages_v_blocks_two_column_repeater_items" CASCADE;
  DROP TABLE "_pages_v_blocks_two_column_repeater" CASCADE;
  DROP TABLE "_pages_v_blocks_gallery_images" CASCADE;
  DROP TABLE "_pages_v_blocks_gallery" CASCADE;
  DROP TABLE "_pages_v_blocks_info_block_items" CASCADE;
  DROP TABLE "_pages_v_blocks_info_block" CASCADE;
  DROP TABLE "_pages_v_blocks_reviews" CASCADE;
  DROP TABLE "_pages_v_blocks_faqs_questions" CASCADE;
  DROP TABLE "_pages_v_blocks_faqs" CASCADE;
  DROP TABLE "_pages_v_blocks_form_block" CASCADE;
  DROP TABLE "_pages_v_blocks_location_showroom" CASCADE;
  DROP TABLE "_pages_v_blocks_map" CASCADE;
  DROP TABLE "_pages_v_blocks_video" CASCADE;
  DROP TABLE "_pages_v_blocks_link_list_links" CASCADE;
  DROP TABLE "_pages_v_blocks_link_list" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_form" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_details" CASCADE;
  DROP TABLE "_pages_v_blocks_appointment" CASCADE;
  DROP TABLE "_pages_v_version_breadcrumbs" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "_pages_v_rels" CASCADE;
  DROP TABLE "projects_blocks_hero_slides_links" CASCADE;
  DROP TABLE "projects_blocks_hero_slides" CASCADE;
  DROP TABLE "projects_blocks_hero" CASCADE;
  DROP TABLE "projects_blocks_page_header_links" CASCADE;
  DROP TABLE "projects_blocks_page_header_cards" CASCADE;
  DROP TABLE "projects_blocks_page_header" CASCADE;
  DROP TABLE "projects_blocks_text_block" CASCADE;
  DROP TABLE "projects_blocks_columns_items" CASCADE;
  DROP TABLE "projects_blocks_columns" CASCADE;
  DROP TABLE "projects_blocks_display_image" CASCADE;
  DROP TABLE "projects_blocks_call_to_action" CASCADE;
  DROP TABLE "projects_blocks_carousel_slides" CASCADE;
  DROP TABLE "projects_blocks_carousel" CASCADE;
  DROP TABLE "projects_blocks_two_column" CASCADE;
  DROP TABLE "projects_blocks_two_column_repeater_items" CASCADE;
  DROP TABLE "projects_blocks_two_column_repeater" CASCADE;
  DROP TABLE "projects_blocks_gallery_images" CASCADE;
  DROP TABLE "projects_blocks_gallery" CASCADE;
  DROP TABLE "projects_blocks_info_block_items" CASCADE;
  DROP TABLE "projects_blocks_info_block" CASCADE;
  DROP TABLE "projects_blocks_reviews" CASCADE;
  DROP TABLE "projects_blocks_faqs_questions" CASCADE;
  DROP TABLE "projects_blocks_faqs" CASCADE;
  DROP TABLE "projects_blocks_form_block" CASCADE;
  DROP TABLE "projects_blocks_location_showroom" CASCADE;
  DROP TABLE "projects_blocks_map" CASCADE;
  DROP TABLE "projects_blocks_video" CASCADE;
  DROP TABLE "projects_blocks_link_list_links" CASCADE;
  DROP TABLE "projects_blocks_link_list" CASCADE;
  DROP TABLE "projects_blocks_contact_form" CASCADE;
  DROP TABLE "projects_blocks_contact_details" CASCADE;
  DROP TABLE "projects_blocks_appointment" CASCADE;
  DROP TABLE "projects" CASCADE;
  DROP TABLE "projects_rels" CASCADE;
  DROP TABLE "_projects_v_blocks_hero_slides_links" CASCADE;
  DROP TABLE "_projects_v_blocks_hero_slides" CASCADE;
  DROP TABLE "_projects_v_blocks_hero" CASCADE;
  DROP TABLE "_projects_v_blocks_page_header_links" CASCADE;
  DROP TABLE "_projects_v_blocks_page_header_cards" CASCADE;
  DROP TABLE "_projects_v_blocks_page_header" CASCADE;
  DROP TABLE "_projects_v_blocks_text_block" CASCADE;
  DROP TABLE "_projects_v_blocks_columns_items" CASCADE;
  DROP TABLE "_projects_v_blocks_columns" CASCADE;
  DROP TABLE "_projects_v_blocks_display_image" CASCADE;
  DROP TABLE "_projects_v_blocks_call_to_action" CASCADE;
  DROP TABLE "_projects_v_blocks_carousel_slides" CASCADE;
  DROP TABLE "_projects_v_blocks_carousel" CASCADE;
  DROP TABLE "_projects_v_blocks_two_column" CASCADE;
  DROP TABLE "_projects_v_blocks_two_column_repeater_items" CASCADE;
  DROP TABLE "_projects_v_blocks_two_column_repeater" CASCADE;
  DROP TABLE "_projects_v_blocks_gallery_images" CASCADE;
  DROP TABLE "_projects_v_blocks_gallery" CASCADE;
  DROP TABLE "_projects_v_blocks_info_block_items" CASCADE;
  DROP TABLE "_projects_v_blocks_info_block" CASCADE;
  DROP TABLE "_projects_v_blocks_reviews" CASCADE;
  DROP TABLE "_projects_v_blocks_faqs_questions" CASCADE;
  DROP TABLE "_projects_v_blocks_faqs" CASCADE;
  DROP TABLE "_projects_v_blocks_form_block" CASCADE;
  DROP TABLE "_projects_v_blocks_location_showroom" CASCADE;
  DROP TABLE "_projects_v_blocks_map" CASCADE;
  DROP TABLE "_projects_v_blocks_video" CASCADE;
  DROP TABLE "_projects_v_blocks_link_list_links" CASCADE;
  DROP TABLE "_projects_v_blocks_link_list" CASCADE;
  DROP TABLE "_projects_v_blocks_contact_form" CASCADE;
  DROP TABLE "_projects_v_blocks_contact_details" CASCADE;
  DROP TABLE "_projects_v_blocks_appointment" CASCADE;
  DROP TABLE "_projects_v" CASCADE;
  DROP TABLE "_projects_v_rels" CASCADE;
  DROP TABLE "locations_blocks_hero_slides_links" CASCADE;
  DROP TABLE "locations_blocks_hero_slides" CASCADE;
  DROP TABLE "locations_blocks_hero" CASCADE;
  DROP TABLE "locations_blocks_page_header_links" CASCADE;
  DROP TABLE "locations_blocks_page_header_cards" CASCADE;
  DROP TABLE "locations_blocks_page_header" CASCADE;
  DROP TABLE "locations_blocks_text_block" CASCADE;
  DROP TABLE "locations_blocks_columns_items" CASCADE;
  DROP TABLE "locations_blocks_columns" CASCADE;
  DROP TABLE "locations_blocks_display_image" CASCADE;
  DROP TABLE "locations_blocks_call_to_action" CASCADE;
  DROP TABLE "locations_blocks_carousel_slides" CASCADE;
  DROP TABLE "locations_blocks_carousel" CASCADE;
  DROP TABLE "locations_blocks_two_column" CASCADE;
  DROP TABLE "locations_blocks_two_column_repeater_items" CASCADE;
  DROP TABLE "locations_blocks_two_column_repeater" CASCADE;
  DROP TABLE "locations_blocks_gallery_images" CASCADE;
  DROP TABLE "locations_blocks_gallery" CASCADE;
  DROP TABLE "locations_blocks_info_block_items" CASCADE;
  DROP TABLE "locations_blocks_info_block" CASCADE;
  DROP TABLE "locations_blocks_reviews" CASCADE;
  DROP TABLE "locations_blocks_faqs_questions" CASCADE;
  DROP TABLE "locations_blocks_faqs" CASCADE;
  DROP TABLE "locations_blocks_form_block" CASCADE;
  DROP TABLE "locations_blocks_location_showroom" CASCADE;
  DROP TABLE "locations_blocks_map" CASCADE;
  DROP TABLE "locations_blocks_video" CASCADE;
  DROP TABLE "locations_blocks_link_list_links" CASCADE;
  DROP TABLE "locations_blocks_link_list" CASCADE;
  DROP TABLE "locations_blocks_contact_form" CASCADE;
  DROP TABLE "locations_blocks_contact_details" CASCADE;
  DROP TABLE "locations_blocks_appointment" CASCADE;
  DROP TABLE "locations" CASCADE;
  DROP TABLE "locations_rels" CASCADE;
  DROP TABLE "_locations_v_blocks_hero_slides_links" CASCADE;
  DROP TABLE "_locations_v_blocks_hero_slides" CASCADE;
  DROP TABLE "_locations_v_blocks_hero" CASCADE;
  DROP TABLE "_locations_v_blocks_page_header_links" CASCADE;
  DROP TABLE "_locations_v_blocks_page_header_cards" CASCADE;
  DROP TABLE "_locations_v_blocks_page_header" CASCADE;
  DROP TABLE "_locations_v_blocks_text_block" CASCADE;
  DROP TABLE "_locations_v_blocks_columns_items" CASCADE;
  DROP TABLE "_locations_v_blocks_columns" CASCADE;
  DROP TABLE "_locations_v_blocks_display_image" CASCADE;
  DROP TABLE "_locations_v_blocks_call_to_action" CASCADE;
  DROP TABLE "_locations_v_blocks_carousel_slides" CASCADE;
  DROP TABLE "_locations_v_blocks_carousel" CASCADE;
  DROP TABLE "_locations_v_blocks_two_column" CASCADE;
  DROP TABLE "_locations_v_blocks_two_column_repeater_items" CASCADE;
  DROP TABLE "_locations_v_blocks_two_column_repeater" CASCADE;
  DROP TABLE "_locations_v_blocks_gallery_images" CASCADE;
  DROP TABLE "_locations_v_blocks_gallery" CASCADE;
  DROP TABLE "_locations_v_blocks_info_block_items" CASCADE;
  DROP TABLE "_locations_v_blocks_info_block" CASCADE;
  DROP TABLE "_locations_v_blocks_reviews" CASCADE;
  DROP TABLE "_locations_v_blocks_faqs_questions" CASCADE;
  DROP TABLE "_locations_v_blocks_faqs" CASCADE;
  DROP TABLE "_locations_v_blocks_form_block" CASCADE;
  DROP TABLE "_locations_v_blocks_location_showroom" CASCADE;
  DROP TABLE "_locations_v_blocks_map" CASCADE;
  DROP TABLE "_locations_v_blocks_video" CASCADE;
  DROP TABLE "_locations_v_blocks_link_list_links" CASCADE;
  DROP TABLE "_locations_v_blocks_link_list" CASCADE;
  DROP TABLE "_locations_v_blocks_contact_form" CASCADE;
  DROP TABLE "_locations_v_blocks_contact_details" CASCADE;
  DROP TABLE "_locations_v_blocks_appointment" CASCADE;
  DROP TABLE "_locations_v" CASCADE;
  DROP TABLE "_locations_v_rels" CASCADE;
  DROP TABLE "products_gallery" CASCADE;
  DROP TABLE "products_benefits" CASCADE;
  DROP TABLE "products" CASCADE;
  DROP TABLE "_products_v_version_gallery" CASCADE;
  DROP TABLE "_products_v_version_benefits" CASCADE;
  DROP TABLE "_products_v" CASCADE;
  DROP TABLE "posts" CASCADE;
  DROP TABLE "posts_rels" CASCADE;
  DROP TABLE "_posts_v" CASCADE;
  DROP TABLE "_posts_v_rels" CASCADE;
  DROP TABLE "categories" CASCADE;
  DROP TABLE "reviews" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "redirects" CASCADE;
  DROP TABLE "redirects_rels" CASCADE;
  DROP TABLE "forms_blocks_checkbox" CASCADE;
  DROP TABLE "forms_blocks_email" CASCADE;
  DROP TABLE "forms_blocks_message" CASCADE;
  DROP TABLE "forms_blocks_number" CASCADE;
  DROP TABLE "forms_blocks_select_options" CASCADE;
  DROP TABLE "forms_blocks_select" CASCADE;
  DROP TABLE "forms_blocks_text" CASCADE;
  DROP TABLE "forms_blocks_textarea" CASCADE;
  DROP TABLE "forms_emails" CASCADE;
  DROP TABLE "forms" CASCADE;
  DROP TABLE "form_submissions_submission_data" CASCADE;
  DROP TABLE "form_submissions" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "header_top_links" CASCADE;
  DROP TABLE "header_nav_items_children" CASCADE;
  DROP TABLE "header_nav_items" CASCADE;
  DROP TABLE "header" CASCADE;
  DROP TABLE "footer_menu_links" CASCADE;
  DROP TABLE "footer_menus" CASCADE;
  DROP TABLE "footer_legal_links" CASCADE;
  DROP TABLE "footer" CASCADE;
  DROP TABLE "settings_socials" CASCADE;
  DROP TABLE "settings_trust_points" CASCADE;
  DROP TABLE "settings_instagram_images" CASCADE;
  DROP TABLE "settings_product_benefits" CASCADE;
  DROP TABLE "settings" CASCADE;
  DROP TYPE "public"."enum_pages_blocks_hero_slides_links_link_type";
  DROP TYPE "public"."enum_pages_blocks_hero_slides_links_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_hero_style";
  DROP TYPE "public"."enum_pages_blocks_page_header_links_link_type";
  DROP TYPE "public"."enum_pages_blocks_page_header_links_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_page_header_cards_link_type";
  DROP TYPE "public"."enum_pages_blocks_text_block_link_type";
  DROP TYPE "public"."enum_pages_blocks_columns_items_style";
  DROP TYPE "public"."enum_pages_blocks_columns_items_link_type";
  DROP TYPE "public"."enum_pages_blocks_columns_style";
  DROP TYPE "public"."enum_pages_blocks_columns_columns";
  DROP TYPE "public"."enum_pages_blocks_columns_text_align";
  DROP TYPE "public"."enum_pages_blocks_display_image_link_type";
  DROP TYPE "public"."enum_pages_blocks_call_to_action_link_type";
  DROP TYPE "public"."enum_pages_blocks_carousel_slides_link_type";
  DROP TYPE "public"."enum_pages_blocks_carousel_style";
  DROP TYPE "public"."enum_pages_blocks_carousel_link_type";
  DROP TYPE "public"."enum_pages_blocks_two_column_link_type";
  DROP TYPE "public"."enum_pages_blocks_two_column_background";
  DROP TYPE "public"."enum_pages_blocks_two_column_repeater_items_link_type";
  DROP TYPE "public"."enum_pages_blocks_gallery_style";
  DROP TYPE "public"."enum_pages_blocks_gallery_link_type";
  DROP TYPE "public"."enum_pages_blocks_info_block_items_style";
  DROP TYPE "public"."enum_pages_blocks_info_block_items_link_type";
  DROP TYPE "public"."enum_pages_blocks_reviews_link_type";
  DROP TYPE "public"."enum_pages_blocks_faqs_link_type";
  DROP TYPE "public"."enum_pages_blocks_location_showroom_link_type";
  DROP TYPE "public"."enum_pages_blocks_video_link_type";
  DROP TYPE "public"."enum_pages_blocks_link_list_links_link_type";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__pages_v_blocks_hero_slides_links_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_hero_slides_links_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_hero_style";
  DROP TYPE "public"."enum__pages_v_blocks_page_header_links_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_page_header_links_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_page_header_cards_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_text_block_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_columns_items_style";
  DROP TYPE "public"."enum__pages_v_blocks_columns_items_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_columns_style";
  DROP TYPE "public"."enum__pages_v_blocks_columns_columns";
  DROP TYPE "public"."enum__pages_v_blocks_columns_text_align";
  DROP TYPE "public"."enum__pages_v_blocks_display_image_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_call_to_action_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_carousel_slides_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_carousel_style";
  DROP TYPE "public"."enum__pages_v_blocks_carousel_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_two_column_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_two_column_background";
  DROP TYPE "public"."enum__pages_v_blocks_two_column_repeater_items_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_gallery_style";
  DROP TYPE "public"."enum__pages_v_blocks_gallery_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_info_block_items_style";
  DROP TYPE "public"."enum__pages_v_blocks_info_block_items_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_reviews_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_faqs_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_location_showroom_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_video_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_link_list_links_link_type";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum_projects_blocks_hero_slides_links_link_type";
  DROP TYPE "public"."enum_projects_blocks_hero_slides_links_link_appearance";
  DROP TYPE "public"."enum_projects_blocks_hero_style";
  DROP TYPE "public"."enum_projects_blocks_page_header_links_link_type";
  DROP TYPE "public"."enum_projects_blocks_page_header_links_link_appearance";
  DROP TYPE "public"."enum_projects_blocks_page_header_cards_link_type";
  DROP TYPE "public"."enum_projects_blocks_text_block_link_type";
  DROP TYPE "public"."enum_projects_blocks_columns_items_style";
  DROP TYPE "public"."enum_projects_blocks_columns_items_link_type";
  DROP TYPE "public"."enum_projects_blocks_columns_style";
  DROP TYPE "public"."enum_projects_blocks_columns_columns";
  DROP TYPE "public"."enum_projects_blocks_columns_text_align";
  DROP TYPE "public"."enum_projects_blocks_display_image_link_type";
  DROP TYPE "public"."enum_projects_blocks_call_to_action_link_type";
  DROP TYPE "public"."enum_projects_blocks_carousel_slides_link_type";
  DROP TYPE "public"."enum_projects_blocks_carousel_style";
  DROP TYPE "public"."enum_projects_blocks_carousel_link_type";
  DROP TYPE "public"."enum_projects_blocks_two_column_link_type";
  DROP TYPE "public"."enum_projects_blocks_two_column_background";
  DROP TYPE "public"."enum_projects_blocks_two_column_repeater_items_link_type";
  DROP TYPE "public"."enum_projects_blocks_gallery_style";
  DROP TYPE "public"."enum_projects_blocks_gallery_link_type";
  DROP TYPE "public"."enum_projects_blocks_info_block_items_style";
  DROP TYPE "public"."enum_projects_blocks_info_block_items_link_type";
  DROP TYPE "public"."enum_projects_blocks_reviews_link_type";
  DROP TYPE "public"."enum_projects_blocks_faqs_link_type";
  DROP TYPE "public"."enum_projects_blocks_location_showroom_link_type";
  DROP TYPE "public"."enum_projects_blocks_video_link_type";
  DROP TYPE "public"."enum_projects_blocks_link_list_links_link_type";
  DROP TYPE "public"."enum_projects_status";
  DROP TYPE "public"."enum__projects_v_blocks_hero_slides_links_link_type";
  DROP TYPE "public"."enum__projects_v_blocks_hero_slides_links_link_appearance";
  DROP TYPE "public"."enum__projects_v_blocks_hero_style";
  DROP TYPE "public"."enum__projects_v_blocks_page_header_links_link_type";
  DROP TYPE "public"."enum__projects_v_blocks_page_header_links_link_appearance";
  DROP TYPE "public"."enum__projects_v_blocks_page_header_cards_link_type";
  DROP TYPE "public"."enum__projects_v_blocks_text_block_link_type";
  DROP TYPE "public"."enum__projects_v_blocks_columns_items_style";
  DROP TYPE "public"."enum__projects_v_blocks_columns_items_link_type";
  DROP TYPE "public"."enum__projects_v_blocks_columns_style";
  DROP TYPE "public"."enum__projects_v_blocks_columns_columns";
  DROP TYPE "public"."enum__projects_v_blocks_columns_text_align";
  DROP TYPE "public"."enum__projects_v_blocks_display_image_link_type";
  DROP TYPE "public"."enum__projects_v_blocks_call_to_action_link_type";
  DROP TYPE "public"."enum__projects_v_blocks_carousel_slides_link_type";
  DROP TYPE "public"."enum__projects_v_blocks_carousel_style";
  DROP TYPE "public"."enum__projects_v_blocks_carousel_link_type";
  DROP TYPE "public"."enum__projects_v_blocks_two_column_link_type";
  DROP TYPE "public"."enum__projects_v_blocks_two_column_background";
  DROP TYPE "public"."enum__projects_v_blocks_two_column_repeater_items_link_type";
  DROP TYPE "public"."enum__projects_v_blocks_gallery_style";
  DROP TYPE "public"."enum__projects_v_blocks_gallery_link_type";
  DROP TYPE "public"."enum__projects_v_blocks_info_block_items_style";
  DROP TYPE "public"."enum__projects_v_blocks_info_block_items_link_type";
  DROP TYPE "public"."enum__projects_v_blocks_reviews_link_type";
  DROP TYPE "public"."enum__projects_v_blocks_faqs_link_type";
  DROP TYPE "public"."enum__projects_v_blocks_location_showroom_link_type";
  DROP TYPE "public"."enum__projects_v_blocks_video_link_type";
  DROP TYPE "public"."enum__projects_v_blocks_link_list_links_link_type";
  DROP TYPE "public"."enum__projects_v_version_status";
  DROP TYPE "public"."enum_locations_blocks_hero_slides_links_link_type";
  DROP TYPE "public"."enum_locations_blocks_hero_slides_links_link_appearance";
  DROP TYPE "public"."enum_locations_blocks_hero_style";
  DROP TYPE "public"."enum_locations_blocks_page_header_links_link_type";
  DROP TYPE "public"."enum_locations_blocks_page_header_links_link_appearance";
  DROP TYPE "public"."enum_locations_blocks_page_header_cards_link_type";
  DROP TYPE "public"."enum_locations_blocks_text_block_link_type";
  DROP TYPE "public"."enum_locations_blocks_columns_items_style";
  DROP TYPE "public"."enum_locations_blocks_columns_items_link_type";
  DROP TYPE "public"."enum_locations_blocks_columns_style";
  DROP TYPE "public"."enum_locations_blocks_columns_columns";
  DROP TYPE "public"."enum_locations_blocks_columns_text_align";
  DROP TYPE "public"."enum_locations_blocks_display_image_link_type";
  DROP TYPE "public"."enum_locations_blocks_call_to_action_link_type";
  DROP TYPE "public"."enum_locations_blocks_carousel_slides_link_type";
  DROP TYPE "public"."enum_locations_blocks_carousel_style";
  DROP TYPE "public"."enum_locations_blocks_carousel_link_type";
  DROP TYPE "public"."enum_locations_blocks_two_column_link_type";
  DROP TYPE "public"."enum_locations_blocks_two_column_background";
  DROP TYPE "public"."enum_locations_blocks_two_column_repeater_items_link_type";
  DROP TYPE "public"."enum_locations_blocks_gallery_style";
  DROP TYPE "public"."enum_locations_blocks_gallery_link_type";
  DROP TYPE "public"."enum_locations_blocks_info_block_items_style";
  DROP TYPE "public"."enum_locations_blocks_info_block_items_link_type";
  DROP TYPE "public"."enum_locations_blocks_reviews_link_type";
  DROP TYPE "public"."enum_locations_blocks_faqs_link_type";
  DROP TYPE "public"."enum_locations_blocks_location_showroom_link_type";
  DROP TYPE "public"."enum_locations_blocks_video_link_type";
  DROP TYPE "public"."enum_locations_blocks_link_list_links_link_type";
  DROP TYPE "public"."enum_locations_status";
  DROP TYPE "public"."enum__locations_v_blocks_hero_slides_links_link_type";
  DROP TYPE "public"."enum__locations_v_blocks_hero_slides_links_link_appearance";
  DROP TYPE "public"."enum__locations_v_blocks_hero_style";
  DROP TYPE "public"."enum__locations_v_blocks_page_header_links_link_type";
  DROP TYPE "public"."enum__locations_v_blocks_page_header_links_link_appearance";
  DROP TYPE "public"."enum__locations_v_blocks_page_header_cards_link_type";
  DROP TYPE "public"."enum__locations_v_blocks_text_block_link_type";
  DROP TYPE "public"."enum__locations_v_blocks_columns_items_style";
  DROP TYPE "public"."enum__locations_v_blocks_columns_items_link_type";
  DROP TYPE "public"."enum__locations_v_blocks_columns_style";
  DROP TYPE "public"."enum__locations_v_blocks_columns_columns";
  DROP TYPE "public"."enum__locations_v_blocks_columns_text_align";
  DROP TYPE "public"."enum__locations_v_blocks_display_image_link_type";
  DROP TYPE "public"."enum__locations_v_blocks_call_to_action_link_type";
  DROP TYPE "public"."enum__locations_v_blocks_carousel_slides_link_type";
  DROP TYPE "public"."enum__locations_v_blocks_carousel_style";
  DROP TYPE "public"."enum__locations_v_blocks_carousel_link_type";
  DROP TYPE "public"."enum__locations_v_blocks_two_column_link_type";
  DROP TYPE "public"."enum__locations_v_blocks_two_column_background";
  DROP TYPE "public"."enum__locations_v_blocks_two_column_repeater_items_link_type";
  DROP TYPE "public"."enum__locations_v_blocks_gallery_style";
  DROP TYPE "public"."enum__locations_v_blocks_gallery_link_type";
  DROP TYPE "public"."enum__locations_v_blocks_info_block_items_style";
  DROP TYPE "public"."enum__locations_v_blocks_info_block_items_link_type";
  DROP TYPE "public"."enum__locations_v_blocks_reviews_link_type";
  DROP TYPE "public"."enum__locations_v_blocks_faqs_link_type";
  DROP TYPE "public"."enum__locations_v_blocks_location_showroom_link_type";
  DROP TYPE "public"."enum__locations_v_blocks_video_link_type";
  DROP TYPE "public"."enum__locations_v_blocks_link_list_links_link_type";
  DROP TYPE "public"."enum__locations_v_version_status";
  DROP TYPE "public"."enum_products_status";
  DROP TYPE "public"."enum__products_v_version_status";
  DROP TYPE "public"."enum_posts_status";
  DROP TYPE "public"."enum__posts_v_version_status";
  DROP TYPE "public"."enum_redirects_to_type";
  DROP TYPE "public"."enum_forms_confirmation_type";
  DROP TYPE "public"."enum_header_nav_items_style";
  DROP TYPE "public"."enum_settings_socials_platform";`)
}

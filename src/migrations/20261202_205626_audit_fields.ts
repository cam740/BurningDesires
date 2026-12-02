import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_settings_business_opening_hours_days" AS ENUM('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday');
  CREATE TABLE "footer_link_group_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "footer_link_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL
  );
  
  CREATE TABLE "settings_business_opening_hours_days" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_settings_business_opening_hours_days",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "settings_business_opening_hours" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"opens" varchar,
  	"closes" varchar
  );
  
  ALTER TABLE "reviews" ADD COLUMN "show_on_site" boolean DEFAULT true;
  ALTER TABLE "settings" ADD COLUMN "enquiry_email" varchar;
  ALTER TABLE "settings" ADD COLUMN "business_street_address" varchar;
  ALTER TABLE "settings" ADD COLUMN "business_address_locality" varchar;
  ALTER TABLE "settings" ADD COLUMN "business_address_region" varchar;
  ALTER TABLE "settings" ADD COLUMN "business_postal_code" varchar;
  ALTER TABLE "settings" ADD COLUMN "business_latitude" numeric;
  ALTER TABLE "settings" ADD COLUMN "business_longitude" numeric;
  ALTER TABLE "settings" ADD COLUMN "business_area_served" varchar;
  ALTER TABLE "settings" ADD COLUMN "gtm_id" varchar DEFAULT 'GTM-PS7G6BDM';
  ALTER TABLE "settings" ADD COLUMN "ga4_id" varchar DEFAULT 'G-DT9H6PY4Z7';
  ALTER TABLE "settings" ADD COLUMN "meta_pixel_id" varchar DEFAULT '1991365184844472';
  ALTER TABLE "settings" ADD COLUMN "consent_heading" varchar DEFAULT 'We use cookies';
  ALTER TABLE "settings" ADD COLUMN "consent_text" varchar DEFAULT 'We use essential cookies to make this site work. With your consent we also use analytics cookies to understand how the site is used, and marketing cookies to show you relevant adverts.';
  ALTER TABLE "settings" ADD COLUMN "consent_accept_label" varchar DEFAULT 'Accept all';
  ALTER TABLE "settings" ADD COLUMN "consent_reject_label" varchar DEFAULT 'Reject all';
  ALTER TABLE "settings" ADD COLUMN "consent_manage_label" varchar DEFAULT 'Manage choices';
  ALTER TABLE "settings" ADD COLUMN "consent_save_label" varchar DEFAULT 'Save choices';
  ALTER TABLE "settings" ADD COLUMN "consent_necessary_label" varchar DEFAULT 'Essential';
  ALTER TABLE "settings" ADD COLUMN "consent_necessary_text" varchar DEFAULT 'Needed for the site to work. Always on.';
  ALTER TABLE "settings" ADD COLUMN "consent_analytics_label" varchar DEFAULT 'Analytics';
  ALTER TABLE "settings" ADD COLUMN "consent_analytics_text" varchar DEFAULT 'Google Analytics, to see which pages are useful.';
  ALTER TABLE "settings" ADD COLUMN "consent_marketing_label" varchar DEFAULT 'Marketing';
  ALTER TABLE "settings" ADD COLUMN "consent_marketing_text" varchar DEFAULT 'Google Ads and Meta (Facebook/Instagram) adverts.';
  ALTER TABLE "settings" ADD COLUMN "consent_policy_label" varchar DEFAULT 'Privacy policy';
  ALTER TABLE "settings" ADD COLUMN "consent_policy_url" varchar DEFAULT '/privacy-policy';
  ALTER TABLE "settings" ADD COLUMN "consent_settings_link_label" varchar DEFAULT 'Cookie settings';
  ALTER TABLE "footer_link_group_links" ADD CONSTRAINT "footer_link_group_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_link_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_link_groups" ADD CONSTRAINT "footer_link_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings_business_opening_hours_days" ADD CONSTRAINT "settings_business_opening_hours_days_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."settings_business_opening_hours"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings_business_opening_hours" ADD CONSTRAINT "settings_business_opening_hours_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "footer_link_group_links_order_idx" ON "footer_link_group_links" USING btree ("_order");
  CREATE INDEX "footer_link_group_links_parent_id_idx" ON "footer_link_group_links" USING btree ("_parent_id");
  CREATE INDEX "footer_link_groups_order_idx" ON "footer_link_groups" USING btree ("_order");
  CREATE INDEX "footer_link_groups_parent_id_idx" ON "footer_link_groups" USING btree ("_parent_id");
  CREATE INDEX "settings_business_opening_hours_days_order_idx" ON "settings_business_opening_hours_days" USING btree ("order");
  CREATE INDEX "settings_business_opening_hours_days_parent_idx" ON "settings_business_opening_hours_days" USING btree ("parent_id");
  CREATE INDEX "settings_business_opening_hours_order_idx" ON "settings_business_opening_hours" USING btree ("_order");
  CREATE INDEX "settings_business_opening_hours_parent_id_idx" ON "settings_business_opening_hours" USING btree ("_parent_id");
  CREATE INDEX "reviews_show_on_site_idx" ON "reviews" USING btree ("show_on_site");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "footer_link_group_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_link_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "settings_business_opening_hours_days" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "settings_business_opening_hours" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "footer_link_group_links" CASCADE;
  DROP TABLE "footer_link_groups" CASCADE;
  DROP TABLE "settings_business_opening_hours_days" CASCADE;
  DROP TABLE "settings_business_opening_hours" CASCADE;
  DROP INDEX "reviews_show_on_site_idx";
  ALTER TABLE "reviews" DROP COLUMN "show_on_site";
  ALTER TABLE "settings" DROP COLUMN "enquiry_email";
  ALTER TABLE "settings" DROP COLUMN "business_street_address";
  ALTER TABLE "settings" DROP COLUMN "business_address_locality";
  ALTER TABLE "settings" DROP COLUMN "business_address_region";
  ALTER TABLE "settings" DROP COLUMN "business_postal_code";
  ALTER TABLE "settings" DROP COLUMN "business_latitude";
  ALTER TABLE "settings" DROP COLUMN "business_longitude";
  ALTER TABLE "settings" DROP COLUMN "business_area_served";
  ALTER TABLE "settings" DROP COLUMN "gtm_id";
  ALTER TABLE "settings" DROP COLUMN "ga4_id";
  ALTER TABLE "settings" DROP COLUMN "meta_pixel_id";
  ALTER TABLE "settings" DROP COLUMN "consent_heading";
  ALTER TABLE "settings" DROP COLUMN "consent_text";
  ALTER TABLE "settings" DROP COLUMN "consent_accept_label";
  ALTER TABLE "settings" DROP COLUMN "consent_reject_label";
  ALTER TABLE "settings" DROP COLUMN "consent_manage_label";
  ALTER TABLE "settings" DROP COLUMN "consent_save_label";
  ALTER TABLE "settings" DROP COLUMN "consent_necessary_label";
  ALTER TABLE "settings" DROP COLUMN "consent_necessary_text";
  ALTER TABLE "settings" DROP COLUMN "consent_analytics_label";
  ALTER TABLE "settings" DROP COLUMN "consent_analytics_text";
  ALTER TABLE "settings" DROP COLUMN "consent_marketing_label";
  ALTER TABLE "settings" DROP COLUMN "consent_marketing_text";
  ALTER TABLE "settings" DROP COLUMN "consent_policy_label";
  ALTER TABLE "settings" DROP COLUMN "consent_policy_url";
  ALTER TABLE "settings" DROP COLUMN "consent_settings_link_label";
  DROP TYPE "public"."enum_settings_business_opening_hours_days";`)
}

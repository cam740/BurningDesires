import * as migration_20261129_011046_initial from './20261129_011046_initial';
import * as migration_20261202_084423_redesign_optional_fields from './20261202_084423_redesign_optional_fields';
import * as migration_20261202_093506_design_blocks from './20261202_093506_design_blocks';
import * as migration_20261202_100004_area_hero from './20261202_100004_area_hero';
import * as migration_20261202_120000_design_content from './20261202_120000_design_content';
import * as migration_20261202_130000_location_hero_assets from './20261202_130000_location_hero_assets';
import * as migration_20261202_140000_reupload_missing_blobs from './20261202_140000_reupload_missing_blobs';
import * as migration_20261202_150000_gas_hero_tiles from './20261202_150000_gas_hero_tiles';
import * as migration_20261202_160000_location_design_layouts from './20261202_160000_location_design_layouts';
import * as migration_20261202_205626_audit_fields from './20261202_205626_audit_fields';
import * as migration_20261203_100000_enquiry_emails from './20261203_100000_enquiry_emails';
import * as migration_20261203_110000_repair_overwritten_media from './20261203_110000_repair_overwritten_media';
import * as migration_20261203_120000_restore_missing_pages from './20261203_120000_restore_missing_pages';
import * as migration_20261203_130000_seo_content_fixes from './20261203_130000_seo_content_fixes';
import * as migration_20261207_092633_design_v2_schema from './20261207_092633_design_v2_schema';
import * as migration_20261207_100000_design_v2_content from './20261207_100000_design_v2_content';
import * as migration_20261207_140000_home_reviews_link from './20261207_140000_home_reviews_link';
import * as migration_20261207_160000_reupload_missing_blobs_v2 from './20261207_160000_reupload_missing_blobs_v2';

export const migrations = [
  {
    up: migration_20261129_011046_initial.up,
    down: migration_20261129_011046_initial.down,
    name: '20261129_011046_initial',
  },
  {
    up: migration_20261202_084423_redesign_optional_fields.up,
    down: migration_20261202_084423_redesign_optional_fields.down,
    name: '20261202_084423_redesign_optional_fields',
  },
  {
    up: migration_20261202_093506_design_blocks.up,
    down: migration_20261202_093506_design_blocks.down,
    name: '20261202_093506_design_blocks',
  },
  {
    up: migration_20261202_100004_area_hero.up,
    down: migration_20261202_100004_area_hero.down,
    name: '20261202_100004_area_hero',
  },
  {
    up: migration_20261202_120000_design_content.up,
    down: migration_20261202_120000_design_content.down,
    name: '20261202_120000_design_content',
  },
  {
    up: migration_20261202_130000_location_hero_assets.up,
    down: migration_20261202_130000_location_hero_assets.down,
    name: '20261202_130000_location_hero_assets',
  },
  {
    up: migration_20261202_140000_reupload_missing_blobs.up,
    down: migration_20261202_140000_reupload_missing_blobs.down,
    name: '20261202_140000_reupload_missing_blobs',
  },
  {
    up: migration_20261202_150000_gas_hero_tiles.up,
    down: migration_20261202_150000_gas_hero_tiles.down,
    name: '20261202_150000_gas_hero_tiles',
  },
  {
    up: migration_20261202_160000_location_design_layouts.up,
    down: migration_20261202_160000_location_design_layouts.down,
    name: '20261202_160000_location_design_layouts',
  },
  {
    up: migration_20261202_205626_audit_fields.up,
    down: migration_20261202_205626_audit_fields.down,
    name: '20261202_205626_audit_fields',
  },
  {
    up: migration_20261203_100000_enquiry_emails.up,
    down: migration_20261203_100000_enquiry_emails.down,
    name: '20261203_100000_enquiry_emails',
  },
  {
    up: migration_20261203_110000_repair_overwritten_media.up,
    down: migration_20261203_110000_repair_overwritten_media.down,
    name: '20261203_110000_repair_overwritten_media',
  },
  {
    up: migration_20261203_120000_restore_missing_pages.up,
    down: migration_20261203_120000_restore_missing_pages.down,
    name: '20261203_120000_restore_missing_pages',
  },
  {
    up: migration_20261203_130000_seo_content_fixes.up,
    down: migration_20261203_130000_seo_content_fixes.down,
    name: '20261203_130000_seo_content_fixes',
  },
  {
    up: migration_20261207_092633_design_v2_schema.up,
    down: migration_20261207_092633_design_v2_schema.down,
    name: '20261207_092633_design_v2_schema',
  },
  {
    up: migration_20261207_100000_design_v2_content.up,
    down: migration_20261207_100000_design_v2_content.down,
    name: '20261207_100000_design_v2_content',
  },
  {
    up: migration_20261207_140000_home_reviews_link.up,
    down: migration_20261207_140000_home_reviews_link.down,
    name: '20261207_140000_home_reviews_link',
  },
  {
    up: migration_20261207_160000_reupload_missing_blobs_v2.up,
    down: migration_20261207_160000_reupload_missing_blobs_v2.down,
    name: '20261207_160000_reupload_missing_blobs_v2',
  },
];

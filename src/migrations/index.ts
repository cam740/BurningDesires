import * as migration_20261129_011046_initial from './20261129_011046_initial';
import * as migration_20261202_084423_redesign_optional_fields from './20261202_084423_redesign_optional_fields';
import * as migration_20261202_093506_design_blocks from './20261202_093506_design_blocks';
import * as migration_20261202_120000_design_content from './20261202_120000_design_content';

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
    name: '20261202_093506_design_blocks'
  },
  {
    up: migration_20261202_120000_design_content.up,
    down: migration_20261202_120000_design_content.down,
    name: '20261202_120000_design_content',
  },
];

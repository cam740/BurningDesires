import * as migration_20261129_011046_initial from './20261129_011046_initial';
import * as migration_20261202_084423_redesign_optional_fields from './20261202_084423_redesign_optional_fields';

export const migrations = [
  {
    up: migration_20261129_011046_initial.up,
    down: migration_20261129_011046_initial.down,
    name: '20261129_011046_initial',
  },
  {
    up: migration_20261202_084423_redesign_optional_fields.up,
    down: migration_20261202_084423_redesign_optional_fields.down,
    name: '20261202_084423_redesign_optional_fields'
  },
];

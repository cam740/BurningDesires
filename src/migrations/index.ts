import * as migration_20261129_011046_initial from './20261129_011046_initial';

export const migrations = [
  {
    up: migration_20261129_011046_initial.up,
    down: migration_20261129_011046_initial.down,
    name: '20261129_011046_initial'
  },
];

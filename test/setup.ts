import { rm } from 'fs/promises';
import { join } from 'path';

global.beforeEach(async () => {
  try {
    const dbPath = join(__dirname, '..', 'test.sqlite');
    console.log(dbPath);
    await rm(dbPath);
  } catch (error) {
    console.log('No db file to delete');
  }
});

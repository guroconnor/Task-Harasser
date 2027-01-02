import { db } from './db';

export async function InitializeDatabase() {
  await db.execAsync(`
      CREATE TABLE IF NOT EXISTS tasks (
      id TEXT PRIMARY KEY NOT NULL,
      title TEXT NOT NULL,
      type TEXT NOT NULL,
      due_date TEXT NOT NULL,
      minute INTEGER NOT NULL,
      status TEXT
    );
  `);
}

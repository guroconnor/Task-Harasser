import { db } from './db'

//needs error handling

export async function getTasks() {
  try {
  return await db.getAllAsync(`
    SELECT id, title, due_date FROM tasks ORDER BY minute ASC
  `);
  }

  catch (error) {
    console.log("Failed Getting Tasks");
  }
}

//Status, type hard coded for now
export async function addTask(id:string, title: string, due_date: string, minute: number) 
{
  await db.runAsync(`
    INSERT INTO tasks (id, title, type, due_date, status, minute)
    VALUES (?, ?, ' ', ?, ' ', ?)
  `, id, title, due_date, minute);
}

export async function deleteTask(id: string) {
  await db.runAsync(`
    DELETE FROM tasks WHERE id = ?
  `, id);
}
//only for testing
export async function wipeTable() {
  await db.runAsync('DROP TABLE IF EXISTS tasks;');
}
//UPDATE functions here...

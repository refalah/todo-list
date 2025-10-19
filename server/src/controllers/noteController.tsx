// import { sql } from "bun";
// // Uses PostgreSQL if DATABASE_URL is not set or is a PostgreSQL URL
// await sql`SELECT ...`;
await import("dotenv/config");
import { SQL } from "bun";
const pg = new SQL(`postgres://${process.env.DB_USER}:${process.env.DB_PASS}@localhost:5432/${process.env.DB_NAME}`);

export const getAllNotes = async () => {
    const notes = await pg`SELECT * FROM tasks`;
    return notes;
};

export const createNote = async (req: any) => {
    const body = await req.json();
    await pg`INSERT INTO tasks (content, status) VALUES (${body?.content}, 'pending')`;
    return "Successfully Created";  
};

export const updateNote = async (req: any, id: String) => {
    const body = await req.json();
    await pg`UPDATE tasks SET content = ${body?.content} WHERE id=${id}`;
    return "Successfully Updated";  
};

export const updateStatus = async (req: any, id: String) => {
    const body = await req.json();
    let newStatus;
    if (body?.status === 'pending'){
        newStatus = 'completed'
    } else {
        newStatus = 'pending'
    }
    await pg`UPDATE tasks SET status = ${newStatus} WHERE id=${id}`;
    return "Status Updated";  
};

export const getNoteById = async (id: String) => {
    const note = await pg`SELECT * FROM tasks WHERE id=${id} LIMIT ${1}`;
    return note[0];
};

export const deleteNoteById = async (id: String) => {
    const note = await pg`DELETE FROM tasks WHERE id=${id}`;
    return note[0];
};

import { serve } from "bun";
import index from "./index.html";
import { createNote, deleteNoteById, getAllNotes, getNoteById, updateNote, updateStatus } from "./controllers/noteController";

const server = serve({
  routes: {
    // Serve index.html for all unmatched routes.
    "/*": index,

    "/api/notes/create": {
      async POST(req) {
        try {
          const data = await createNote(req);
          return Response.json({
            data,
          });
        } catch (error) {
          console.error(error)
          return new Response(
            JSON.stringify({ error: "Internal Server Error" }),
            { status: 500, headers: { "Content-Type": "application/json" } }
          );
        }
      },
    },
    "/api/notes/": {
      async GET() {
        try {
          const data = await getAllNotes();
          return Response.json({
            data,
          });
        } catch (error) {
          console.error(error)
          return new Response(
            JSON.stringify({ error: "Internal Server Error" }),
            { status: 500, headers: { "Content-Type": "application/json" } }
          );
        }
      },
    },

    "/api/notes/:id": {
      async GET(req) {
        try {
          const data = await getNoteById(req.params.id);
          return Response.json({
            data,
          });
        } catch (error) {
          console.error(error)
          return new Response(
            JSON.stringify({ error: "Internal Server Error" }),
            { status: 500, headers: { "Content-Type": "application/json" } }
          );
        }
      },
      async PUT(req) {
        try {
          const data = await updateNote(req, req.params.id);
          return Response.json({
            data,
          });
        } catch (error) {
          console.error(error)
          return new Response(
            JSON.stringify({ error: "Internal Server Error" }),
            { status: 500, headers: { "Content-Type": "application/json" } }
          );
        }
      },
      async DELETE(req) {
        try {
          await deleteNoteById(req.params.id);
          return Response.json({
            message: `Successfully Deleted`,
          });
        } catch (error) {
          console.error(error)
          return new Response(
            JSON.stringify({ error: "Internal Server Error" }),
            { status: 500, headers: { "Content-Type": "application/json" } }
          );
        }
      },
    },

    "/api/notes/status/:id": {      
      async PUT(req) {
        try {
          const data = await updateStatus(req, req.params.id);
          return Response.json({
            data,
          });
        } catch (error) {
          console.error(error)
          return new Response(
            JSON.stringify({ error: "Internal Server Error" }),
            { status: 500, headers: { "Content-Type": "application/json" } }
          );
        }
      },
    },
  },

  development: process.env.NODE_ENV !== "production" && {
    // Enable browser hot reloading in development
    hmr: true,

    // Echo console logs from the browser to the server
    console: true,
  },
});

console.log(`🚀 Server running at ${server.url}`);

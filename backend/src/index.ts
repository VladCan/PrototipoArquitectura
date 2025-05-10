import app from "./app";
Bun.serve({
    port: 3001, // defaults to $BUN_PORT, $PORT, $NODE_PORT otherwise 3000
    hostname: "127.0.0.1", // defaults to "0.0.0.0"
    fetch: app.fetch
  });
console.log("Server running");
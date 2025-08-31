import WebSocket from "ws";
import { client } from "@repo/db/client";

const wss = new WebSocket.Server({ port: 3001 });

wss.on("connection", async (ws) => {
  const user = await client.users.create({
    data: {
      username: "test",
      password: "test",
    },
  });
  ws.send(JSON.stringify(user));
  console.log("Client connected");
});

wss.on("error", (error) => {
  console.error(error);
});

wss.on("close", () => {
  console.log("Client disconnected");
});

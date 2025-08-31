import express from "express";
import { client } from "@repo/db/client";
const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.post("/signup", (req, res) => {
  const { username, password } = req.body;
  const user = client.users.create({
    data: { username, password },
  });
  res.json(user);
});

app.listen(3002, () => {
  console.log("Server is running on port 3002");
});

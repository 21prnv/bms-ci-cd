import { client } from "@repo/db/client";

export default async function Home() {
  const user = await client.users.findFirst();
  console.log(user);
  return (
    <div>
      <h1>Hello World</h1>
      <p>{user?.username}</p>
    </div>
  );
}

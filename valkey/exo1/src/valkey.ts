import { GlideClient, TimeUnit } from "@valkey/valkey-glide";

const valkey = await GlideClient.createClient({
  addresses: [{
    host: process.env.VALKEY_HOST!,
    port: 6379,
  }],
});

await valkey.incr("product:1:views");

await valkey.hset("session:abc", {
  userId: "user:1",
  role: "customer",
});

await valkey.lpush("user:1:recent:products", ["product:1"]);
await valkey.ltrim("user:1:recent:products", 0, 19);

await valkey.sadd("online:users", ["user:1"]);
await valkey.sismember("online:users", "user:1");

await valkey.zincrby("products:views", 1, "product:1");

await valkey.set(
  "cache:product:1",
  JSON.stringify({
    id: "product:1",
    name: "Laptop Pro 14",
    price: 1499,
  }),
  {
    expiry: {
      type: TimeUnit.Seconds,
      count: 60,
    },
  },
);

valkey.close();

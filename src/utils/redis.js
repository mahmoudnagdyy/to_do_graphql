import { createClient } from "redis";

const client = createClient({
    username: "default",
    password: "MmTZVinw8lSbxBBPse5yLGjhtHUHvbjR",
    socket: {
        host: "redis-10547.c44.us-east-1-2.ec2.redns.redis-cloud.com",
        port: 10547,
    },
});

export const redisConnect = async () => {
    await client.connect();
}

export const getClient = () => {
    return client
}

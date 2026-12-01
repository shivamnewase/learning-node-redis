import Redis from "ioredis";

export const client = new Redis({ url: `redis://${process.env.REDIS_URI}:${process.env.REDIS_PORT}` });

client.on('error', (err) => {
    console.log('REDIS ERROR:', err)
});

client.on('connect', () => {
    console.log('REDIS CONNECTION ESTABLISHED SUCCESSFULLY ... ');
    console.log(`REDIS PORT:${process.env.REDIS_PORT}`);
});

client.on('ready', () => {
    console.log('redis is ready to use')
});

client.on('end', () => {
    console.log('Connection closed')
});


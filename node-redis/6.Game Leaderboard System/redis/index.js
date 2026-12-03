import {Redis} from "ioredis";


// if (!process.env.REDIS_URI || !process.env.REDIS_PORT) {
//     throw new Error("Redis environment variables are missing");
// };

export const client = new Redis({
    port:process.env.REDIS_PORT,
    host:process.env.REDIS_URI
});

client.on('error', (err)=>{
    console.log(err)
});

client.on('connect', ()=>{
    console.log('REDIS CONNECTED SUCCESSFULLY')
});

client.on('ready',()=>{
    console.log('REDIS IS READY')
});

client.on('end', ()=>{
    console.log('connection closed');
})
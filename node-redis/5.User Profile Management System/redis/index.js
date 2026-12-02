import {Redis} from "ioredis";

export const client = new Redis({
    port:process.env.REDIS_PORT ||  6379, 
    host: process.env.REDIS_URI
});

client.on('error', (err)=>{
    console.log(err)
});

client.on('connect', ()=>{
     console.log('REDIS CONNECTION ESTABLISHED SUCCESSFULLY ... ');
    console.log(`REDIS PORT:${process.env.REDIS_PORT}`);
});

client.on('ready', ()=>{
     console.log('redis is ready to use');
});

client.on('end', ()=>{
    console.log('connection closed');
});
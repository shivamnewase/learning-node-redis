const {createClient} = require('redis');



const client = createClient({url:`redis://${process.env.REDIS_URI}:${process.env.REDIS_PORT}`});


client.on('error', (err)=>{
    console.log("REDIS ERROR:",err)
});

client.on('connect', ()=>{
   console.log("REDIS CONNECTION SUCCESSFULLY ESTABLISHED ...");
    console.log('☑️ ☑️ ☑️')
});

client.on('ready', ()=>{
    console.log('Ready to use')
});

client.on('end', ()=>{
console.log('Connection closed')
});

module.exports = client;
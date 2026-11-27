require('dotenv').config();
const express = require('express');
const cors = require('cors');
const router = require('./routes/index.route');
const client = require('./redis');


const app = express();



app.use(cors());
app.use(express.json());

app.use("/api", router);


app.listen(process.env.PORT, async()=>{
    console.log('SERVER CONNECTED SUCCESSFULLY ...');
    console.log(`SERVER RUNNING ON PORT ${process.env.PORT}`);
    console.log('PORT 3️⃣ 0️⃣ 0️⃣ 1️⃣');
    await client.connect();
})


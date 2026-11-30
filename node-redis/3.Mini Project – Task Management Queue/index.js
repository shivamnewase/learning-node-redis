
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { ROUTER } = require('./router/index.routes');
const client = require('./redis');
const app = express();



app.use(cors());
app.use(express.json());



app.use('/api', ROUTER);

// app.use('/health', (req, res)=>{
//     res.status(200).json({message:"Sucess"})
// });


app.listen(process.env.PORT, async()=>{
    console.log(`server listen on port ${process.env.PORT}`);
    await client.connect();
})
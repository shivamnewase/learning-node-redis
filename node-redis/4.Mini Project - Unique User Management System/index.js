import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import {appRouter}  from "./router/index.routes.js";
import { client } from "./redis/index.js";

const app = express();


app.use(cors());
app.use(express.json());


// app.use('/health',(req, res)=>{
//     res.status(200).json({message:"Health is Ok..."});
// });

app.use('/api', appRouter)


async function startServer() {
    try {
       
        await client.ping();

        console.log("Redis connection verified!");

        app.listen(process.env.PORT, () => {
            console.log(`Server running on port: ${process.env.PORT}`);
        });

    } catch (error) {
        console.error("Failed to connect to Redis:", error);
        process.exit(1);
    }
}

startServer();
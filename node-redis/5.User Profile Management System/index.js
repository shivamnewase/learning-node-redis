import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import { client } from "./redis/index.js";
import { appRouter } from "./router/index.route.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api', appRouter);
// app.use('/health', (req, res)=>{
//     res.json({message:"health is okay"})
// });


(async()=>{
    try {
        
        await client.ping();
        console.log("Redis connection verified!");
        console.log('-------------------***----------------------')
        app.listen(process.env.PORT || 3005, ()=>{
            console.log(`server running on port ${process.env.PORT || '3005'}`)
        });
        

    } catch (err) {
        console.error("Failed to connect to Redis:", err);
        console.error("Failed to connect to Server:", err);
        process.exit(1)
    }
})();
import dotenv from "dotenv";
dotenv.config()
import express from "express";
import cors from "cors";
import { client } from "./redis/index.js";
import { appRouter } from "./router/index.route.js";



const app = express();

app.use(cors());
app.use(express.json());


app.use('/api', appRouter);
// app.use('/health', (req, res)=>{
//     res.json({message:"health is ok"})
// });


(async()=>{
    try {
        await client.ping();
        console.log("Redis connection verified!");
        console.log('-------------------***----------------------')
        app.listen(process.env.PORT || 3005, ()=>{
            console.log('server running on port', process.env.PORT)
        })
    } catch (err) {
        console.log(err);
        process.exit(1)
    }
})();
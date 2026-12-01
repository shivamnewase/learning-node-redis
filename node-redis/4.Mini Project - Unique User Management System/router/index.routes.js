import express from "express";
import {router} from "./userManagement.routes.js"

export const appRouter = express();


appRouter.use('/user', router)
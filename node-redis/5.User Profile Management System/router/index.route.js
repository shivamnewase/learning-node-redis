import express from "express";
import { uerRouter } from "./user.management.route.js";



export const appRouter = express();

appRouter.use('/user', uerRouter);
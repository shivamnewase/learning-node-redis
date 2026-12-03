import express from "express";
import { gameRouter } from "./game.route.js";

export const appRouter = express();

appRouter.use('/game', gameRouter);



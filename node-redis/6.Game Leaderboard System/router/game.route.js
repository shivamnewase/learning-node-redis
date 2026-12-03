import express from "express";
import { ADDPLAYER, UPDATEPLAYERSCORE, GETLEADERBOARD, GETTOPPLAYER, GETPLAYERRANK, DELETEPLAYER } from "../controller/index.controller.js";

export const gameRouter = express.Router();

gameRouter.post('/players', ADDPLAYER);
gameRouter.post('/players/:name/score', UPDATEPLAYERSCORE);
gameRouter.get('/leaderboard', GETLEADERBOARD);
gameRouter.get('/leaderboard/top', GETTOPPLAYER);
gameRouter.get('/players/:name/rank', GETPLAYERRANK);
gameRouter.delete('/players/:name', DELETEPLAYER)


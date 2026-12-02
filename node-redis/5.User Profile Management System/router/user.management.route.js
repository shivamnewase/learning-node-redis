import express from "express";
import { ADDUSER, GETALLUSER, GETUSER , UPDATEUSER, DELETEUSER, USEREFIELDEXIST} from "../controller/index.controller.js";

export const uerRouter = express.Router();


uerRouter.post('/add-user', ADDUSER);
uerRouter.get('/user/:id', GETALLUSER);
uerRouter.get('/user/:id/:field', GETUSER);
uerRouter.put('/update-user/:id', UPDATEUSER);
uerRouter.delete('/delete-user/:id/:field', DELETEUSER);
uerRouter.get('/check-user/:id/:field', USEREFIELDEXIST)
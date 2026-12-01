import express from "express";
import { ADDUSER, GETUSER, DELETEUSER, CHECKUSER, GETUSERCOUNT } from "../controller/index.js";


export const router = express.Router();


router.post('/add-user', ADDUSER);
router.get('/users', GETUSER);
router.delete('/remove-user', DELETEUSER);
router.get('/check-user/:id', CHECKUSER);
router.get('/user-count', GETUSERCOUNT);
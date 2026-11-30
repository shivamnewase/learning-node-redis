
const express = require('express');
const taskRouter = express.Router();
const { ADDTASK, GETTASK, PROCESSTASK, GETALLTASK ,REMOVETASK, REMOVELASTTASK} = require('../controller');



taskRouter.post('/add-task', ADDTASK);
taskRouter.get('/get-tasks', GETTASK);
taskRouter.post('/process-task', PROCESSTASK);
taskRouter.get('/task-count', GETALLTASK);
taskRouter.post('/remove-task', REMOVETASK);
taskRouter.delete('/trim-tasks', REMOVELASTTASK);



module.exports = taskRouter;
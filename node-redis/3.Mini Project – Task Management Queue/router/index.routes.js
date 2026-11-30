const express = require('express');
const taskRouter = require('./tasks.routes');
const router = express();




router.use('/tasks', taskRouter);


module.exports = {ROUTER:router}



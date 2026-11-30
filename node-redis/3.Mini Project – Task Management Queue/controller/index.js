const {addTask, getTask, processTask, getAllTask, deleteTask, removeLastTask} = require('./tasks.controller');

module.exports = {
    ADDTASK:addTask,
    GETTASK:getTask,
    PROCESSTASK:processTask,
    GETALLTASK:getAllTask,
    REMOVETASK:deleteTask,
    REMOVELASTTASK:removeLastTask
}

const client = require('../redis')

async function addTask(req, res) {
    try {
        const {task} = req.body;
        if(!task){
            return res.status(400).json({message:"task is required"});
        };
        const value = await client.rPush("tasks", task);
        if(value){
            return res.status(200).json({message:"Task created successfully..."});
        }
    } catch (err) {
        console.error(err);
        return res.status(500).json({message:"Internal server error", error:err})
    }
};




async function getTask(req, res) {
    try {
       
        const value = await client.lRange("tasks", 0, -1);
   
        console.log('value',value)
        if(!value.length){
            return res.status(200).json({message:"Empty Tasks"});
        }
        return res.status(200).json({data:{task:value},message:"Task created successfully..."});
    } catch (err) {
        console.error(err);
        return res.status(500).json({message:"Internal server error", error:err})
    }
};


async function processTask(req, res) {
    try {
       
        const value = await client.lPop("tasks");
        if(!value){
        return res.status(200).json({message:"There is not task for process"});
        }
        return res.status(200).json({message:"Task processed", "task":value});
    } catch (err) {
        console.error(err);
        return res.status(500).json({message:"Internal server error", error:err})
    }
};

async function getAllTask(req, res) {
    try {
         const value = await client.lLen("tasks");
         
        if(!value){
        return res.status(200).json({message:"There is not task"});
        }
        return res.status(200).json({message:"success", "total":value});
    } catch (error) {
        console.error(err);
        return res.status(500).json({message:"Internal server error", error:err})
    }
};

async function deleteTask(req, res) {
    try {
        
        const {task} = req.body;
        console.log('task',task)
         if(!task){
            return res.status(400).json({message:"task is required"});
        };
        const value = await client.lRem('tasks', 1, task);
        console.log('value',value)
        if(!value){
            return res.status(200).json({message:"There is no task to delete"});
        }
        return res.status(200).json({message:"Task deleted successfully"})
    } catch (err) {
        return res.status(500).json({message:"Internal server error", error:err})
    }
};

async function removeLastTask(req, res) {
    try {
        const length =  await client.lLen('tasks');
        console.log('length',length)
       if (length === 0) {
            return res.status(400).json({
                message: "There are no tasks in the list"
            });
        }
        await client.lTrim("tasks", 0, length - 2);

        return res.status(200).json({
            message: "Last task removed successfully"
        });
    } catch (err) {
          return res.status(500).json({
            message: "Internal server error",
            error: err.message
        });
    }
}

module.exports = {
    addTask,
    getTask,
    processTask,
    getAllTask,
    deleteTask,
    removeLastTask
}
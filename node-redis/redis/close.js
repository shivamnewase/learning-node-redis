const client = require("./index")



const closeConnection = async()=>{
    try{
        if(client.isOpen){
            client.quit();
        }
    }catch(err){
        console.error(err)
    }
};
module.exports =closeConnection;
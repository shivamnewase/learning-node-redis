import { client } from "../redis/index.js";


function USER(id) {
    return `users:${id}`
}
export async function addUser(req, res) {
    try {
        const {id, name, age, email, city, role} = req.body;

        if(!id || !name || !email){
            return res.status(400).json({"meesage":"field are required"});
        };

        const user = {name, age, email, city, role};
        const value  = await client.hset(USER(id), user);
        console.log('value',value);
        res.status(200).json({"message":"success"});
    } catch (err) {
        console.error(err);
        res.status(500).json({"message":'Internal Server Error'})
    }
    
};


export async function getAllUser(req, res) {
    try {
        const {id} = req.params;
        const value = await client.hgetall(USER(id));
        console.log('value',value)
        res.status(200).json({"success":true, "message":"Sucess", "data":value});
    } catch (err) {
        console.error("error",err);
        res.status(500).json({"message":'Internal Server Error'})
    }
    
};


export async function getUser(req, res) {
    try {
        const {id, field} = req.params;
        const value = await client.hget(USER(id), field);
      if (value === null) {
            return res.status(404).json({
                success: false,
                message: "Field not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: value
        });

       
    } catch (err) {
        console.error("error",err);
        res.status(500).json({message:'Internal Server Error'})
    }
    
};


export async function updateUser(req, res) {
    try {
        const {id} = req.params;
        const {name, email, age, city, role} = req.body;

        const userExist = await client.exists(USER(id));
        if (!userExist) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        const users = await client.keys("user:*");
       
        for (const userKey of users) {
            if (userKey !== USER(id)) {
                const emailExist = await client.hexists(userKey, email);

                if (emailExist) {
                    return res.status(409).json({
                        success: false,
                        message: "Email already exists"
                    });
                }
            }
        }

        await client.hset(USER(id), {
            name,
            email,
            age: String(age),
            city,
            role
        });
       
          return res.status(200).json({
            success: true,
            message: "User updated successfully"
        });

        
    } catch (err) {
        console.error("error",err);
        res.status(500).json({message:'Internal Server Error'})
    }
    
};



export async function deleteUser(req, res) {
    try {
        const {id, field} = req.params;
        
        console.log(req.params);

         const userExist = await client.exists(USER(id));

        if (!userExist) {
            return res.status(404).json({
                success: false,
                message: "user not found"
            });
        }
        const fieldExist = await client.hexists(USER(id), field);

        if (!fieldExist) {
            return res.status(404).json({
                success: false,
                message: "field not found"
            });
        }
        

        const val = await client.hdel(USER(id), field);
        if(val===1){

            return res.status(200).json({
              success: true,
              message: `${field} field delte successfully`
          });
        }

        
    } catch (err) {
        console.error("error",err);
        res.status(500).json({message:'Internal Server Error'})
    }
    
};



export async function existUser(req, res) {
    try {
        const {id, field} = req.params;
        
        console.log(req.params);

         const userExist = await client.exists(USER(id));

        if (!userExist) {
            return res.status(404).json({
                success: false,
                message: "user not found"
            });
        }
        const fieldExist = await client.hexists(USER(id), field);
        console.log('fieldExist',fieldExist)

        if (!fieldExist) {
            return res.status(404).json({
                success: false,
                message: `${field} field is not Exist`
            });
        }
        
            return res.status(200).json({
              success: true,
              message: `${field} field is Exist`
          });
    

        
    } catch (err) {
        console.error("error",err);
        res.status(500).json({message:'Internal Server Error'})
    }
    
};








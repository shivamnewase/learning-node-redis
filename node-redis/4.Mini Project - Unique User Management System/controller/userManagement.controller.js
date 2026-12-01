
import { client } from "../redis/index.js";


function users() {
    return `Users`
}



export async function addUser(req, res) {
    try {
        const { userId } = req.body;
        if (!userId) {
            return res.status(400).json({ message: "User id is required to add user" });
        }
        const value = await client.sadd(users(), userId);

        if (value == 1) {
            return res.status(200).json({
                "success": true,
                "message": "User added successfully"
            }
            )
        }
        return res.status(200).json({
            "success": true,
            "message": "User already exists"
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Internal server error" });
    }
}


export async function getUser(req, res) {
    try {

        const value = await client.smembers(users());
        console.log({ value }, value)
        if (value.length) {
            return res.status(200).json({
                "success": true,
                "message": "success",
                users: value
            }
            )
        }
        return res.status(200).json({
            "success": false,
            "message": "User Not exists "
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Internal server error" });
    }
};



export async function deleteUser(req, res) {
    try {
        const { userId } = req.body
        if (!userId) {
            return res.status(400).json({
                "success": true,
                "message": "User Id is required"
            });
        }
        const value = await client.srem(users(), userId);
        console.log({ value }, value)
        if (value) {
           return res.status(200).json({
    success: true,
    message: "User deleted successfully",
    removed: value
});

        }
        return res.status(200).json({
            "success": false,
            "message": "User Not exists "
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Internal server error" });
    }
};


export async function checkUser(req, res) {
    try {
        const userId = req.params.id;
        console.log(userId)
        if (!userId) {
            return res.status(200).json({
                "success": true,
                "message": "User Id is required"
            });
        }
        const value = await client.sismember(users(), userId);

        if (value === 1) {
            return res.status(200).json({
                success: true,
                exists: true,
                message: "User exists"
            });
        };

        return res.status(404).json({
            success: false,
            exists: false,
            message: "User does not exist"
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Internal server error" });
    }
};





export async function getUserCount(req, res) {
    try {
        const value = await client.scard(users());

        return res.status(200).json({
            success: true,
            message: "User count retrieved successfully",
            count: value
        });

    } catch (err) {
        console.error(err);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}

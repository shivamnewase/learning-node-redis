import { client } from "../redis/index.js";


function game_leaderboard(){
    return `game_leaderboard`
}

function PLAYER(name){
    return`${name}`
}


function createPlayerObj(val){
    const leaderboard = [];
     for (let i = 0; i < val.length; i += 2) {
            leaderboard.push({
                name: val[i],
                score: Number(val[i + 1])
            });
        }
    return leaderboard;
}


export async function addPlayer(req, res) {
    try {
    const {name} = req.body;

    if (!name || typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
            success: false,
            message: "Valid player name is required"
        });
    }

    const value = await client.zadd(game_leaderboard(), 0 , PLAYER(name));
   
    if(value ===1){
        return res.status(200).json({success:true, message:"player added successfully"})
    }

    return res.status(400).json({success:false, message:"Player already Exist"})
    } catch (err) {
        console.error(err);
        res.status(500).json({success:false, message:"Internal server erorr"});
    }
};


export async function updatePlayerScore(req, res) {
    try {
    const {name} = req.params;
    const {score} = req.body;
    
    if(!name){
        return res.status(400).json({message:"name fields are required"})
    };

    if (typeof score !== "number" || !Number.isFinite(score) || score <= 0) {
        return res.status(400).json({
            success: false,
            message: "Score must be a positive number"
        });
    }


        const exists = await client.zscore(game_leaderboard(), name);

        if (exists === null) {
            return res.status(404).json({
                success: false,
                message: "Player not found"
            });
        }

        const value = await client.zincrby(
            game_leaderboard(),
            score,
            name
        );

        return res.status(200).json({
            success: true,
            message: "Player score updated successfully",
            data: {
                name,
                score: Number(value)
            }
        });



    } catch (err) {
        console.error(err);
        res.status(500).json({success:false, message:"Internal server erorr"});
    }
};


export async function getLeaderBoard(req, res) {
    try {
    
    const value = await client.zrevrange(game_leaderboard(), 0 , -1, "WITHSCORES");
   
    if (!value.length) {
        return res.status(200).json({
            success: true,
            message: "Leaderboard is empty",
            data: []
        });
    }

    const leaderboard = createPlayerObj(value);

      return res.status(200).json({
        success: true,
        message: "Leaderboard retrieved successfully",
        data: leaderboard
    });
    } catch (err) {
        console.error(err);
        res.status(500).json({success:false, message:"Internal server erorr"});
    }
};



export async function getTopPlayer(req, res) {
    try {
    
    const value = await client.zrevrange(game_leaderboard(), 0 , 2, "WITHSCORES");
    if(value.length){
        const topLeaderboardPlayer = createPlayerObj(value)
        return  res.status(200).json({success:true, message:"success", data:topLeaderboardPlayer});
    }
        return  res.status(200).json({success:false, message:"no player in game leader board"});
    } catch (err) {
        console.error(err);
        res.status(500).json({success:false, message:"Internal server erorr"});
    }
};



export async function getPlayerRank(req, res) {
    try {
        const {name} = req.params;
        if(!name){
           return res.status(400).json({
    success: false,
    message: "Name is required"
});
        }
    const value = await client.zrevrank(game_leaderboard(), name);
    if(value === null){
       return  res.status(200).json({success:true, message:"Player is not Exist"});
    }
    return  res.status(200).json({success:true, message:"success", data:{rank:value+1, name}});
    console.log('value',value);
    } catch (err) {
        console.error(err);
        res.status(500).json({success:true, message:"Internal server erorr"});
    }
};


export async function deletePlayer(req, res) {
    try {
        const {name} = req.params;
        if(!name){
            return res.status(400).json({
                success: false,
                message: "Name is required"
            });
        }
    const value = await client.zrem(game_leaderboard(), name);
    console.log('value',value)
    if(value === 0){
       return  res.status(200).json({success:true, message:"Player is not Exist"});
    }
    return  res.status(200).json({success:true, message:"Player deleted"});
    } catch (err) {
        console.error(err);
        res.status(500).json({success:false, message:"Internal server erorr"});
    }
};












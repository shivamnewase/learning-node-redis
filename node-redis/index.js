
const closeConnection = require('./redis/close');
const client = require('./redis/index');
const USER = require('./userInfo');


async function main() {
    try {
        await client.connect();
        console.log("REDIS IS CONNECTED SUCCESSFULLY ...")
        await USER();
        // await closeConnection();
    } catch (error) {
        console.error(error)
    }
}

main();
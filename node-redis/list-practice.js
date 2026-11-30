
const client = require('./redis/index');



async function main() {
    try {
        await client.connect();
        console.log("REDIS IS CONNECTED SUCCESSFULLY ...");

    //  const values = await client.lRange('Activities', 0, -1);
    //  console.log('values', values)
     
    // LPUSH
    // const val = await client.lPush("students", "Rahul");
    // console.log(val)

    

    // RPUSH
    //  const val = await client.rPush("students", "Amit");
    // console.log(val)
       
    // LRANGE -- print all redis list using lrange
    //  const val = await client.lRange("students", 0 , -1);
    // console.log(val)

    // LPOP --- remove left value from list(1st list value)
    // const val = await client.lPop("students");
    // console.log(val)
       
    // RPOP --- remove right value from list(last list value)
    // const val = await client.rPop("students");
    // console.log(val)

    //LLEN --> given list length
    // const val = await client.lLen("students");
    // console.log(val)
     

    // LINDEX ------> name of student placed in index 1
    // const val = await client.lIndex('students', 1);
    // console.log(val)

    //LREM   --- from students remove 1st match rahul item  means remove 1 rahul from list
    // const val = await client.lRem('students', 1, "Rahul");
    // console.log(val)

    //LTRIM --- stored only that element in specified range other out of range element is remove from list 
    // const val = await client.lTrim('students', 0, 1);
    // console.log(val)

    
    } catch (error) {
        console.error(error)
    }finally{
        client.quit();
    }
}

main();
// // Using Node.js and Redis:

const client = require("../redis");

// // Store user name.
// // Store user email.
// // Store user age.
// // Retrieve all information.
// // Check whether a user exists.
// // Delete user information.

// const client = require('../redis/index');



// const delay = (ms)=> new Promise((resolve, reject)=> setTimeout(resolve, ms));

// async function storeUserName(){
//     try {
//         const [username, email, age] = await Promise.all([client.set('username', 'shivamnewase'), client.set('email', 'shivam.newase@sparklesoft.co.in'), client.set('age', 28)]);
//         if(username && email && age){
//             console.log('all data add in REDIS');
//         }
//     } catch (error) {
//       console.error(error)   
//     }
// };


// async function getUser() {    
//     try {
//         const [name, age, email] = await Promise.all([client.get(
//             'username'
//         ), client.get('age'), client.get('email')]);
//         if(name || age || email){
//             console.table({"name":name, "age":age, "email":email});
//         }else{
//             console.log('user is not exist !')
//         }
//     } catch (err) {
//         console.log(err);
//     }
// };



// async function userExist() {
//     try{
//       const value = await client.exists(['username', 'age', 'email']);
//       console.log('Exists count:', value);
//       console.log(value === 3 ? 'User exists' : 'User incomplete or missing');
//     }catch(error){
//         console.error(error);
//     }
// };


// async function deleteUser() {
//     try {
//         const val =  await client.del(['username','email', 'age']); 
//         console.log(val)
//         if(val){
//             console.log('user delete')
//         }

//     } catch (err) {
//         console.error(err)
//     }
// }


// async function USER(){
//     try{
//         await storeUserName();

//             await delay(1000)
//             await getUser();
       

//           await delay(8000)
//             await userExist();
       

//        await delay(10000)
//             await deleteUser();


//         await delay(2000)
//            await userExist();
//     }catch(err){
//         console.log(err)
//     }
// };

// module.exports = USER;








async function USER(){
    try{
    // await client.set('product', 'laptop');

        // await client.expire('product', 240);

        // const da = await client.ttl('product');
        // await client.set('otp', 987654, {
        //     EX:240
        // });
        // console.log(da)

        //   const da = await client.pTTL('otp');
      
        // console.log(da)
        // await client.SET("permannent", "Redis")

        //   await client.SET("product", 'laptop')
        //    await client.expire("product", 70)
        // const dat=  await client.TTL("product");
        // console.log(dat)

        // const dat=  await client.persist("product");
        //  console.log(dat)
         const dat=  await client.TTL("permannent");
         console.log(dat)
    }catch(err){
        console.log(err)
    }
};

module.exports = USER;
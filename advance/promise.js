// the promise is use to handle a future value
// resolve it use to show it finishes its task

const promiseone = new Promise((resolve,reject)=>{
    setTimeout(function(){
        console.log("Async task is completed");
        resolve()
    },1000)
})
// .then is use to do task when a promise is finish
promiseone.then(function(){
    console.log("promise consumed");
})

// .then(...) is attached to the Promise.
// When the task finishes(i.e., resolve() is called), this runs.
new Promise((resolve,reject)=>{
    setTimeout(function(){
        console.log("task two is completed");
        resolve();
    },2000)
}).then(function(){
    console.log("task two consumed");
})
// This is a very basic example of how you’d get and use user data from an API in real - world JavaScript.

const promisethree = new Promise((resolve,reject)=>{
  setTimeout(function(){
      resolve({ username: "sahil", password: "123" })
  },2000)
})
promisethree.then(function(user){
    console.log(user);
})
const promisefour = new Promise((resolve,reject)=>{
    setTimeout(function(){
        let error = true;
        if (!error) {
            resolve({ username: "hitesh", password: "123" }) 
        }
        else{
            reject('ERROR: Something went wrong')
        }
    },1000)
})
// chaining of then
promisefour
    .then((user) => {
        console.log(user);
        return user.username
    })
    .then((username) => {
        console.log(username);
    })
    .catch(function (error) {
        console.log(error);
    })
    .finally(() => console.log("The promise is either resolved or rejected"))

const promiseFive = new Promise(function (resolve, reject) {
    setTimeout(function () {
        let error = true
        if (!error) {
            resolve({ username: "javascript", password: "123" })
        } else {
            reject('ERROR: JS went wrong')
        }
    }, 3000)
});
// use of try and catch
// The keyword async makes the function capable of pausing using await.
async function tryconsumefive () {
    try {
        const response = await promiseFive //This line waits until promiseFive is done — just like .then() but easier to read.
        console.log(response)
    } catch (error) {
        console.log(error);
    }
}
tryconsumefive();

async function getallusers() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users')
        const data = await response.json
        // Converts the response from raw format into actual JavaScript data(JSON).
        // Again, await is used because.json() also returns a promise.
         console.log(data);
    } catch (error) {
        console.log(error);
    }
}

getallusers();

fetch('https://api.github.com/users/hiteshchoudhary')
    .then((response) => {
        return response.json()
    })
    .then((data) => {
        console.log(data);
    })
    .catch((error) => console.log(error))

// promise.all
// Run multiple Promises at the same time
// Wait until all of them finish
// Then process their combined results



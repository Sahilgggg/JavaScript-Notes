// use of this
const user ={
    username : "sahil",
    price : 200,

    welcome :  function(){
        console.log(`hello ${this.username} how are you`);
        console.log(this);

    }
}

user.welcome();
user.username = "mayank";
user.welcome();

// is this console.log show {} but on browser console this show window
// window is global object in browser and global in node
console.log(this);


//  function chai(){
//      let username = "hitesh"
//      console.log(this.username);

// let username = "hitesh" declares a local variable inside the chai function. It is not attached to this.
// So when you write this.username, it's trying to access a username property on the global object,
//  but you never set it there, so it's undefined.


 const chai = function () {
     let username = "hitesh"
     console.log(this.username);
 }

 chai()

//  arrow function
// we use { } then we have to retrun in arrow function
// const addtwo = (num1,num2)  =>{
//     return num1+num2
// }
// when we not use { } we not have to retrun 
const addthree = (num1,num2,num3) => num1 + num2 + num3

// to access an object ({ }) this brakets are used
const addtwo = (num1, num2) => ({ username: "hitesh" })
console.log(addtwo(3, 4));
console.log(addthree(1,2,3));


 


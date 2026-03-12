// here we are learning object declearation in js
const mySym = Symbol('key1');

const myuser = {

    name: "sahil",
    "full name": "Hitesh Choudhary",
    [mySym]: "mykey1",
    age: 18,
    location: "Jaipur",
    email: "hitesh@google.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]
}
// here the name : is in string type
// there are two ways to access the objects
// first
console.log(myuser.email);

// second
console.log(myuser["email"]);
// we can not access "full name" by dot so use second method
console.log(myuser["full name"]);
// for symbols
console.log( myuser[mySym]);

// object.freeze is use to not allow any change
myuser.email = "hitesh@chatgpt.com"
// Object.freeze(myuser)
myuser.email = "hitesh@microsoft.com"
// console.log(myuser);


// creating a function using the objesct
 
myuser.greeting = function(){
    console.log("hallo wie ghets anna");
}

myuser.greetingtwo = function(){
    console.log(`hallo wie ghets ${myuser.name}`);
}

console.log(myuser.greeting());
console.log(myuser.greetingtwo());
 


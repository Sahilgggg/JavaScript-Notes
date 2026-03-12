// stack and heap are form in which the data is stored
// for example the var and let are stack 
// primative datatype are stack 
// non primative datatype  are stored in heap
// example object
let firstname = "sahil";
let second = firstname;
console.log(second); 

let userone = {
    email: "sahil@gmail.com",
    upi : "sahil@yal"

}
let usertwo = userone;
usertwo.email = "mayank@gmail.com";
usertwo.upi = "mayank@yal";
console.log(usertwo);
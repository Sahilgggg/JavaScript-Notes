// her object.getOwnPropertyDescriptor is used to get the property descriptor of  Math.PI
const descripter = Object.getOwnPropertyDescriptor(Math,"PI")
console.log(descripter);
console.log(Math.PI);
// we are trying to change the value of Math.PI
Math.PI = 5
console.log(Math.PI);
// here the writable is false so we cannot change the value
const chai = {
    name: "chai",
    price:100,
    isAvialabe:true,
    orderchai:function(){
        console.log("chai is ordered");
    }
}
console.log(Object.getOwnPropertyDescriptor(chai,"name"));

// we can see we can all descriptor values are true 
// we can define it also
Object.defineProperty(chai,"name",{
    writable:false,
    enumerable:false,
})
console.log(Object.getOwnPropertyDescriptor(chai,"name"))
// so now we can also change the value of Math.PI
// but it wil throw an error because because it is non writbale and non configurable
// Object.defineProperty(Math,"PI",{
//     writable:true
// })
// Math.PI = 5;
// console.log(Math.PI);
for (let [key,value] of Object.entries(chai)) {
    if(typeof value === "function"){
        console.log(`${key}:${value}`);
    }
    
}
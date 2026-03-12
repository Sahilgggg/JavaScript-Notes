// here we are going to study about arrays
// array dicleration 
const arr = [1,2,3,4,5];
// methods 
// push and pop it oprates in backwards
arr.push(1);
console.log(arr);
arr.pop();
console.log(arr);
// shift and unshift operates in forwards
arr.unshift(9,2);
console.log(arr);
arr.shift();
console.log(arr);
// some more methods
console.log(arr.includes(9));
console.log(arr.indexOf(3));
// join function is use to make array to string
const newarr = arr.join();
console.log(newarr);
console.log(typeof newarr);
// slice, splice here we can see one thing the slice not includes the upper limit but splice includes the upper limit 
// one more thing is that slice not change the original array and splice change delete the elements from the original array

console.log("A ", arr);

const myn1 = arr.slice(1, 3)

console.log(myn1);
console.log("B ", arr);


const myn2 = arr.splice(1, 3)
console.log("C ", arr);
console.log(myn2);
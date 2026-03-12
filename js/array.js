const marvel_heros = ["thor", "Ironman", "spiderman"];
const dc_heros = ["superman", "flash", "batman"];
// here we are using push to add array it adds array within the array
//  marvel_heros.push(dc_heros);
// console.log(marvel_heros);
// console.log(marvel_heros[3][1]);

// concat is use to add elements of other array to new array 
const allHeros = marvel_heros.concat(dc_heros);
console.log(allHeros);

// another way to concat to two array by three dots
const all_new_heros = [...marvel_heros, ...dc_heros];
console.log(all_new_heros);

// if array is within the array so we use .flat function to get the original array 
const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]];

const real_another_array = another_array.flat(Infinity);
console.log(real_another_array);
// Array.functions are use for folloing
// Array.isArray use to check to give input is array or not
console.log(Array.isArray("Hitesh"));
// Array.from()is use to convert the string or number into array
console.log(Array.isArray("Hitesh"))
console.log(Array.from({ name: "hitesh" })) // interesting because is return empty array

// Array.of use to combine the elements in array
let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1, score2, score3));






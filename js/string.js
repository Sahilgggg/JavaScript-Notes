let name = 'sahil';
let repocount = 50;
// stirng concactination
console.log(name + repocount + "singh");
// string decleration
const value = new String('sahilkumarsingh');
// string functions
console.log(value[0]);
console.log(value.__proto__);
console.log(value.toUpperCase());
console.log(value.length);
console.log(value.charAt(2));
console.log(value.indexOf('k'));
// slice and substring
const newString = value.substring(0, 4)
console.log(newString);

const anotherString = value.slice(-8, 4)
console.log(anotherString);
const newname ="   sahil    ";
console.log(newname.trim());

const url = "https://hitesh.com/hitesh%20choudhary";

console.log(url.replace('%20', '-'));

console.log(url.includes('sundar'));
// here split('-') is use to split the string from - and it return array of string
console.log(value.split('-'));


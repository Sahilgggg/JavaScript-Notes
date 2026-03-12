// we are using some number functions
const score = 400;
console.log(score);
const newnum = new Number(score);
console.log(newnum);

// tofixed use to make decimals we can declare no. of digits after decimal
console.log(newnum.toFixed(1));
// tosting
console.log(newnum.toString());
// we a use toprecision to select to number of digits we want and it give the round of value
const othernumber = 121.4534625;
console.log(othernumber.toPrecision(5));
// tolocalestring is use to add comma according to number system we choose eg- we en-IN is indian
const hundreds = 10000000;
console.log(hundreds.toLocaleString('en-IN'));

// +++++++++++++++++++++++++++++++++++++ maths +++++++++++++++++++++++++++++++++++++++++++++++++++++++

// .abs for positive value
 console.log(Math.abs(-4));
//  round is use for round of
 console.log(Math.round(4.6));
//  ceil is use for max round of
 console.log(Math.ceil(4.2));
// floor is use for min round off 
 console.log(Math.floor(4.9));
//  min and max are use for min and max value
 console.log(Math.min(4, 3, 6, 8));
 console.log(Math.max(4, 3, 6, 8));
//  random is use to generate random no. between 0 and 1
console.log(Math.random());
// to increase to valuse form 1 to 9
console.log((Math.random()*10)+1);
// to take the number before decimal
console.log(Math.floor((Math.random()*10) + 1));
// if range is given 
const min = 1
const max = 6

console.log(Math.floor(Math.random() * (max - min + 1)) + min)

 




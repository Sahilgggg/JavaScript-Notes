// for of

// ["", "", ""]
// [{}, {}, {}]
const arr = [1,2,3,4,5]
for (const a of arr) {
    console.log(a);
}

const greeting = "Hello world!"
for (const greet of greeting) {
    console.log(`each char ${greet}`);
}

// ++++++++++++++++++++++++++++++++++++ MAPS +++++++++++++++++++++++++++++++++++++++++++++++++++
// have key value pair
const MAPS = new Map()
MAPS.set('IN', "India")
MAPS.set('USA', "United States of America")
MAPS.set('Fr', "France")
MAPS.set('IN', "India")
console.log(MAPS);

// to access the key we use[key] not key only
for (const [key, value] of MAPS) {
    console.log(key, ':-', value);
}
// forof for objects will not work we have to use forin
const myObject = {
    game1: 'NFS',
    game2: 'Spiderman'
}

//  for (const [key, value] of myObject) {
//      console.log(key, ':-', value);
    
//  }
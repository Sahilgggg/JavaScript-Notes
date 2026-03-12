// here we are using understanding the concept of scope
let a = 300
if (true) {
    let a = 10
    const b = 20
    // console.log("INNER: ", a);

}

 console.log(a);

//  function with in a function
function one() {
    const username = "hitesh"

    function two() {
        const website = "youtube"
        console.log(username);
    }
    // console.log(website);

    two()

}

// one()
const username = "hitesh"
if (true) {
    if (username === "hitesh") {
        const website = " youtube"
         console.log(username + website);
    }
    // console.log(website);
}

//  console.log(username);


// ++++++++++++++++++ interesting ++++++++++++++++++

// here we can see we declare the addone function and above that we are calling it and it give the output
// but int below add two function we use const to decleare the function which give scope error
// the reason is that the function decleration is stored in memory during the compile phase
// but the function expression is not stored in memory during the compile phase
console.log(addone(5))

function addone(num) {
    return num + 1
}



addTwo(5)
const addTwo = function (num) {
    return num + 2
}
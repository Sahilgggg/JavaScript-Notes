function SetUsername(username) {
    //complex DB calls
    this.username = username
    console.log("called");
}

function createUser(username, email, password) {
    // here .call is very important 
    // to get chai as username
    // call is used to call a function with a specific context
    // it is used to set the value of this keyword
    
    SetUsername.call(this, username)

    this.email = email
    this.password = password
}

const chai = new createUser("chai", "chai@fb.com", "123")
console.log(chai);
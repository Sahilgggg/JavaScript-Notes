// we use  extends to inherit properties
class User{
    constructor(username){
        this.username = username;
    }
    logMe(){
        console.log(`username is ${this.username}`)
    }
}

class Teacher extends User{
constructor(username,email,password){
    super(username)
    // super is used to call the constructor of the parent class
    // it is used to inherit properties of the parent class
    // it is used to call the constructor of the parent class

    this.email = email
    this.password = password
}

addCourse(){
    console.log(`A new couse was added bY ${this.username}`);

}

}
const chai = new Teacher("chai", "chai@teacher.com", "123")

chai.logMe()
const masalaChai = new User("masalaChai")

masalaChai.logMe()
// instanceof is used to check if an object is an instance of a class
// means it checks if the object is created from the class

console.log(chai instanceof User);
    
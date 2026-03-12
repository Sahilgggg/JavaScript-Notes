class User{
    constructor(username){
        this.username = username
    }
    logME(){
        console.log(`Username:${this.username}`);
    }
    static createId(){
        return `123`
    }
    // static methods are called on the class itself 
    // and not on the instance of the class
    // they are used to create utility functions 
    // that are related to the class but not to the instancre
    // here static method is used to create an id
}
const hitesh = new User("hitesh")
// console.log(hitesh.createId())
// the above console.log will give an error
// because createId will not be available on the instance
// we can use User.createId() because it is a class

class Teacher extends User {
    constructor(username, email) {
        super(username)
        this.email = email
    }
}

const iphone = new Teacher("iphone", "i@phone.com")
console.log(Teacher.createId());
// Teacher is class so we can call static method



let myHeros = ["thor","spiderman","ironman"]
let heropower = {
    thor : "hammer",
    spiderman:"web",
    ironman:"suit",
    getspiderpower:function(){
        console.log(`spidy power is ${this.spiderman}`);
    }
}

Object.prototype.sahil = function(){
    console.log("sahil");
}
Array.prototype.hisahil = function(){
    console.log("hi sahil");
}
// above we created to methods first on object and other on array
heropower.sahil();
// we can call on any object ,array,function
// but hisahil is method is only for array
// myHeros.sahil()
// myHeros.hisahil()
// heropower.hisahil()

// inheritance
const User = {
    name: "chai",
    email: "chai@google.com"
}

const Teacher = {
    makeVideo: true
}

const TeachingSupport = {
    isAvailable: false
}
const TASupport = {
    makeAssignment: 'JS assignment',
    fullTime: true,
    __proto__: TeachingSupport
}

Teacher.__proto__ = User
// __proto__ is used to inherit properties of one object ot another
// or we can use object.setprototype to inherit propertiees
Object.setPrototypeOf(TeachingSupport,Teacher)

// Task
// is to create a method for strings only tureLength
let anotheruser = "sahiltheking   "
String.prototype.trueLength = function(){
    console.log(`${this}`);
    console.log(`True length is:${this.trim().length}`);
}
anotheruser.trueLength();
"   dil dariya  ".trueLength();
// here we are tring to under stand some more properties of object
// singleton object decleration
const tinder = {};
tinder.id = "123";
tinder.name = "sahil";
tinder.isloggedin = false;

console.log(tinder);
// how to access object within an object

const regularUser = {
    email: "some@gmail.com",
    fullname: {
        userfullname: {
            firstname: "hitesh",
            lastname: "choudhary"
        }
    }
}

console.log(regularUser.fullname.userfullname.firstname);

const obj1 = { 1: "a", 2: "b" }
const obj2 = { 3: "a", 4: "b" }
const obj4 = { 5: "a", 6: "b" }

// ways to combine different objects
// const obj3 = {obj2,obj1};
// or we can use three dot which is same outpur as assign
const obj3 = {...obj1,...obj2};
console.log(obj3);
// object.assign
const obj5 = Object.assign({},obj1,obj2,obj4);
console.log(obj5);


// array of objects
const users = [
    {
        id: 1,
        email: "h@gmail.com"
    },
    {
        id: 1,
        email: "h@gmail.com"
    },
    {
        id: 1,
        email: "h@gmail.com"
    },
]
console.log(users[1].email);

// specific entities access
 console.log(Object.keys(tinder));
 console.log(Object.values(tinder));
 console.log(Object.entries(tinder));
console.log(tinder.hasOwnProperty('isLoggedIn'));


const course = {
    coursename: "js in hindi",
    price: "999",
    courseInstructor: "hitesh"
}

// destructuring and renaming 
// here we are extracting coureseInstructor form course so we dont have to write course.courseinctructor
const { courseInstructor: instructor } = course

 console.log(instructor);


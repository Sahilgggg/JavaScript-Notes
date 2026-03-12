// getters and setters is a class
class user {
     constructor(email,password){
        this.email = email;
        this.password = password;
     }
     get email(){
        return this._email;
     }
     set email(value){
        this._email = value;
     }
     get password(){
        return this._password;
     }
     set password(value){
        this._password = value;
     }

}
const user1 = new user("gggfd@gmail.com","135435");
console.log(user1)

// getters and setters in a object
const User = {
    _email:'sahilgg@',
    _password:"302",
    get email(){
        return this._email;
    },
    set email(value){
        this._email = value;
    }

}
const sahil = Object.create(User);
console.log(sahil.email);
// getters and setters in a function
function user2(email,password){
    this._email = email;
    this.password = password;
    Object.defineProperty(this,'email',{
        get: function(){
            return this._email.toUpperCase()
        },
        set: function(value){
            this._email = value;
        }
    })

}
const chai = new user2("sahil","chai");
console.log(chai.email);
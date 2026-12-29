// ES6

class User{
constructor(usernane,email,password){
    this.usernane = usernane;
    this.email = email;
    this.password = password
}
encryptPassword(){
    return `${this.password}abc`
     }
     changeUsername(){
        return`${this.usernane.toUpperCase()}`
     }
}

const user = new User("Omprakash", "omprakash9647@gmail.com", "12488")

console.log(user.encryptPassword());
console.log(user.changeUsername());

//  behind  the scene

function User(username, email, password) {
    this.username = username;
    this.email = email;
    this.password = password;
}

User.prototype.encryptPassword = function() {
    return `${this.password}abcd`;
}

User.prototype.changeUsername = function() {
    return `${this.username.toUpperCase()}`;
}

const tea = new User("tea", "tea@gmail.com", "1234");

console.log(tea.encryptPassword());
console.log(tea.changeUsername());


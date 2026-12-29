function SetUsername(username){
    this.username = username;
}

function createUser(username,email,password){
    SetUsername.call(this, username);

    this.email = email;
    this.password = password;
}

const user1 = new createUser(
    "Omprakash",
    "ompr258@gmail.com",
    "12158"
);
console.log(user1);
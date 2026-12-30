class User{
    constructor(email, password){
        this.email = email;
        this.password = password
    }

    get email(){
        return this._email.toUpperCase()
    }

    set email(value){
         this._email = value
    }

    get password(){
    //  return this._password.toUpperCase()
     return `${this._password}omprakash`
    }

    set password(value){
        // this._password = value.toUpperCase()
        this._password = value
    }
}

const omprakash = new User("om@prakash.ai","abc")
// console.log(omprakash.password);
console.log(omprakash.email);
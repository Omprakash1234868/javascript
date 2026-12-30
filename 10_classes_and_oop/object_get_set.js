
// object base 
const User = {
    _email: 'om@prakash.com',
    _password: "abc",

    get email(){
        return this._email.toLocaleUpperCase()
    },
    set email(value){
        this._email = value
    }
}

const tea = Object.create(User)
console.log(tea.email);
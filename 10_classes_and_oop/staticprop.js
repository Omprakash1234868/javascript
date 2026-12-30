class User{
    constructor(username){
        this.username = username
    }
    logMe(){
        console.log(`Username: ${this.username}`);
    }
    static createrId(){
        return `123`
    }
}

const Omprakash = new User("omprakash")
// console.log(Omprakash.createrId())


class Teacher extends User{
    constructor(username , email){
          super(username)
          this.email = email
    }
}

const iphone = new Teacher("iphone", "i@phone.com")
iphone.logMe()
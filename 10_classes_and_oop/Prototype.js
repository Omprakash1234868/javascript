// let myName = "Omprakash"
// let mystop = "chai     "
// console.log(myName.trueLength);



let myHeros = ["thor", "spiderman"]

let heroPower = {
    thor: "hammer",
    spiderman: "sling",

    getSpiderPower: function(){
        console.log(`spidy power is ${this.spiderman}`);
    }
}

Object.prototype.omprakash = function(){
    console.log(`omprakash is present in all objects`);
}

Array.prototype.heyomprakash = function(){
    console.log(`omprakash say hello`);
}

// heroPower.omprakash()

// myHeros.omprakash()
// myHeros.heyomprakash()
// heroPower.heyomprakash()



// Inheritance 

const User = {
    name: "pankaj",
    email: "pankaj25@google.com"
}

const Teacher = {
    makeVideo: true
}

const TeacheringSupport = {
    isAvailabe: false
}

const TASupport = {
    makeAssignment: 'js assignment',
    fullTime: true,
    __proto__: TeacheringSupport
}

Teacher.__proto__ = User


// modern syntax 

Object.setPrototypeOf(TeacheringSupport,Teacher)

let anotherUsername = "ChaiAurCode     "

String.prototype.trueLength = function(){
     console.log(`${this}`);
    // console.log(`${this.name}`);
    console.log(`True length is: ${this.trim().length}`);
}

anotherUsername.trueLength()
"omprakash".trueLength()
"iceTea".trueLength()
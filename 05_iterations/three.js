// for of

// const arr = [1,2,3,4,5,6,4]
// for(const num of arr){
//     // console.log(num);
// }


const arrs = Array.from({ length: 100 }, (_, index) => index + 1);

for (const num of arrs) {
    // console.log(num);
}


const greetings = "Hello world!"
for(const greet of greetings){
    // console.log(`Each char is ${greet}`)
}


//+++++++++++++++++++  Maps  +++++++++++++++++++++++++

const map = new Map()
map.set('IN', "India")
map.set('USA',"United State of American" )
map.set('Fr', "France")
map.set('IN', "India")
// console.log(map);

for(const [key,value] of map){
    // console.log(key,':-', value);
}



// error not run 

// const myObject = {
//     'game1' : 'NFS',
//     'game2' : 'Spiderman'
// }
// for(int  [key,value] of myObject){
//     console.log(key,':-', value);
// }

const coding = ["js", "ruby", "java", "python", "cpp"]
const values =  coding.forEach( (item)=>{
    // console.log(item);
  return item
})
// console.log(values);


// const myNums = [1,2,3,4,5,6,7,8,9,10]

// const newNums = myNums.filter( (num) => num > 3)
// console.log(newNums);


const myNumbers = [1,2,3,4,5,6,7,8,9,10]
const newNums = myNumbers.map( (num) => num + 10)
// console.log(newNums);



const myNums = [1,2,3]

// const myTotal = myNums.reduce(function (acc, currval){
//     console.log(`acc: ${acc} and currval: ${currval}`);
//     return acc + currval
// },0)


const myTotal = myNums.reduce( (acc,curr) => acc + curr , 0)

// console.log(myTotal);


const shoppingCart = [
    {
        itemname: "js course",
        price: 2999
    },

    {
        itemname: "py course",
        price: 999
    },

    {
        itemname: "java course",
        price: 1999
    },

    {
        itemname: "DSA course",
        price: 5999
    },
]
const priceTopay = shoppingCart.reduce( (acc,item) => acc+item.price,0)
console.log(priceTopay);
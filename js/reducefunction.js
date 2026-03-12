const mynum = [1,2,3]

// here we are using the reduce function to get the total sum for that we have to give two argument
// first is accuemulator value and other is current value
// accuemulator value is 0 initially given by ,0)

// const myTotal = myNums.reduce(function (acc, currval) {
//     console.log(`acc: ${acc} and currval: ${currval}`);
//     return acc + currval
// }, 0)


const total = mynum.reduce((acc,currval)=>{
    return acc + currval
},0)
console.log(total);

const shoppingCart = [
    {
        itemName: "js course",
        price: 2999
    },
    {
        itemName: "py course",
        price: 999
    },
    {
        itemName: "mobile dev course",
        price: 5999
    },
    {
        itemName: "data science course",
        price: 12999
    },
]

const pricetopay = shoppingCart.reduce((acc,item)=>acc+item.price,0)
console.log(pricetopay);








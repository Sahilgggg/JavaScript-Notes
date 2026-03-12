// in the below case the output is undifined and foreach can not use for conditons so we use fillter

//  const coding = ["js", "ruby", "java", "python", "cpp"]


//  const values = coding.forEach( (item) => {
//      //console.log(item);
//      return item
//  } )

//  console.log(values);


// her as we can see in the arrow function that the if we use {} after arrow it will treated as block se return is important
// but if not use { } then the return is not important

const myNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

const newNums = myNums.filter((nums)=>{
    return nums>4
})
console .log(newNums);
// tring to solve the above by foreach
const num = []
myNums.forEach((nums)=>{
    if (nums>4) {
        num.push(nums)
    }
})
console.log(num);

const books = [
    { title: 'Book One', genre: 'Fiction', publish: 1981, edition: 2004 },
    { title: 'Book Two', genre: 'Non-Fiction', publish: 1992, edition: 2008 },
    { title: 'Book Three', genre: 'History', publish: 1999, edition: 2007 },
    { title: 'Book Four', genre: 'Non-Fiction', publish: 1989, edition: 2010 },
    { title: 'Book Five', genre: 'Science', publish: 2009, edition: 2014 },
    { title: 'Book Six', genre: 'Fiction', publish: 1987, edition: 2010 },
    { title: 'Book Seven', genre: 'History', publish: 1986, edition: 1996 },
    { title: 'Book Eight', genre: 'Science', publish: 2011, edition: 2016 },
    { title: 'Book Nine', genre: 'Non-Fiction', publish: 1981, edition: 1989 },
];
// as we can see not {} after arrow so not return
let userBooks = books.filter((bk) => bk.genre === 'History')
// have to return below because of {}
userBooks = books.filter((bk) => {
    return bk.publish >= 1995 && bk.genre === "History"
})
console.log(userBooks);

// understanding maps in array
const myNumers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// const newNums = myNumers.map( (num) => { return num + 10})

// const newNums = myNumers
    .map((num) => num * 10)
    .map((num) => num + 1)
    .filter((num) => num >= 40)

console.log(newNums);
let total = [100,20,30,50,21]
const larger =total.filter(large=>large>20)
console.log(larger)

const sum = total.reduce( (a,b) => a+b , 0)
console.log(sum)

const mapexample = total.map( (a)=>a*2)
console.log(mapexample)

//Object 

let person = {
    firname : 'naveen',
    lastname : 'kumar',
    fullname : function () {
        return this.firname + this.lastname
    }
}
console.log(person.lastname)
console.log(person['firname'])
person.job='AI QA'
console.log(person)
console.log(person.fullname())

for(let key in person){
    let val= person[key]
    console.log(val)
}

//variable
let performance = 'good'

if (true)
{
    let performance = 'bad'
}

function per(){
    let performance = 'Normal'
}

console.log(performance)


console.log('*************Class************')

module.exports = class uni {
     age =24

     get location(){
        return  "India"
     }

     constructor(firstname,middlename){
        this.firstname=firstname
        this.middlename=middlename
     }

      name() {
        console.log(this.firstname+this.middlename)
     }

}

let expenses = [200,400,100,5000,20000]

let totalexpenses = expenses.reduce((acc, intval)=>acc+intval ,0)
console.log(totalexpenses)

const sorting = expenses.sort((a,b)=> a+b)

const highestvalue = sorting[0]
const lowestvalue = sorting.at(-1)
console.log(highestvalue , lowestvalue)


let productPrices = [100,200,1330,10,40]


let discountedPrices = productPrices.map((acc) =>acc * 0.1)

let affordableProducts = productPrices.filter(acc=> acc<=50)

let totalcost = affordableProducts.reduce((acc,initval)=> acc +initval, 0)

console.log(discountedPrices)
console.log(affordableProducts)
console.log(totalcost)


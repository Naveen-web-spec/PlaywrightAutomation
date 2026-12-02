const uni =require('./array')


// let Uni =new uni('Rob', 'ford')
// Uni.name()
// console.log(Uni.location)
// console.log(Uni.age)

class pet extends uni {
    get location(){
        return  "UK"
     }

     constructor(firstname,middlename){
        super(firstname,middlename)
     }

}

let Uni =new uni('Jim', 'jones')
console.log(Uni.location)
Uni.name()
const prices=[100,200,300,400,500]

const result=prices.every(function(ele){
    return ele>99
})
console.log(result)

const numbers=[5,15,20,25,35]
const result2=numbers.some(function(ele){
    return ele%2==0
})
console.log(result2)
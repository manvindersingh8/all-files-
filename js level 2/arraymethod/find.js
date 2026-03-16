const numbers=[10,20,30,40,50,60]
const result=numbers.find(function(ele){
    return ele>25
})
console.log(result)



const prices=[10,20,30,40,50]
const result1=prices.find(function(ele){
    if(ele>35){
        return true
    }
})
console.log(result1)


const num=[10,15,21,24,30,40]
const result2=num.find(function(ele){
   return ele>20 && ele%2===0
     
})
console.log(result2)


const users=[{id:1,name:'manvinder'},{id:2 ,name:'mandeep'}]
const result4=users.find(function(ele){
    return ele.id===2
})

console.log(result4)
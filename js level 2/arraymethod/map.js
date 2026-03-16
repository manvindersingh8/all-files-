const tech=['javascript','react','node','angular']
const result= tech.map(function(ele){
    return ele.toUpperCase()
})
console.log(result)

const numbers=[10,15,20,25]
const add2=numbers.map(function(ele){
    return ele+2
})
console.log(add2)

const add5=numbers.map(function(ele){
    if(ele%2==0){
        return ele+5
    }else{
        return ele
    }
        
})
console.log(add5)


const fruits=['apple','mango','kiwi']

const pairs=fruits.map(function(ele){
    return {
        [ele]:ele.length
    }

})
console.log(pairs)
const fruits=['apple','mango','orange']

fruits.forEach(function(ele){
    console.log(ele)
})

const names=['manvinder','mandeep','pardeep kaur','sukhwant singh']
names.forEach(function(ele){
    console.log(ele.toUpperCase().length)
})

const product=['marker','scale','eraser']
product.forEach(function(ele,i,arr){
    console.log(ele,i,arr)
})
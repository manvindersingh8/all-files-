const product=[
    {id:1,name:'marker',price:15},
    {id:2,name:'scale',price:10},
    {id:3,name:'board',price:100}
]

const result=product.find((product)=>{
    return product.id==1

})
console.log(result)
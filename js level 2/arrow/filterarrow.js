const product=[
    {id:1,name:'marker',price:15},
    {id:2,name:'scale',price:10},
    {id:3,name:'board',price:100}
]

const result=product.filter((product=> product.price<=20))
console.log(result)
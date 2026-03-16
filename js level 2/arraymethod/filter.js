const numbers=[10,15,20,25,30]
const result=numbers.filter(function(ele){
    return ele%2==0
})
console.log(result)


const menuItems=[
    {id:1,name:'chicken kebab',price:290,isVeg:false},
    {id:2,name:'paneer chilly',price:210,isVeg:true},
    {id:3,name:'chicken biryani',price:350,isVeg:false},
    {id:4,name:'veg biryani',price:300,isVeg:true}
]

const veg=menuItems.filter(function(ele){
    return ele.isVeg==true
})
console.log(veg)

const prices=menuItems.filter(function(ele){
    return ele.price>200 && ele.price<300
})
console.log(prices)


const identity=menuItems.filter(function(ele){
    return ele.id===3
})
console.log(identity)


const biryani=menuItems.filter(function(ele){
    return ele.name.includes('biryani')
})
console.log(biryani)

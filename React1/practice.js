
const numbers = [2, 4, 6, 8]
const result=numbers.reduce((acc,val)=>{
  return acc+val
})
console.log(result)

const numbers1=[10, 3, 55, 21]
const result1=numbers1.reduce((acc,val)=>{
  return acc>val?acc:val
})
console.log(result1)

let string=['hi', 'hello', 'bye']
const result3=string.reduce((acc,char)=>{
  return acc+char.length
},0)
console.log(result3)

const fruits = ['apple', 'banana', 'apple', 'orange', 'banana']
const result4=fruits.reduce((acc,curr)=>{
    acc[curr]=(acc[curr]||0)+1
    return acc
},{})
console.log(result4)
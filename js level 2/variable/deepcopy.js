//slice deep copy method 
let a=[10]

let c=a.slice(0)

a.push(20)
c.push(30)
console.log(a)
console.log(c)


//concat deep copy method

let fruits=['orange']

let newFruits=[].concat(fruits)

fruits.push('kiwi')
newFruits.push('watermelon')
console.log(fruits)
console.log(newFruits)

//spread opretor

let number=[10]
let NewNumber=[...number]

number.push(40)
NewNumber.push(100)
console.log(number)
console.log(NewNumber)



//deepcopy object

const person={
    name:'manvinder singh'
}

const student=Object.assign({},person)

console.log(person)
console.log(student)

person.name='mandeep singh'
console.log(person)
console.log(student)

student.name='pardeep kaur'
console.log(person)
console.log(student)

//spread opreator
const s1={
    s2:10
}

const s3={...s1}

s1.s2=20
s3.s2=40
console.log('s1',s1)
console.log('s3',s3)
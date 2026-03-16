const person={
    name:'manvinder',
    Second:'singh',
    age:26
}

console.log(person)

console.log(person.Second)
console.log(person['age'])

console.log(person.city)
console.log(typeof person)

console.log(Array.isArray(person))

person.city='delhi'
console.log(person)

person.age=25
console.log(person)

delete person.Second
console.log(person)

console.log(Object.keys(person))
console.log(Object.values(person))


console.log(Object.keys(person).includes('name'))
console.log(Object.values(person).includes(25))


// Object.freeze(person)
// person.city='mumbai'
// console.log(person)
// console.log(Object.isFrozen(person))


// Object.seal(person)
// delete person.city
// console.log(person)
// console.log(Object.isSealed(person))

const item={seller:'boombabama',name:'channi'}
Object.assign(item,person)
console.log(item)


const result=Object.entries(person)
console.log(result)
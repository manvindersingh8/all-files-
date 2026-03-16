const fruits=['apple','mango','orange','watermelon']
console.log(fruits)

console.log(fruits.indexOf('orange'))
console.log(fruits.includes('watermelon'))

//methods
console.log(fruits.push('kiwi'))
console.log(fruits)


console.log(fruits.pop())
console.log(fruits)

console.log(fruits.unshift('chikoo'))
console.log(fruits)

console.log(fruits.shift())
console.log(fruits)

console.log(fruits.reverse())
console.log(fruits.sort())
console.log(fruits)



const player=['sachin','virat','saurav']
console.log(player.indexOf('virat'))


console.log(player.lastIndexOf('sachin'))

console.log(player.includes('virat'))

console.log(player.join(' '))


const set1=[10,30], set2=[40,50]
const result=set1.concat(set2)
console.log(result)
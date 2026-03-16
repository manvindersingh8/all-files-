const person={
    name:'manvinder',
    city:'delhi',
    profession:'sr software developer',
    greet:function(){
        return `${this.name} , hello how are you doing `
    },
    code:function(){
        return `${this.name} is currently coding`
    }
}
console.log(person.city)
console.log(person.greet())
console.log(person.code())
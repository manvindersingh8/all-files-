const person={name:'manvinder',lastName:'singh'}

function greet(msg){
    console.log(this)
    console.log(`${msg} ${this.name}`)
}

const newGreet =greet.bind(person,'hello')
newGreet()
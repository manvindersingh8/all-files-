const str1=`outside funciton`

function greet(){
    const str2='inside function'
    console.log(str2 )
    console.log(str1,'but inside function')

    function hello(){
        console.log(str1,'inside hello function ')
        console.log(str2,'inside the hello function')
    }
    hello()
}
greet()
console.log(str1)
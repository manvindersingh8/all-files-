const str1='outside function'

function greet(){
    const str2='inside function'
    console.log('str2',str2)
    console.log('str1',str1)
}
greet()
console.log('str1',str1)
  

function hello(){
    const s1='inside the function scope'
    if(true){
        const s2='inside the block scope'
        console.log(s2)
        console.log(s1,'accesing inside block scope')
    }
    console.log(s1)
}
hello()
const password='manvinder'

if(password.length>8 && password.length<128){
    console.log('proceed forward')
}else{
    console.log('password length is too short')
}


const randomnumber=35, userguess=35
if(userguess>randomnumber){
    console.log('your guess is high')
}else if( userguess<randomnumber){
    console.log('your guess is low')
}else if(userguess==randomnumber){
    console.log('Correct guess')
}
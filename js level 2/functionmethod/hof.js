function even(){
    console.log('the number is even ')
}

function odd(){
    console.log('the number is odd')
}

function print(num,even,odd){
    if(num%2==0){
        even()
    }else{
        odd()
    }
}
print(4,even, odd)


const number=[10,15,20,25,30]

function myForEach(arr,callback){
    for(let i=0;i<arr.length;i++){
        callback(arr[i])
    }
}

myForEach(number,function(n){
    console.log(n)
})
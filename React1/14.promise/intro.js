const promiseobj= new Promise((resolve,reject)=>{
    
    setTimeout(()=>{
        const someTask=true
        if(someTask){
            resolve('operation completed')
        }else{
            reject('not done')
        }
    },3000)
})
console.log(promiseobj)

promiseobj
    .then((response)=>{console.log(response)})
    .catch((err)=>{console.log(err)})
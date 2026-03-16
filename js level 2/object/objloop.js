function buildObj(arr){
    const result={}
    arr.forEach(function(ele){
        result[ele]=ele.length

    })
    return result

}
console.log(buildObj(['apple','mango','kiwi','banana']))


 
 
function obj(names){
    let result={}
    for(let i=0; i<names.length;i++){
        result[names[i]]=names[i].length
    }
    return result
}
console.log(obj(['manvinder','mandeep','pardeep kaur','sukhwant singh']))



function vowelOccurance(str){
   result={a:0,e:0,i:0,o:0,u:0}
 
   for(const char of str){
    if(result.hasOwnProperty(char)){
        result[char]+=1
    }
   }
   return result
}
console.log(vowelOccurance('javascript'))


function freqency(str){
    result={}
    for(const char of str){
        if(result.hasOwnProperty(char)){
            result[char]+=1
        }else{
            result[char]=1
        }
    }
    return result

}
console.log(freqency('manvinder singh'))
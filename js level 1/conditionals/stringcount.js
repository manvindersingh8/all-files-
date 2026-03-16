function strCount(str,str2){
    let count=0
    for(let i=0;i<str.length;i++){
        if(str[i]==str2){
            count++
        }
    }
return count
}

console.log(strCount('hello','l'))
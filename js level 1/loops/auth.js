function auth(password,str){
    for(let i=0;i<password.length;i++){
        if(str==password[i]){
            console.log('password matched')
        }else{
            console.log('not matched')
        }
        
    }

}

const password =["Alice",
  "Bob",
  "Charlie",
  "David",
  "Eve",
  "Frank",
  "Grace",
  "Hannah",
  "Irene",
  "Jack"]

auth(password,'Eve')

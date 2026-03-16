function User(fName,email){
this.firstname=fName
this.isAdmin=false
this.useremail=email
this.fullName=function(){
    return `${this.firstname} how are you doing`
}
this.details=function(){
    return `${this.firstname} email id is ${this.useremail}`
}
}


const user1= new User('manvinder','manvindersingh666@gmail.com')
console.log(user1.details())

const user2=new User('mandeep', 'mandeep101@gmail.com')
console.log(user2.details())



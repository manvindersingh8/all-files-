const calculator={
    result:0,
    add:function(n=0){
        this.result+=n
        return this.result
  },
  minus:function(n){
    this.result-=n
    return this.result
  },
  multiply:function(n){
    this.result*=n
    return this.result
  }

}
console.log(calculatoar.add(5))
console.log(calculator.minus(4))
console.log(calculator.multiply(4))
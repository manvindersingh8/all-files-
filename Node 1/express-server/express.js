const express= require('express')
const app = express()
app.use(express.json())
port = 3033
 
const customers = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    phone: "9876543210",
    city: "Delhi",
    isActive: true
  },
  {
    id: 2,
    name: "Priya Singh",
    email: "priya@gmail.com",
    phone: "9123456780",
    city: "Mumbai",
    isActive: true
  },
  {
    id: 3,
    name: "Amit Verma",
    email: "amit@gmail.com",
    phone: "9988776655",
    city: "Bangalore",
    isActive: false
  },
  {
    id: 4,
    name: "Simran Kaur",
    email: "simran@gmail.com",
    phone: "9012345678",
    city: "Chandigarh",
    isActive: true
  },
  {
    id: 5,
    name: "Arjun Mehta",
    email: "arjun@gmail.com",
    phone: "9090909090",
    city: "Jaipur",
    isActive: false
  }
]

app.get('/',(req,res)=>{
    res.send('Welcome to the website')
})
app.get('/customers',(req,res)=>{
    res.json(customers)
})
app.get('/customers/:id',(req,res)=>{
    const id = Number(req.params.id)
    const customer= customers.find(ele=>ele.id===id)
    if(customer){
        res.json(customer)
    }else{
        res.json({})
    }
})

app.post('/customers',(req,res)=>{
    const body= req.body
    console.log(body)
    res.json(body)
})

app.put('/customers/:id',(req,res)=>{
    const id = Number(req.params.id)
    const body= req.body
    res.send('Put request send to update', `${id}`)
})

app.delete('/customers/:id',(req,res)=>{
    const id = Number(req.params.id)
    res.send("Delete request sent to server")
})























app.listen(port,()=>{
    console.log('Server is running on port', port)
})
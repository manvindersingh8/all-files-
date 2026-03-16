const express = require("express");
const mongoose = require("mongoose");
const app = express();
app.use(express.json());
const port = 3066;
const schema = mongoose.Schema;

app.use(function(req,res,next){
   console.log(`${req.method} ${req.ip} ${new Date()}`)
  next()
})

mongoose
  .connect("mongodb://localhost:27017/242026")
  .then((res) => {
    console.log("connect to db");
  })
  .catch((err) => {
    console.log("Not connected to Db", err);
  });

const taskSchema = schema({
  title: {
    type: String,
    required: [true,'Title is must']
  },
  description: {
    type: String,
  },
  completed: {
    type: Boolean,
  },
  dueDate: {
    type: Date,
  },
  createdAt: {
    type: Date,
    default: Date.now 
  },
});

const task = mongoose.model("users", taskSchema);

app.get("/users", (req, res) => {
  task
    .find()
    .then((tasks) => res.json(tasks))
    .catch((err) => console.log(err));
});
app.post('/users',(req,res)=>{
    const body=req.body
    const newtask= new task(body)
    newtask.save()
    .then(savedTask=>res.json(savedTask))
    .catch(err=>res.json(err))
})
app.get('/users/:id',(req,res)=>{
    const id= req.params.id
    task.findById(id)
    .then((response)=>res.json(response))
    .catch((err)=>res.json(err))
})

app.put('/users/:id',(req,res)=>{
    const id=req.params.id
    const body= req.body
    task.findByIdAndUpdate(id,body,{new:true,runValidators:true})
    .then((task)=>res.json(task))
    .catch((err)=>res.json(err))
})

app.delete('/users/:id',(req,res)=>{
    const id= req.params.id
    task.findByIdAndDelete(id)
    .then((response)=>res.json(response))
    .catch((err)=>res.json(err))
})







app.listen(port, () => {
  console.log(`Server active on port ${port}`);
});

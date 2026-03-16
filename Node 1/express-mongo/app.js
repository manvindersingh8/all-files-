const express = require('express')
const mongoose=require('mongoose')
const app = express()
const port = 3033

mongoose.connect('mongodb://localhost:27017/jan2026')
    .then((response)=>{
        console.log('connected to db')
    })
    .catch((err)=>{
        console.log('Cannot be connected',err)
    })

app.get('/',(req,res)=>{
    res.send('Welcome to webite')
})


app.listen(port,()=>{
    console.log(`${port} connected`)
})
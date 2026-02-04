const express = require('express')

const app = express();
const dotenv = require('dotenv').config()
const PORT = process.env.PORT || 5000;

//middle ware to parse json req body

app.use(express.json())

const todoRoutes = require('./routes/todo')

app.use("/api/v1", todoRoutes)

app.listen(PORT,()=>{
    console.log('App server is running')
})

//db connection
const dbConnect = require('./config/database');
dbConnect();

//defaultRoute

app.get('/',(req,res)=>{
    res.send('<h1>HomePage</h1>')
})
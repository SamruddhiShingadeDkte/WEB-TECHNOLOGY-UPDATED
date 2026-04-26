const express = require('express')
const app = express();
const port = 3000;

//middleware
app.use((req,res,next)=>{
    res.send("data recieved",new Date(),next());
})

//routing
app.get('/home',(req,res)=>{
    res.send("Welcome to home page")
})

app.get('/about',(req,res)=>{
    res.send("Welcome to about page")
})


app.listen(port,()=>{
    console.log(`app is running on ${port} port`)
})
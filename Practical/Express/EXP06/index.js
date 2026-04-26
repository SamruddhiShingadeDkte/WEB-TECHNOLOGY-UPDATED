//middleware is a function that runs before sending a response  it can check data,log info,authenticate users.

//syntax:
const express = require('express')
const app = express();
const port = 3000;
app.use((req,res,next)=>{
    console.log("data passed",new Date(),next());
})

//next will pass control to the next function without next request will hang . means only when we give the 

app.listen(port,()=>{
    console.log(`app is running on ${port} port`);
})
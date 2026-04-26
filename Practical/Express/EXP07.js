
let arr = [{id:1 ,name: "samruddhi" , department:"Developer"} ,
    {id:2 , name : "Mrunal" , department : "Tester"},
    { id : 3, name : "Amruta" , department : "Coder"},
    { id : 4, name : "Vaishnavi" , department : "designer"}
]
//import express
const express = require('express')

const app = express();
const port = 3000;

app.get('/users',(req,res)=>{
    res.json({
        message : "Users list ",
        data : arr
    })
})

app.get('/users/:id',(req,res)=>{
    const id = req.params.id;
    let user_p = {}
    for(i=0;i<arr.length;i++){
    if(arr[i].id == id){
        user_p = arr[i]
    }
}
    res.json({
        message : "particular user info",
        data : user_p
    })
})

app.listen(port,()=>{
    console.log("Port started at 3000");
})
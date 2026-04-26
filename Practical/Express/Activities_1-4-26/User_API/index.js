const express = require('express')
const app = express()
const port = 3000

const users =[{
    name : "samruddhi",
    id : 1
},
{
    name : "vaishnavi",
    id : 2
}]

app.get("/display",(req,res)=>{
    res.json(users)
})

app.delete()



app.listen(port,()=>{
    console.log(`app is running on ${port}`)
})

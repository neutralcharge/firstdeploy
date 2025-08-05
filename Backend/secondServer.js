import express from 'express'
const app=express()

app.get('/',(req,res)=>{
    res.send("Server is running");
}) 

const port=4000

const toShow= {
    id:1,
    value: "This is second Backend"
}

app.get('/info/information',()=>{
    res.send(toShow);
})

app.listen(port,()=>{
    console.log(`Server is active at https://localhost:${port}`)
})
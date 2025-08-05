require('dotenv').config()
const express=require('express')
const app=express()
const port=4000

const githubData={
    "username": "neutralcharge",
    "age": 20,
    "FavoriateColor": "blue"

}

app.get('/',(req,res) =>{
    res.send('Hello World')
}
)

app.get('/twitter',(req,res)=>{
    res.send('stevenPabs ')
})

app.get('/login',(req,res)=>{
    res.send('<h1>Please Login</h1>')
})

app.get('/youtube',(req,res)=>{
    res.send('<h1>Chai aur Code</h1>')
})

app.listen(process.env.PORT, ()=>{
    //if sucessfully listening
    console.log(`Example app listeong to port ${port}`)
})

app.get('/githubData',(req,res)=>{
    res.json(githubData)
})
import express from "express"
const app=express();
app.get('/', (req,res)=>{
    res.send('Server is ready')
})

const port = process.env.PORT || 3000

app.listen(port, ()=>{
    console.log(`Serve at http://localhost:${port}`)
});

app.get('/api/jokes',(req,res)=>{

    const jokes = [
  {
    id: 1,
    title: "Math Joke",
    content: "Why was the equal sign so humble? Because it knew it wasn’t less than or greater than anyone else."
  },
  {
    id: 2,
    title: "Computer Joke",
    content: "Why do programmers prefer dark mode? Because light attracts bugs!"
  },
  {
    id: 3,
    title: "Science Joke",
    content: "I told a chemistry joke once… there was no reaction."
  },
  {
    id: 4,
    title: "Dad Joke",
    content: "I only know 25 letters of the alphabet. I don’t know y."
  },
  {
    id: 5,
    title: "Work Joke",
    content: "I told my boss I needed a raise. He said the only thing rising was my stress level."
  }
];

res.send(jokes)
});
// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import axios from 'axios'
// import { useEffect } from 'react'
// function App() {
//     const[jokes,setJokes]=useState([])
//     useEffect(()=>{
//       axios.get('/api/jokes').then((response)=>{
//         setJokes(response.data)
//       }).catch((error) => {
//         console.log("Joke not Found")
//       })
//     })
//   return (
//     <>
//       <h1>Chai and Code</h1>
//       <p>Jokes: {jokes.length}</p>

//       {
//         jokes.map((joke,index)=>{
//           return(
//           <div key={joke.id}>
//           <h3>{joke.title}</h3>
//           <p>{joke.content}</p>
//           </div>
//           )
//         })
//       }
//     </>
//   )
// }


import axios  from "axios";
import React from "react";
import { useEffect } from 'react';
import { useState } from 'react'
import './App.css';

function App(){
    const [info,setInfo] = useState([])
     useEffect(()=>{
      axios.get('/info/information').then((response)=>{
        setInfo(response.data)
      }).catch((error) => {
        console.log("Joke not Found")
      })
    })
    return(
        <>
        <h1>This Webpage have some information</h1>
        {
            info.map((data)=>(
                <div>
                <p>data.id</p>
                <p>data.content</p>
                </div>
            ))
        }
        </>
    )
}

export default App








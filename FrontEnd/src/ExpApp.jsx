import axios  from "axios";
import React from "react";
import { useState } from 'react';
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






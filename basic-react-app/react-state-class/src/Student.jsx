import { useState } from "react";
export default function Counter(){
   const[name, setName]=useState("");

       
    return(
        <div>
            <h1>Student Name Application</h1>
            <input type="text" placeholder="enter your name" onChange={(event)=>setName(event.target.value)}/>
            <h2>Hello,{name}</h2>
           
            
            

        </div>
    );
}
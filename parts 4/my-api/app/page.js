"use client"
import Image from "next/image";


export default function Home() {

  const handleClick = async()=>{

    const data ={
    name:"anuraj",
    role:"programmer",
    age:23
    }
  const a =await fetch('/api/add',
    { method:'POST', 
    headers:{ ContentType: 'application/json'

    },
       body: JSON.stringify(data)  
  })
    let res = await a.json();
    console.log(res)
  }



  return (
    <div style={{display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center", height:"100vh", gap:"20px"}}>
    <div classNme="text-xl font-bold">
      next js api route examples
    </div>
      <button style={{padding:"10px", background:"blue", borderRadius:"10px", cursor:"pointer"}} onClick={handleClick}> click me</button>
   
    </div> 

  );
}

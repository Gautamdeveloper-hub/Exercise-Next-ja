// "use client"
import Image from "next/image";
import fs from "fs/promises";
// import {useState, useEffect } from "react";

export default function Home() {
//  const [count, setCount] = useState(0);

console.log("Rendering Home Component");
let data = fs.readFile("./gitignore").then((e)=>{
  console.log(e.toString());
}
  return (
  <div className="flex  items-center justify-center h-screen text-xl">
  i am a components
  <div className="button ml-4 rounded-2xl bg-blue-500 text-white  m-2 p-2 w-30 h-10 text-center cursor-pointer hover:bg-blue-6">
  {/* <button onClick={()=>{ setCount(count+1)}}> Click me </button> */}
  </div>

  </div>
   
  );
}

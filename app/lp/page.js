"use client";

import { useEffect,useState } from "react";

const names=["João","Lucas","Pedro","Ana","Carlos","Rafael"];

export default function(){
const [count,setCount]=useState(2103);
const [notif,setNotif]=useState("");

useEffect(()=>{
const i=setInterval(()=>{
setCount(c=>c+Math.floor(Math.random()*5));
const n=names[Math.floor(Math.random()*names.length)];
setNotif(n+" entrou agora");
setTimeout(()=>setNotif(""),2000);
},2500);
return ()=>clearInterval(i);
},[]);

return(
<main className="min-h-screen flex items-center justify-center">

<div className="bg-anim"></div>

{notif && <div style={{position:"fixed",top:20,background:"#000",padding:"10px 20px",borderRadius:10}}>
{notif}
</div>}

<div className="glass p-12 rounded-2xl text-center max-w-lg">

<h1 style={{fontSize:"2.5rem",marginBottom:"10px"}}>
Você foi selecionado
</h1>

<p style={{color:"#aaa",marginBottom:"10px"}}>
Acesso restrito em andamento
</p>

<p style={{color:"#ff4d4d",marginBottom:"20px"}}>
+{count} pessoas acessando
</p>

<a href="https://t.me/+lDPzzGePx99kMDE9" className="btn px-8 py-4 rounded-xl">
ENTRAR NO GRUPO
</a>

</div>

</main>
)}
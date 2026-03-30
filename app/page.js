"use client";
import { useEffect } from "react";

export default function Home(){
  useEffect(()=>{
    const pages=["/p1","/p2","/p3"];
    location.href=pages[Math.floor(Math.random()*pages.length)];
  },[]);
  return null;
}
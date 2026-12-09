import React from 'react'
import StudentCard from '../components/StudentCard'
import StudentForm from '../components/StudentForm'
import StudentDetails from '../components/StudentDetails'
import {useEffect,useState} from 'react'
import socket from "../services/socket"
function DashBoard(){
  

  useEffect(()=>{
    //Connect to backend

    socket.on("connect", ()=>{
      console.log("Connected to server:",socket.id);
    });

    // check connection error
    socket.on("connect_error",(error)=>{
      console.log("Connection error:",error.message)
    })

    // cleanup when component closes
    return()=>{
      socket.off("connect");
      socket.off("connect_error");
    };
  },  []);


  return(
    <div>
      <h1>Student DashBoard</h1>
      <p>Welcome to Student Management System!</p>
      <p>Check the browser console for socket.IO connection</p>
    </div>
  );

}

export default DashBoard
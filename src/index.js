import React from 'react';
import ReactDOM from 'react-dom/client';
import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './index.css';
import App from './App';
import Login from './Components/Login';
import Signup from './Components/Signup';
function Userdata(){
      const [user,setuser]=useState([
        {
          name:"naveen",
          password:"123"
        }
      ])
  
  return(
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Login user={user} setuser={setuser}/>}></Route>
      <Route path='/signup' element={<Signup user={user} setuser={setuser}/>}></Route>
      <Route path='/app' element={<App/>}></Route>
    </Routes>
    </BrowserRouter>
  )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
 <div>
  <Userdata/>
 </div>
);
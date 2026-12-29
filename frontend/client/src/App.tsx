import { useState } from 'react';
import { Outlet } from 'react-router';
import { authServices } from './api/auth';
import './App.css';

function App() {

  return (
    <>
      <div id="header">
        <span id="title">Kingkitkat</span>
        <button id="logout" onClick={authServices.logout}>Logout</button>
      </div>
      <Outlet />
      
    </>
  )
}

export default App

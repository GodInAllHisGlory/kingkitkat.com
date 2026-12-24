import { useState } from 'react';
import { Outlet } from 'react-router';
import { apiLogout } from './api/auth';
import './App.css';

function App() {

  return (
    <>
      <div id="header">
        <span id="title">Kingkitkat</span>
        <button id="logout" onClick={apiLogout}>Logout</button>
      </div>
      <Outlet />
      
    </>
  )
}

export default App

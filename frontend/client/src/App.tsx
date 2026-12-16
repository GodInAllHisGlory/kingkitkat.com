import { useState } from 'react';
import { Outlet } from 'react-router';
import './App.css';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div id="header">
        <span id="title">Kingkitkat</span>
        <button id="logout">Logout</button>
      </div>
      <Outlet />
      
    </>
  )
}

export default App

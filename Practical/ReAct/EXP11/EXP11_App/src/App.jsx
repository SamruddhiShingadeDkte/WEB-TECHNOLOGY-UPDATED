import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './Navbar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Home'
import AddStudents from './AddStudent'
import Students from './Students'

function App() {
  const [studentArray, setStudentArray] = useState([])

  return (
    <BrowserRouter>
        <Navbar/>
        <Routes>
          
            <Route path="/" element={<Home/>}/>
            <Route path="/addStudent" element={<AddStudents studentArray={studentArray} setStudentArray={setStudentArray}/>}/>
            <Route path="/students" element={<Students studentArray={studentArray}/>}/>
        </Routes>
        
    </BrowserRouter>
  )
}

export default App

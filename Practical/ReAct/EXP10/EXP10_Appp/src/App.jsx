import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Student_list from './Student_list'

function App() {

  const students = [
    {name : "samruddhi",age:20,course:"AIML"},
    {name : "vaishnavi",age:21,course:"AIDS"},
    {name : "Mrudula",age:20,course:"ENTC"}
  ]
  function click_button(){
    alert("button was clicked ")
  }

  return (
    <>
      <h1>Student List</h1>
      <button onClick={click_button}>Click me </button>
      <h3>After using the array of objects</h3>
      {students.map((student)=>  { return(
        <Student_list name={student.name} age = {student.age} course = {student.course}/>
      )
      })}
      <h3>After only using single record</h3>
      <Student_list name="Samruddhi" age={20} course="AIML" />
    </>
  )
}

export default App

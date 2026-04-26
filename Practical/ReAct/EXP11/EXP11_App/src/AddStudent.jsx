import React from 'react'
import { useState } from "react"

function AddStudents(){
    const studentArray = []
    const [student,addStudent] = useState("")
    const Add = async () =>{
        if(student == ""){
            alert("Add student name first")
        }
        else{
            studentArray.push(student)
            alert("Student added successfully ....:)")
        }
    }
    return (
        <>
            <div>
                <h2>Add Students</h2>
            </div>
            <div>
                <input placeholder="Enter name here" onChange={e=>addStudent(e.target.value)}></input>
                <button onClick={Add}>Add</button>
            </div>
        </>
    )
}
export default AddStudents
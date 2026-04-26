import React from 'react'
function Students({studentArray}){
    // if(students.length == 0){
    //     alert("Students are not added..:(")
    // }
    return(
        <>
        <h2>Student list</h2>
        <ul>
            {studentArray.map((student, index) => (
                <li key={index}>{student}</li>
                    ))}
        </ul>
        </>
    )
}

export default Students
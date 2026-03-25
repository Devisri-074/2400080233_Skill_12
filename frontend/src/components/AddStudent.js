import React, { useState, useEffect } from "react";
import axios from "axios";

function AddStudent({ selectedStudent, refresh }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  // when clicking edit button, fill form
  useEffect(() => {
    if(selectedStudent){
      setName(selectedStudent.name);
      setEmail(selectedStudent.email);
      setCourse(selectedStudent.course);
    }
  }, [selectedStudent]);

  const submitStudent = (e) => {

    e.preventDefault();

    const studentData = { name, email, course };

    // UPDATE
    if(selectedStudent){

      axios.put(
        `http://localhost:8080/students/${selectedStudent.id}`,
        studentData
      ).then(() => refresh());

    }

    // ADD
    else{

      axios.post(
        "http://localhost:8080/students",
        studentData
      ).then(() => refresh());

    }

    // clear form
    setName("");
    setEmail("");
    setCourse("");

  };

  return (

    <div>

      <h3>Add / Update Student</h3>

      <form onSubmit={submitStudent}>

        <input
          placeholder="Enter Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
        />

        <br/><br/>

        <input
          placeholder="Enter Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <br/><br/>

        <input
          placeholder="Enter Course"
          value={course}
          onChange={(e)=>setCourse(e.target.value)}
        />

        <br/><br/>

        <button type="submit">

          {selectedStudent ? "Update" : "Add"}

        </button>

      </form>

    </div>

  );

}

export default AddStudent;
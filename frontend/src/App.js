import React, { useState } from "react";
import StudentList from "./components/StudentList";
import AddStudent from "./components/AddStudent";
import "./App.css";

function App() {

  const [showForm, setShowForm] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [refresh, setRefresh] = useState(false);

  const editStudent = (student) => {

    setSelectedStudent(student);
    setShowForm(true);

  };

  const reloadData = () => {

    setRefresh(!refresh);
    setShowForm(false);

  };

  return (

    <div className="container">

      <h2>Student Management System</h2>

      <div className="tabs">

        <button
          className={!showForm ? "active" : ""}
          onClick={() => setShowForm(false)}
        >
          Student List
        </button>

        <button
          className={showForm ? "active" : ""}
          onClick={() => setShowForm(true)}
        >
          Add Student
        </button>

      </div>


      {!showForm ? (

        <StudentList
          editStudent={editStudent}
          refresh={refresh}
          showForm={() => setShowForm(true)}
        />

      ) : (

        <AddStudent
          selectedStudent={selectedStudent}
          reloadData={reloadData}
        />

      )}

    </div>

  );

}

export default App;
import React, { useEffect, useState } from "react";
import axios from "axios";

function StudentList({ editStudent, refresh, showForm }) {

  const [students, setStudents] = useState([]);

  useEffect(() => {

    axios.get("http://localhost:8080/students")
      .then(response => setStudents(response.data))
      .catch(error => console.log(error));

  }, [refresh]);


  const deleteStudent = (id) => {

    axios.delete(`http://localhost:8080/students/${id}`)
      .then(() => {

        alert("Deleted");

        window.location.reload();

      });

  };


  return (

    <div>

      <h3>Student List</h3>

      <table>

        <thead>

          <tr>

            <th>S.No</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Actions</th>

          </tr>

        </thead>

        <tbody>

          {students.map((student, index) => (

            <tr key={student.id}>

              <td>{index + 1}</td>

              <td>{student.name}</td>

              <td>{student.email}</td>

              <td>{student.course}</td>

              <td>

                <button
                  className="edit"
                  onClick={() => editStudent(student)}
                >
                  Edit
                </button>

                <button
                  className="delete"
                  onClick={() => deleteStudent(student.id)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>


      {/* green button */}
      <button
        className="addBtn"
        onClick={showForm}
      >
        Add New Student
      </button>

    </div>

  );

}

export default StudentList;
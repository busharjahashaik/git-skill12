import { useEffect, useState } from "react";

function StudentList({ refresh, setEditStudent }) {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/students") // Backend URL
      .then((res) => res.json())
      .then((data) => setStudents(data))
      .catch((err) => console.log(err));
  }, [refresh]); // re-fetch when 'refresh' changes

  const handleEdit = (student) => {
    setEditStudent(student);
  };

  const handleDelete = (id) => {
    fetch(`http://localhost:8080/students/${id}`, { method: "DELETE" })
      .then(() => setStudents(students.filter((s) => s.id !== id)))
      .catch((err) => console.log(err));
  };

  return (
    <div>
      <h2>Student List</h2>
      {students.length === 0 ? (
        <p>No students found</p>
      ) : (
        <ul>
          {students.map((student) => (
            <li key={student.id}>
              <div>
                <strong>{student.name}</strong>
                <p>{student.email}</p>
                <p>{student.course}</p>
              </div>
              <button onClick={() => handleEdit(student)}>Edit</button>
              <button onClick={() => handleDelete(student.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default StudentList;
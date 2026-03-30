import { useState, useEffect } from "react";

function AddStudent({ refresh, setRefresh, editStudent, setEditStudent }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  useEffect(() => {
    if (editStudent) {
      setName(editStudent.name);
      setEmail(editStudent.email);
      setCourse(editStudent.course || "");
    }
  }, [editStudent]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const method = editStudent ? "PUT" : "POST";
    const url = editStudent
      ? `http://localhost:8080/students/${editStudent.id}`
      : "http://localhost:8080/students";

    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, course }),
    })
      .then((res) => res.json())
      .then(() => {
        setName("");
        setEmail("");
        setCourse("");
        setEditStudent(null);
        setRefresh(!refresh); // trigger list refresh
      })
      .catch((err) => console.log(err));
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        placeholder="Course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
        required
      />
      <button type="submit">{editStudent ? "Update" : "Add"} Student</button>
    </form>
  );
}

export default AddStudent;
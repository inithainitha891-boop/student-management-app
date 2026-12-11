
import { useState } from "react";

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !course.trim()) {
      alert("Please fill all fields");
      return;
    }

    if (editId !== null) {
      setStudents(students.map((s) =>
        s.id === editId ? { ...s, name, email, course } : s
      ));
      setEditId(null);
    } else {
      setStudents([...students, {
        id: Date.now(), name, email, course
      }]);
    }

    setName("");
    setEmail("");
    setCourse("");
  }

  function editStudent(student) {
    setName(student.name);
    setEmail(student.email);
    setCourse(student.course);
    setEditId(student.id);
  }

  function deleteStudent(id) {
    setStudents(students.filter((s) => s.id !== id));
  }

  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "30px", fontFamily: "Arial", maxWidth: "850px", margin: "auto" }}>
      <h1 style={{ textAlign: "center", color: "#5b35a5" }}>
        Student Management System
      </h1>

      <h2>Student Registration</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={inputStyle}
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />

        <input
          placeholder="Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          style={inputStyle}
        />

        <button style={buttonStyle}>
          {editId !== null ? "Update Student" : "Register Student"}
        </button>
      </form>

      <h2>Student Details</h2>

      <input
        placeholder="Search student by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={inputStyle}
      />

      {filteredStudents.map((student) => (
        <div key={student.id} style={cardStyle}>
          <h3>{student.name}</h3>
          <p>Email: {student.email}</p>
          <p>Course: {student.course}</p>

          <button onClick={() => editStudent(student)} style={buttonStyle}>
            Edit
          </button>

          <button onClick={() => deleteStudent(student.id)}
            style={{ ...buttonStyle, background: "#dc3545" }}>
            Delete
          </button>
        </div>
      ))}

      {filteredStudents.length === 0 && <p>No students found.</p>}
    </div>
  );
}

const inputStyle = {
  display: "block",
  width: "100%",
  padding: "12px",
  margin: "12px 0",
  boxSizing: "border-box"
};

const buttonStyle = {
  background: "#6541a5",
  color: "white",
  padding: "10px 18px",
  border: "none",
  borderRadius: "5px",
  margin: "5px",
  cursor: "pointer"
};

const cardStyle = {
  border: "1px solid #ddd",
  padding: "15px",
  margin: "12px 0",
  borderRadius: "8px"
};

export default App;

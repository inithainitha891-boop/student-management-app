
import { useState, useEffect } from "react";
import "./App.css";

// Student Registration Component
function StudentForm({ onSubmit, editingStudent, onCancel }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  // Update form when editing a student
  useEffect(() => {
    if (editingStudent) {
      setName(editingStudent.name);
      setEmail(editingStudent.email);
      setCourse(editingStudent.course);
    } else {
      setName("");
      setEmail("");
      setCourse("");
    }
  }, [editingStudent]);

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !course.trim()) {
      alert("Please fill all fields!");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      alert("Please enter a valid email address!");
      return;
    }

    onSubmit({
      name: name.trim(),
      email: email.trim(),
      course: course.trim()
    });
  }

  return (
    <form onSubmit={handleSubmit} className="student-form">
      <input
        type="text"
        placeholder="Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Email Address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="text"
        placeholder="Course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      />

      <button type="submit" className="primary-btn">
        {editingStudent ? "Update Student" : "Register Student"}
      </button>

      {editingStudent && (
        <button
          type="button"
          className="cancel-btn"
          onClick={onCancel}
        >
          Cancel
        </button>
      )}
    </form>
  );
}

// Individual Student Card Component
function StudentCard({ student, onEdit, onDelete }) {
  return (
    <div className="student-card">
      <h3>{student.name}</h3>

      <p>
        <strong>Email:</strong> {student.email}
      </p>

      <p>
        <strong>Course:</strong> {student.course}
      </p>

      <button
        className="edit-btn"
        onClick={() => onEdit(student)}
      >
        Edit
      </button>

      <button
        className="delete-btn"
        onClick={() => onDelete(student.id)}
      >
        Delete
      </button>
    </div>
  );
}

// Student List Component
function StudentList({ students, onEdit, onDelete }) {
  if (students.length === 0) {
    return <p className="empty-message">No students found.</p>;
  }

  return (
    <div>
      {students.map((student) => (
        <StudentCard
          key={student.id}
          student={student}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

// Main App Component
function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [editingStudent, setEditingStudent] = useState(null);

  // Register or Update Student
  function handleSubmit(studentData) {
    if (editingStudent) {
      setStudents((previousStudents) =>
        previousStudents.map((student) =>
          student.id === editingStudent.id
            ? { ...student, ...studentData }
            : student
        )
      );

      setEditingStudent(null);
    } else {
      const newStudent = {
        id: Date.now(),
        ...studentData
      };

      setStudents((previousStudents) => [
        ...previousStudents,
        newStudent
      ]);
    }
  }

  // Edit Student
  function editStudent(student) {
    setEditingStudent(student);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  // Delete Student
  function deleteStudent(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {
      setStudents((previousStudents) =>
        previousStudents.filter((student) => student.id !== id)
      );

      if (editingStudent?.id === id) {
        setEditingStudent(null);
      }
    }
  }

  // Search Students
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-container">

      <header className="app-header">
        <h1>Student Management System</h1>
        <p>Manage Student Records Easily</p>
      </header>

      <main>

        <section className="section">
          <h2>Student Registration</h2>

          <StudentForm
            onSubmit={handleSubmit}
            editingStudent={editingStudent}
            onCancel={() => setEditingStudent(null)}
          />
        </section>

        <section className="section">
          <h2>Student Details</h2>

          <div className="student-summary">
            Total Students: {students.length}
          </div>

          <input
            className="search-input"
            type="text"
            placeholder="Search student by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <StudentList
            students={filteredStudents}
            onEdit={editStudent}
            onDelete={deleteStudent}
          />
        </section>

      </main>

      <footer>
        Student Management System | React Project
      </footer>

    </div>
  );
}

export default App;

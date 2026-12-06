
import { useState, useEffect } from 'react';
import './App.css';
import axios from 'axios';

const API_URL = 'https://studentmanagementsystem-nk0v.onrender.com/students';

function App() {
  const [students, setStudents] = useState([]);

  const [formData, setFormData] = useState({
    name: '',
    roll_number: '',
    email: '',
    course: '',
    year: ''
  });

  const [editId, setEditId] = useState(null);

  // Get all students from backend
  async function fetchStudents() {
    try {
      const response = await axios.get(API_URL);
      setStudents(response.data);
    } catch (error) {
      console.error('Error fetching students:', error);
      alert('Unable to load students');
    }
  }

  // Load students when component starts
  useEffect(() => {
    fetchStudents();
  }, []);

  // Handle input changes
  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  // Add or update student
  async function handleSubmit(e) {
    e.preventDefault();

    try {
      if (editId !== null) {
        await axios.put(`${API_URL}/${editId}`, formData);
        alert('Student updated successfully!');
      } else {
        await axios.post(API_URL, formData);
        alert('Student added successfully!');
      }

      setFormData({
        name: '',
        roll_number: '',
        email: '',
        course: '',
        year: ''
      });

      setEditId(null);
      fetchStudents();

    } catch (error) {
      console.error('Error saving student:', error);
      alert(
        error.response?.data?.detail || 'Unable to save student'
      );
    }
  }

  // Edit student
  function handleEdit(student) {
    setFormData({
      name: student.name,
      roll_number: student.roll_number,
      email: student.email,
      course: student.course,
      year: student.year
    });

    setEditId(student.id);
  }

  // Delete student
  async function handleDelete(studentId) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this student?'
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}/${studentId}`);
      alert('Student deleted successfully!');

      if (editId === studentId) {
        setEditId(null);
        setFormData({
          name: '',
          roll_number: '',
          email: '',
          course: '',
          year: ''
        });
      }

      fetchStudents();

    } catch (error) {
      console.error('Error deleting student:', error);
      alert('Unable to delete student');
    }
  }

  return (
    <div className="App">

      <h1>Student Management System</h1>
      <p>Manage your student records easily</p>

      <div className="dashboard">

        <div className="card">
          <h2>{students.length}</h2>
          <p>Total Students</p>
        </div>

        <div className="card">
          <h2>
            {new Set(students.map(s => s.course)).size}
          </h2>
          <p>Total Courses</p>
        </div>

        <div className="card">
          <h2>{students.length}</h2>
          <p>Active Records</p>
        </div>

      </div>

      <div className="student-form">

        <h2>
          {editId !== null ? 'Update Student' : 'Add New Student'}
        </h2>

        <form onSubmit={handleSubmit}>

          <input
            name="name"
            placeholder="Student Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            name="roll_number"
            placeholder="Roll Number"
            value={formData.roll_number}
            onChange={handleChange}
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            name="course"
            placeholder="Course"
            value={formData.course}
            onChange={handleChange}
            required
          />

          <input
            name="year"
            placeholder="Year"
            value={formData.year}
            onChange={handleChange}
            required
          />

          <button type="submit">
            {editId !== null ? 'Update Student' : 'Add Student'}
          </button>

        </form>

      </div>

      <div className="student-list">

        <h2>Student Details</h2>

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Roll Number</th>
              <th>Email</th>
              <th>Course</th>
              <th>Year</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.roll_number}</td>
                <td>{student.email}</td>
                <td>{student.course}</td>
                <td>{student.year}</td>

                <td>
                  <button
                    type="button"
                    onClick={() => handleEdit(student)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(student.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>

    </div>
  );
}

export default App;

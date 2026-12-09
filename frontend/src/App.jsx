
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:3000/api/registrations";

function App() {
  const [form, setForm] = useState({
    student_id: "",
    student_name: "",
    email: "",
    event_name: "",
    event_category: ""
  });

  const [students, setStudents] = useState([]);
  const [filter, setFilter] = useState("");
  const [editId, setEditId] = useState(null);
  const [counts, setCounts] = useState([]);

  const loadStudents = async () => {
    const res = await axios.get(API, {
      params: filter ? { eventName: filter } : {}
    });
    setStudents(res.data);
  };

  const loadCounts = async () => {
    const res = await axios.get(API + "/counts");
    setCounts(res.data);
  };

  useEffect(() => {
    loadStudents();
  }, [filter]);

  useEffect(() => {
    loadCounts();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await axios.put(`${API}/${editId}`, form);
        alert("Registration updated");
      } else {
        await axios.post(API, form);
        alert("Registration successful");
      }

      setForm({
        student_id: "",
        student_name: "",
        email: "",
        event_name: "",
        event_category: ""
      });

      setEditId(null);
      loadStudents();
      loadCounts();
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  const handleEdit = (student) => {
    setForm({
      student_id: student.student_id,
      student_name: student.student_name,
      email: student.email,
      event_name: student.event_name,
      event_category: student.event_category
    });
    setEditId(student.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      try {
        await axios.delete(`${API}/${id}`);
        alert("Registration deleted");
        loadStudents();
        loadCounts();
      } catch (error) {
        alert("Unable to delete registration");
      }
    }
  };

  return (
    <div className="container">
      <h1>Event Registration Management System</h1>

      <h2>{editId ? "Update Registration" : "Student Registration"}</h2>

      <form onSubmit={handleSubmit}>
        <input name="student_id" placeholder="Student ID"
          value={form.student_id} onChange={handleChange} required />

        <input name="student_name" placeholder="Student Name"
          value={form.student_name} onChange={handleChange} required />

        <input name="email" type="email" placeholder="Email"
          value={form.email} onChange={handleChange} required />

        <input name="event_name" placeholder="Event Name"
          value={form.event_name} onChange={handleChange} required />

        <select name="event_category" value={form.event_category}
          onChange={handleChange} required>
          <option value="">Select Category</option>
          <option value="Technical">Technical</option>
          <option value="Cultural">Cultural</option>
          <option value="Sports">Sports</option>
          <option value="Other">Other</option>
        </select>

        <button type="submit">
          {editId ? "Update" : "Register"}
        </button>

        {editId && (
          <button type="button" onClick={() => {
            setEditId(null);
            setForm({
              student_id: "",
              student_name: "",
              email: "",
              event_name: "",
              event_category: ""
            });
          }}>
            Cancel
          </button>
        )}
      </form>

      <h2>Registered Participants</h2>

      <input
        placeholder="Filter by event name"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Student ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Event</th>
            <th>Category</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.student_id}</td>
              <td>{student.student_name}</td>
              <td>{student.email}</td>
              <td>{student.event_name}</td>
              <td>{student.event_category}</td>
              <td>
                <button onClick={() => handleEdit(student)}>Edit</button>
                <button onClick={() => handleDelete(student.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Event-wise Participant Count</h2>

      {counts.map((event, index) => (
        <p key={index}>
          {event.event_name}: {event.total_participants} participants
        </p>
      ))}
    </div>
  );
}

export default App;

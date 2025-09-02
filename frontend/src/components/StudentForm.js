import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const StudentForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/api/students", { name, email, age })
      .then(() => navigate("/"));
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Student</h2>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
      <input placeholder="Age" value={age} onChange={e => setAge(e.target.value)} required type="number" />
      <button type="submit">Add</button>
    </form>
  );
};

export default StudentForm;

const db = require("../db");

// Get all students
const getStudents = (req, res) => {
    db.query("SELECT * FROM students", (err, result) => {
        if(err) return res.status(500).send(err);
        res.json(result);
    });
};

// Add student
const addStudent = (req, res) => {
    const { name, email, age } = req.body;
    db.query("INSERT INTO students (name, email, age) VALUES (?, ?, ?)", [name, email, age], 
    (err, result) => {
        if(err) return res.status(500).send(err);
        res.json({ message: "Student added!" });
    });
};

// Update student
const updateStudent = (req, res) => {
    const { id } = req.params;
    const { name, email, age } = req.body;
    db.query("UPDATE students SET name=?, email=?, age=? WHERE id=?", [name, email, age, id], 
    (err, result) => {
        if(err) return res.status(500).send(err);
        res.json({ message: "Student updated!" });
    });
};

// Delete student
const deleteStudent = (req, res) => {
    const { id } = req.params;
    db.query("DELETE FROM students WHERE id=?", [id], (err, result) => {
        if(err) return res.status(500).send(err);
        res.json({ message: "Student deleted!" });
    });
};

module.exports = { getStudents, addStudent, updateStudent, deleteStudent };

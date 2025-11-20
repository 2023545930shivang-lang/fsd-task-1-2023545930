const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// In-memory students array
let students = [
  { id: 1, name: "Amit", marks: 85 }
];

// Utility to get next id
function getNextId() {
  return students.length ? Math.max(...students.map(s => s.id)) + 1 : 1;
}

// GET /students → Return all students
app.get('/students', (req, res) => {
  res.json(students);
});

// POST /students → Add a new student
// Expected body: { "name": "Rahul", "marks": 92 }
app.post('/students', (req, res) => {
  const { name, marks } = req.body;
  if (!name || typeof name !== 'string') {
    return res.status(400).json({ error: 'Invalid or missing "name"' });
  }
  if (marks === undefined || typeof marks !== 'number') {
    return res.status(400).json({ error: 'Invalid or missing "marks" (number expected)' });
  }

  const newStudent = { id: getNextId(), name: name.trim(), marks };
  students.push(newStudent);
  res.status(201).json(newStudent);
});

// GET /students/:id → Return student by ID
app.get('/students/:id', (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ error: 'Invalid id' });

  const student = students.find(s => s.id === id);
  if (!student) return res.status(404).json({ error: 'Student not found' });

  res.json(student);
});

// Health
app.get('/', (req, res) => res.send({ message: 'Student Record Manager is running' }));

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

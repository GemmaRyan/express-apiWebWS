const express = require('express');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cors());

// In-memory user data
let users = [
  { 
    _id: '1', 
    name: 'John Doe', 
    email: 'john@example.com', 
    phonenumber: '123-456-7890' 
  },
  { 
    _id: '2', 
    name: 'Jane Smith', 
    email: 'jane@example.com', 
    phonenumber: '098-765-4321' 
  }
];

// get all users
app.get('/users', (req, res) => {
  res.json(users);
});


app.get('/users/:id', (req, res) => {
  const user = users.find(u => u._id === req.params.id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  res.json(user);
});


app.post('/users', (req, res) => {
  const newUser = {
    _id: String(Date.now()),
    name: req.body.name,
    phonenumber: req.body.phonenumber || '',
    email: req.body.email || '',
    dob: req.body.dob || null,
    tags: req.body.tags || [],
    roles: req.body.roles || [],
    dateJoined: new Date(),
    lastUpdated: new Date()
  };

  if (!newUser.name || newUser.name.length < 3) {
    return res.status(400).json({ message: 'Name is required and must be at least 3 characters' });
  }

  users.push(newUser);
  console.log("User created:", newUser);
  res.status(201).json(newUser);
});


app.put('/users/:id', (req, res) => {
  const index = users.findIndex(u => u._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  users[index] = { ...users[index], ...req.body, lastUpdated: new Date() };
  res.json(users[index]);
});


app.delete('/users/:id', (req, res) => {
  const index = users.findIndex(u => u._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  const removed = users.splice(index, 1);
  res.json(removed[0]);
});

// ------------------------------
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

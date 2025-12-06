const express = require('express');
const cors = require('cors');

const app = express();

let users = [];

app.use(express.json());
app.use(cors());  


app.get('/users', (req, res) => {
  res.json([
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
  ]);
});
// POST - Create new user
app.post('/users', (req, res) => {
  const newUser = {
    _id: String(Date.now()), // Simple ID generation
    name: req.body.name,
    phonenumber: req.body.phonenumber || '',
    email: req.body.email || '',
    dob: req.body.dob || null,
    tags: req.body.tags || [],
    roles: req.body.roles || [],
    dateJoined: new Date(),
    lastUpdated: new Date()
  };

  // Basic validation
  if (!newUser.name || newUser.name.length < 3) {
    return res.status(400).json({ message: 'Name is required and must be at least 3 characters' });
  }

  users.push(newUser);
  console.log('User created:', newUser);
  res.status(201).json(newUser); // Return the created user
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
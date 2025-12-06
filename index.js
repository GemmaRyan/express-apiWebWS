const express = require('express');
const cors = require('cors');

const app = express();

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

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
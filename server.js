const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Predefined password (you can change this)
const VALID_PASSWORD = 'password123';
// Google Drive link to return when password is correct
const DRIVE_LINK = 'https://drive.google.com/file/d/1example/view';

// Middleware
app.use(cors());              // Enable CORS for all routes
app.use(express.json());      // Parse JSON request bodies

// Serve static files (including index.html) from the current directory
app.use(express.static(path.join(__dirname)));

// POST endpoint to check password
app.post('/check-password', (req, res) => {
  const { password } = req.body;

  // Simple validation
  if (!password) {
    return res.status(400).json({ success: false, message: 'Password is required' });
  }

  if (password === VALID_PASSWORD) {
    // Correct password: return success and the Google Drive link
    res.json({ success: true, link: DRIVE_LINK });
  } else {
    // Incorrect password: return error
    res.status(401).json({ success: false, message: 'Incorrect password' });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

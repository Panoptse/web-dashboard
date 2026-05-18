const express = require('express');
const { exec } = require('child_process');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// SQL injection vulnerability
app.get('/api/users', (req, res) => {
  const name = req.query.name;
  const query = `SELECT * FROM users WHERE name = '${name}'`;
  db.query(query, (err, results) => {
    res.json(results);
  });
});

// Command injection vulnerability  
app.get('/api/ping', (req, res) => {
  const host = req.query.host;
  exec(`ping -c 1 ${host}`, (err, stdout) => {
    res.send(stdout);
  });
});

// XSS via template injection
app.get('/api/greet', (req, res) => {
  const name = req.query.name;
  res.send(`<h1>Hello ${name}</h1>`);
});

// Path traversal
app.get('/api/files', (req, res) => {
  const filename = req.query.file;
  res.sendFile('/uploads/' + filename);
});

app.listen(3000);
const express = require('express');
const app = express();
const port = 3000;
let sharedData = { message: 'Initial data' };

app.use(express.json());

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

app.get('/publish', (req, res) => {
  res.sendFile(__dirname + '/publishmessage.html');
});

app.get('/publishmessage', (req, res) => {
  res.sendFile(__dirname + '/publishmessage.html');
});


app.post('/update', (req, res) => {
  if (typeof req.body?.message !== 'string' || !req.body.message.trim()) {
    return res.status(400).json({ error: 'A non-empty message is required' });
  }

  sharedData = { message: req.body.message };
  res.json(sharedData);
});

app.get('/getdata', (req, res) => {
  res.json(sharedData);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
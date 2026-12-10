const express = require('express');
const app = express();
const port = 3001;

app.use(express.json());

let data = "Out intial data here";
const waitingClientList = [];

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

app.get('/publish', (req, res) => {
  res.sendFile(__dirname + '/publishmessage.html');
});

app.get("/getData", (req, res) => {
    if (data !== req.query.lastData) {
        res.json({ data });
    } else {
         waitingClientList.push(res);
    }
});

app.post("/updateData", (req, res) => {
    data = req.body.message;
    while (waitingClientList.length > 0) {
        const client = waitingClientList.pop();
        client.json({ data });
    }
    res.json({success:'Data updated successfully'})
});


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
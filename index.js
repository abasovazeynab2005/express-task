const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 3000;

const fileData = fs.readFileSync('users.json', 'utf8');
const allUsers = JSON.parse(fileData);


app.get('/peoples', function (req, res) {
    res.json(allUsers);
});

console.log("my files:", allUsers);

app.listen(PORT, function () {
    console.log("Server running on port " + PORT);
    console.log("Link: http://localhost:3000/peoples");
});

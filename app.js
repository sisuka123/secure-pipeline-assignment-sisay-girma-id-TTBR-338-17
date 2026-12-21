const express = require('express');
const { exec } = require('child_process');
const app = express();

app.get('/run', (req, res) => {
  exec(req.query.cmd);
  res.send('<h1>Hello ' + req.query.name + '</h1>');
});

function runCommand(userInput) {
  exec(userInput);
}
module.exports = { app, runCommand };

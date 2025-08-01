// Require packages for nodejs server
var express = require('express');
var app = express();
var http = require('http').Server(app);
const path = require('path');

// Allow files to be host in public server
app.use(express.static(__dirname + '/www'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Require and use route module
require('./routes/homeroute.js').route(app, path);

// Start server
let server = http.listen(3000, function () {
    let host = server.address().address;
    let port = server.address().port;
    console.log("My First Nodejs Server!");
    console.log("Server listening on: " + host + " port: " + port);
  });

  // Test Route
  app.get('/test', function (req, res) {
    res.sendFile(__dirname + '/www/test.html');
  });
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
app.use(express.static('frontend'));
console.log("I am server.js");
app.listen(port, function () {
    console.log("Server is running on http://localhost:" + port)
 });   
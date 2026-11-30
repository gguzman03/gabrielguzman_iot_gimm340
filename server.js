
const express = require("express"); //Including the express library / package
const connection = require("./connection.js"); //Including the connection file we created
const path = require("path"); //Including the path library

const app = express(); //Initalize the server
















//Starts the server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
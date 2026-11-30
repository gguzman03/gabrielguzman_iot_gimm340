
import express from "express"; //Including the express library / package
import connection from "./connection.js"; //Including the connection file we created
import path from "path"; //Including the path library

const app = express(); //Initalize the server
















//Starts the server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
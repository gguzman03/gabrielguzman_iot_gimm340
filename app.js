import express from "express"; //Including the express library / package
//import 'dotenv/config';


const app = express();
const port = Number(process.env.PORT || 3000);

app.use(express.static('public'));


//Starts the server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});












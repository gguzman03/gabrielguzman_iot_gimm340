import express from "express";
import 'dotenv/config';
import { sendSMS } from "./twilio.js";
import { getAllData, insertData, getAverageValues } from "./public/model.js";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const port = Number(process.env.PORT || 3000);

//equivalent to the __dirname method to fix "Cannot GET /", except for the "module" scope
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


app.use(express.json());
//app.use(cors());
app.use(express.static(__dirname+"/public"));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


let content;

app.post("/api/sensor", async (req, res) => {
    console.log(req.body);
    content = req.body;
    try {
        //add data to database once its read and put on the API
        const results = await insertData(content);
        res.json({
            message: "Sensor data received and inserted into DB",
            data: results
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            error: "Unable to insert sensor data"
        });
    }

});


app.get("/api/sensor", async (req, res) => {
    try {
        const allData = await getAllData();

        res.json({
            message: "Data successfully retrieved from api",
            data: allData
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: "Unable to retrieve sensor data",
            details: error.message
        });
    }

});

app.get("/api/sensor/averages", async(req, res) => {

    try{
        const avgData = await getAverageValues();

        res.json({
            message: "Data averages successfully retrieved",
            data: avgData
        });
    }
    catch (error){
        console.error(error);
        res.status(500).json({
            error: "Unable to retrieve sensor data averages",
            details: error.message
        });
    }

});



const TEMPERATURE_LIMIT = 30;


//TODO: polish the definitions of a "limit" for each of the values. currently,
// dummy values are present. Also, find new purposes for each of these values.

const MOISTURE_LIMIT = 30;
const LIGHT_LIMIT = 30;
const HUMIDITY_LIMIT = 30;

//standard alert cooldown (5 min)
//const ALERT_COOLDOWN = 5 * 60 * 1000;
// alert cooldown value for testing purposes (30 sec)
const ALERT_COOLDOWN = 30 * 1000;
let lastAlertTime = 0;
let alertInProgress = false;



app.post("/sensor-data", async (req, res) => {
    const temperature = req.body.temperature;

    const humidity = req.body.humidity;
    const soilMoisture = req.body.moisture;
    const lightLevel = req.body.light;

    //temperature check
    if (
        typeof temperature !== "number" ||
        !Number.isFinite(temperature)
    ) {
        //console.log("something went wrong with parsing the temperature");
        return res.status(400).json({
            error: "Invalid temperature"
        });
    }

    //humidity check

    if (
        typeof humidity !== "number" ||
        !Number.isFinite(humidity)
    ) {
        //console.log("something went wrong with parsing the humidity");
        return res.status(400).json({
            error: "Invalid humidity value"
        });
    }


    //soil moisture check

    if (
        typeof soilMoisture !== "number" ||
        !Number.isFinite(soilMoisture)
    ) {
        //console.log("something went wrong with parsing the soil moisture");
        return res.status(400).json({
            error: "Invalid soil moisture value"
        });
    }



    //light level check

    if (
        typeof lightLevel !== "number" ||
        !Number.isFinite(lightLevel)
    ) {
        //console.log("something went wrong with parsing the light level");
        return res.status(400).json({
            error: "Invalid light level value"
        });
    }
    const now = Date.now();

    //debug

    // console.log("made it past parsing. checking send conditions...");

    // console.log(temperature > TEMPERATURE_LIMIT);
    // console.log(!alertInProgress);
    // console.log(now - lastAlertTime >= ALERT_COOLDOWN);

    if (
        temperature > TEMPERATURE_LIMIT &&
        !alertInProgress &&
        now - lastAlertTime >= ALERT_COOLDOWN
    ) {
        alertInProgress = true;

        try {
            console.log("sending sms...");
            await sendSMS();
            lastAlertTime = Date.now();
        } catch (error) {
            console.log("something went wrong with sending sms...");
            console.error("SMS error:", error.message);
        } finally {
            alertInProgress = false;
        }
    }
});

//Starts the server
app.listen(port, () => {
    console.log(`Server running on port ${port} (sent from app.js)`);
});












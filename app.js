import express from "express"; 
import 'dotenv/config';
import { sendTextMessage } from "./twilio.js";


const app = express();
const port = Number(process.env.PORT || 3000);

app.use(express.static('public'));


//TODO: add input for temperature, humidity, soil moisture, and light level
app.post("/sensor-data", async (req, res) => {
    const temperature = req.body.temperature;

    if (
        typeof temperature !== "number" ||
        !Number.isFinite(temperature)
    ) {
        return res.status(400).json({
            error: "Invalid temperature"
        });
    }
    const now = Date.now();

    if (
        temperature > TEMPERATURE_LIMIT &&
        !alertInProgress &&
        now - lastAlertTime >= ALERT_COOLDOWN
    ) {
        alertInProgress = true;

        try {
            await sendTextMessage();
            lastAlertTime = Date.now();
        } catch (error) {
            console.error("SMS error:", error.message);
        } finally {
            alertInProgress = false;
        }
    }
});

//Starts the server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});












import express from "express"; 
import 'dotenv/config';
import twilio from "twilio";




const app = express();
const port = Number(process.env.PORT || 3000);
//const twilio = twilio();

app.use(express.static('public'));



const client = twilio(
    process.env.TWILIO_ACCOUNT_SID,
    process.env.TWILIO_AUTH_TOKEN
);

async function sendTextMessage() {
    const message = await client.messages.create({
        body: "sms_internal_alerts",
        from: process.env.TWILIO_PHONE_NUMBER,
        to: process.env.MY_PHONE_NUMBER
    });

    console.log("SMS submitted:", message.sid);
}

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












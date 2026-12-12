import { getSensorData } from "./model.js";
// SELECT id, temperature, humidity, recorded_at
//             FROM iot_sensor_readings



let sensorChart;

async function createChart() {
    const readings = await getSensorData();

    const labels = readings.map(
        row => new Date(row.recorded_at).toLocaleString()
    );

    const temperatures = readings.map(
        row => row.temperature
    );

    const humidity = readings.map(
        row => row.humidity
    );

    const lightLevel = readings.map(
        row => row.light
    );

    const moistureLevel = readings.map(
        row => row.moisture
    );

    sensorChart = new Chart(
        document.getElementById("sensorChart"),
        {
            type: "line",
            data: {
                labels: labels,
                datasets: [{
                    label: "Temperature",
                    data: temperatures,
                    borderColor: "blue"
                }]
            },
            type: "line",
            data: {
                labels: labels,
                datasets: [{
                    label: "Humidity",
                    data: humidity,
                    borderColor: "blue"
                }]
            },
            type: "line",
            data: {
                labels: labels,
                datasets: [{
                    label: "Light",
                    data: lightLevel,
                    borderColor: "blue"
                }]
            },
            type: "line",
            data: {
                labels: labels,
                datasets: [{
                    label: "Soil Moisture",
                    data: moistureLevel,
                    borderColor: "blue"
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        }
    );
}

createChart().catch(console.error);

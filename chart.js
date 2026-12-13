import { getSensorData } from "./public/model.js";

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

async function updateChart() {
    const dataType =
        document.getElementById("dataType").value;

    const readings = await getSensorData();

    sensorChart.data.labels = readings.map(
        row => new Date(row.recorded_at).toLocaleString()
    );

    sensorChart.data.datasets[0].data = readings.map(
        row => row[dataType]
    );

    sensorChart.data.datasets[0].label = dataType;

    sensorChart.update();
}

document.getElementById("dataType")
    .addEventListener("change", () => {
        updateChart().catch(console.error);
    });

createChart().catch(console.error);

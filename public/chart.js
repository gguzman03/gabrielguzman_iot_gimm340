import { getSensorData } from "./model.js";

let sensorChart;

async function createChart() {
    const readings = await getSensorData();

    console.log(readings);

    const labels = readings.map(
        row => new Date(row.recorded_at).toLocaleString()
    );

    const temperatures = readings.map(
        row => row.temperature
    );

    // const humidity = readings.map(
    //     row => row.humidity
    // );

    // const lightLevel = readings.map(
    //     row => row.light
    // );

    // const moistureLevel = readings.map(
    //     row => row.moisture
    // );

    sensorChart = new Chart(
        document.getElementById("sensorChart"),
        {
            type: "line",
            data: {
                labels: labels,
                datasets: [{
                    label: "Temperature",
                    data: temperatures,
                    borderColor: "red"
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

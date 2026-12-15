let sensorChart;
let barChart;

async function getSensorData(route) {

    const response = await fetch(route);
    if (!response.ok) {
        throw new Error("Unable to load sensor data");
    }
    return await response.json();

}

async function createChart() {
    const readings = await getSensorData("https://gabrielguzman-iot-gimm340.onrender.com/api/sensor");

    console.log(readings);

    const rawData = readings.data;


    const labels = rawData.map(
        row => new Date(row.recorded_at).toLocaleString()
    );

    const temperatures = rawData.map(
        row => row.temperature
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

    const readings = await getSensorData("https://gabrielguzman-iot-gimm340.onrender.com/api/sensor");

    const rawData = readings.data;

    sensorChart.data.labels = rawData.map(
        row => new Date(row.recorded_at).toLocaleString()
    );

    sensorChart.data.datasets[0].data = rawData.map(
        row => row[dataType]
    );

    sensorChart.data.datasets[0].label = dataType;

    sensorChart.update();
}

async function createAvgTempBarChart() {

    const readings = await getSensorData("https://gabrielguzman-iot-gimm340.onrender.com/api/sensor/averages");

    const rawData = readings.data;

    // const dataType =
    //     document.getElementById("barDataType").value;


    barChart = new Chart(
        document.getElementById("tempBarChart"),
        {
            type: "bar",
            data: {
                labels: ['Average Temperature (C)'],
                datasets: [{
                    label: "Average Temp",
                    data: [
                        rawData[0].avg_temperature,
                    ],
                    backgroundColor: "#e50000cb",
                    borderColor: "#720000cb"
                },
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        }
    );
}

async function createAvgHumidityBarChart() {

    const readings = await getSensorData("https://gabrielguzman-iot-gimm340.onrender.com/api/sensor/averages");

    const rawData = readings.data;


    barChart = new Chart(
        document.getElementById("humidityBarChart"),
        {
            type: "bar",
            data: {
                labels: ['Average Humidity(%)'],
                datasets: [{
                    label: "Average Humidity",
                    data: [
                        rawData[0].avg_humidity,
                    ],
                    backgroundColor: "#02d5facb",
                    borderColor: "steelblue"
                }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        }
    );

}

async function createAvgLightBarChart() {

    const readings = await getSensorData("https://gabrielguzman-iot-gimm340.onrender.com/api/sensor/averages");

    const rawData = readings.data;

    barChart = new Chart(
        document.getElementById("lightBarChart"),
        {
            type: "bar",
            data: {
                labels: ['Average Light Level'],
                datasets: [{
                    label: "Average Light Level",
                    data: [
                        rawData[0].avg_light,
                    ],
                    backgroundColor: "#d6ff09",
                    borderColor: "#d0ff00cb"
                },
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        }
    );

}

async function createAvgMoistureBarChart() {

    const readings = await getSensorData("https://gabrielguzman-iot-gimm340.onrender.com/api/sensor/averages");

    const rawData = readings.data;

    barChart = new Chart(
        document.getElementById("moistureBarChart"),
        {
            type: "bar",
            data: {
                labels: ['Average Soil Moisture'],
                datasets: [{
                    label: "Average Soil Moisture",
                    data: [
                        rawData[0].avg_moisture,
                    ],
                    backgroundColor: "#0bdb00cb",
                    borderColor: "#067200cb"
                },
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        }
    );

}


document.getElementById("dataType")
    .addEventListener("change", () => {
        updateChart().catch(console.error);
    });

document.getElementById("refresh_avg")
    .addEventListener("click", () => {

    });

createChart().catch(console.error);
createAvgTempBarChart().catch(console.error);
createAvgHumidityBarChart().catch(console.error);
createAvgLightBarChart().catch(console.error);
createAvgMoistureBarChart().catch(console.error);

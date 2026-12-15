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

    //console.log("The readings are: ");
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

async function createAvgBarChart() {

    // const dataType =
    //     document.getElementById("dataType").value;

    const readings = await getSensorData("https://gabrielguzman-iot-gimm340.onrender.com/api/sensor/averages");

    const rawData = readings.data;

    // sensorChart.data.labels = rawData.map(
    //     row => new Date(row.recorded_at).toLocaleString()
    // );

    // sensorChart.data.datasets[0].data = rawData.map(
    //     row => row[dataType]
    // );

    // sensorChart.data.datasets[0].label = dataType;

    console.log("avg temperature: " + rawData.avg_temperature+"\n");
    console.log("avg humidity: " + rawData.avg_humidity + "\n");
    console.log("avg light: " + rawData.avg_light+"\n");
    console.log("avg moisture: " + rawData.avg_moisture + "\n");

    barChart = new Chart(
        document.getElementById("barChart"),
        {
            type: "bar",
            data: {
                labels: ['Average Temperature', 'Average Humidity', 'Average Light Level', 'Average Soil Moisture'],
                datasets: [{
                    label: "Average",
                    data: [
                        rawData.avg_temperature,
                        rawData.avg_humidity,
                        rawData.avg_light,
                        rawData.avg_moisture
                    ],
                    borderColor: "blue",
                    scales: {
                        y:{
                            beginAtZero: true
                        }
                    }
                }]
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

createChart().catch(console.error);
createAvgBarChart().catch(console.error);

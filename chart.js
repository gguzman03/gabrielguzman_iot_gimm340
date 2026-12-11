async function getSensorData() {
    const response = await fetch("/api/sensor");

    if (!response.ok) {
        throw new Error("Unable to load sensor data");
    }

    return await response.json();
}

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
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        }
    );
}

createChart().catch(console.error);

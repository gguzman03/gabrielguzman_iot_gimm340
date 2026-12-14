 import { query } from "../connection.js";


async function getSensorData(route) {

    const response = await fetch(route);
    if (!response.ok) {
        throw new Error("Unable to load sensor data (sent by model.js)");
    }
    return await response.json();

}



async function getAllData(parameters = []) {
    let sql = `
                SELECT id, temperature, humidity, light, moisture, recorded_at
                FROM iot_sensor_readings
                ORDER BY recorded_at ASC;
            `;
    return await query(sql, parameters);
}


async function insertData(content) {

    let temperature = content.temperature;
    let humidity = content.humidity;
    let light = content.light;
    let moisture = content.moisture;

    let sql = `
                INSERT INTO iot_sensor_readings
                (temperature, humidity, moisture, light)
                VALUES (${temperature},${humidity},${moisture},${light})
            `;
    return await query(sql);

}


//TODO: come up with more functions

/**
 * 
 *  
 *  show only one of the four data options?
 *  only show those from the last (insert amount of days) here?
 *  only show data values above a certain value?
 *  
 *  
 */

//async function getAllFromTimeFrame()
//async function getAllAboveValue()

// async function getAllFromTimeFrame(parameters = {}){

//     let sql = `SELECT * FROM iot_sensor_readings
//             WHERE recorded_at > `

// }

// async function getAllAboveValue(parameters = {}){

// }

async function getAverageValues(parameters = []){
    let sql = `SELECT AVG(temperature) AS avg_temperature,
    AVG(humidity) AS avg_humidity, AVG(light) AS avg_light, AVG(moisture) AS avg_moisture
    FROM iot_sensor_readings;
 `;


    return await query(sql, parameters);

}

export { getSensorData, getAllData, insertData, getAverageValues };
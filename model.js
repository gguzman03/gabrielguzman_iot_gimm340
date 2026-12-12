import { query } from './connection.js';


async function getSensorData() {

    const response = await fetch("https://gabrielguzman-iot-gimm340.onrender.com/api/sensor");
    if (!response.ok) {
        throw new Error("Unable to load sensor data (sent by model.js)");
    }
    return await response.json();

}



async function getAllData(parameters = {}) {
    let sql = `
                SELECT id, temperature, humidity, light, moisture, recorded_at
                FROM iot_sensor_readings
                ORDER BY recorded_at ASC;
            `;
    return await query(sql, parameters);
}


async function insertData(parameters = { body }) {

    let temperature = body.temperature;
    let humidity = body.humidity;
    let light = body.lightLevel;
    let moisture = body.moisture;

    let sql = `
                INSERT INTO iot_sensor_readings
                (temperature, humidity, moisture, light)
                VALUES (${temperature},${humidity},${moisture},${light})
            `;
    return await query(sql, parameters);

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
 *  
 */

//async function getAllFromTimeFrame()
//async function getAllAboveValue()



// //TODO: THIS IS CURRENTLY PLACEHOLDER CODE.
// // replace existing functions with custom ones 
// async function getAllCourses(parameters = {}) {
//     let selectSql = `SELECT
//             m.abbreviation AS major,
//             c.number,
//             CONCAT(f.first_name, ' ', f.last_name) AS professor
//         FROM classes c
//         INNER JOIN majors m ON c.major_id = m.id
//         INNER JOIN faculty f ON c.faculty_id = f.id`;

//     const whereStatements = [];
//     const orderByStatements = [];
//     const queryParameters = [];

//     if (typeof parameters.gimm !== 'undefined' && parseInt(parameters.gimm, 10) === 0) {
//         whereStatements.push("m.abbreviation != 'GIMM'");
//     }

//     if (typeof parameters.instructor === 'string' && parameters.instructor.length > 0) {
//         whereStatements.push("CONCAT(f.first_name, ' ', f.last_name) LIKE ?");
//         queryParameters.push('%' + parameters.instructor + '%');
//     }

//     if (typeof parameters.level !== 'undefined' && parseInt(parameters.level, 10) !== 0) {
//         const classLevel = parseInt(parameters.level, 10);
//         if (Number.isInteger(classLevel)) {
//             whereStatements.push('c.number BETWEEN ? AND ?');
//             queryParameters.push(classLevel, classLevel + 99);
//         }
//     }

//     // if (parameters.sort === 'ASC') {
//     //     orderByStatements.push('c.number ASC');
//     // } else if (parameters.sort === 'DESC') {
//     //     orderByStatements.push('c.number DESC');
//     // }

//     if (whereStatements.length > 0) {
//         selectSql += ' WHERE ' + whereStatements.join(' AND ');
//     }

//     if (orderByStatements.length > 0) {
//         selectSql += ' ORDER BY ' + orderByStatements.join(', ');
//     }

//     const limit = Number(parameters.limit);
//     if (Number.isInteger(limit) && limit >= 1 && limit <= 5) {
//         selectSql += ' LIMIT ' + limit;
//     }

//     return await query(selectSql, queryParameters);
// }


export { getSensorData, getAllData, insertData };
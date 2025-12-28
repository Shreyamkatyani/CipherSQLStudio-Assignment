const mongoose = require('mongoose');
const Assignment = require('./models/Assignment');
const { connectDB, pool } = require('./config/db');
require('dotenv').config();

const seeds = [
    {
        title: "Select All Employees",
        description: "Retrieve all records from the employees table.",
        difficulty: "Easy",
        question: "Write a query to select all columns for all employees.",
        tables: [
            {
                tableName: "employees",
                columns: ["id", "name", "position", "salary"],
                data: [
                    [1, "Alice", "Manager", 75000],
                    [2, "Bob", "Developer", 60000],
                    [3, "Charlie", "Designer", 55000]
                ]
            }
        ],
        solution: "SELECT * FROM employees;"
    },
    {
        title: "High Earners",
        description: "Find employees earning more than $60,000.",
        difficulty: "Medium",
        question: "Write a query to select the name and salary of employees who earn more than 60000.",
        tables: [
            {
                tableName: "employees",
                columns: ["id", "name", "position", "salary"],
                data: [
                    [1, "Alice", "Manager", 75000],
                    [2, "Bob", "Developer", 60000],
                    [3, "Charlie", "Designer", 55000],
                    [4, "David", "Director", 120000]
                ]
            }
        ]
    }
];

const seedDB = async () => {
    await connectDB();

    // Seed MongoDB
    await Assignment.deleteMany({});
    await Assignment.insertMany(seeds);
    console.log('Assignments loaded');

    // Seed PostgreSQL
    const client = await pool.connect();
    try {
        for (const assignment of seeds) {
            for (const table of assignment.tables) {
                await client.query(`DROP TABLE IF EXISTS ${table.tableName}`);

                // Simple type inference
                const columnDefs = table.columns.map((col, idx) => {
                    const firstVal = table.data[0][idx];
                    return `${col} ${typeof firstVal === 'number' ? 'INTEGER' : 'TEXT'}`;
                }).join(', ');

                await client.query(`CREATE TABLE ${table.tableName} (${columnDefs})`);

                for (const row of table.data) {
                    const values = row.map(val => (typeof val === 'string' ? `'${val}'` : val)).join(', ');
                    await client.query(`INSERT INTO ${table.tableName} VALUES (${values})`);
                }
            }
        }
        console.log('Sandbox DB ready');
    } catch (err) {
        console.error(err);
    } finally {
        client.release();
        pool.end();
        process.exit();
    }
};

seedDB();

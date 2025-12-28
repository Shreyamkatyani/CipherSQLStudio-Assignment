const mongoose = require('mongoose');

const TableSchema = new mongoose.Schema({
    tableName: { type: String, required: true },
    columns: [{ type: String }],
    data: [[mongoose.Schema.Types.Mixed]] // 2D array for rows
});

const AssignmentSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], required: true },
    question: { type: String, required: true },
    tables: [TableSchema],
    expectedQuery: { type: String }, // Optional, for verification if we add it later
    solution: { type: String } // For reference
});

module.exports = mongoose.model('Assignment', AssignmentSchema);

const Assignment = require('../models/Assignment');
const { pool } = require('../config/db');
const OpenAI = require('openai');

// Initialize OpenAI
let openai;
if (process.env.LLM_API_KEY) {
    openai = new OpenAI({
        apiKey: process.env.LLM_API_KEY,
    });
}

// Get all assignments
exports.getAssignments = async (req, res) => {
    try {
        const assignments = await Assignment.find({}, 'title difficulty description');
        res.json(assignments);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get single assignment
exports.getAssignment = async (req, res) => {
    try {
        const assignment = await Assignment.findById(req.params.id);
        if (!assignment) return res.status(404).json({ error: 'Assignment not found' });
        res.json(assignment);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Execute Query
exports.executeQuery = async (req, res) => {
    const { query } = req.body;

    // Simple validation
    const forbidden = ['DROP', 'Delete', 'Update', 'Insert', 'Alter', 'Truncate'];
    for (let i = 0; i < forbidden.length; i++) {
        if (query.toLowerCase().includes(forbidden[i].toLowerCase())) {
            return res.status(400).json({ error: 'Only SELECT queries are allowed.' });
        }
    }

    try {
        const start = Date.now();
        const result = await pool.query(query);
        const duration = Date.now() - start;

        res.json({
            rows: result.rows,
            fields: result.fields.map(f => f.name),
            rowCount: result.rowCount,
            duration
        });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Get Hint (LLM)
exports.getHint = async (req, res) => {
    const { query, assignmentId, error } = req.body;

    if (!openai) {
        return res.status(503).json({ error: 'LLM service not configured (Missing API Key)' });
    }

    try {
        const assignment = await Assignment.findById(assignmentId);
        if (!assignment) return res.status(404).json({ error: 'Assignment not found' });

        const prompt = `Student query: ${query}. 
        Question: ${assignment.question}. 
        Error: ${error || 'None'}.
        Table info: ${JSON.stringify(assignment.tables)}.
        Give a short hint about what might be wrong.`;

        const response = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            messages: [{ role: 'user', content: prompt }],
        });

        res.json({ hint: response.choices[0].message.content });
    } catch (err) {
        console.error('LLM Error:', err);
        res.status(500).json({ error: 'Failed to generate hint. Please try again.' });
    }
};

const express = require('express');
const router = express.Router();
const { getAssignments, getAssignment, executeQuery, getHint } = require('../controllers/assignmentController');

router.get('/', getAssignments);
router.get('/:id', getAssignment);
router.post('/execute', executeQuery);
router.post('/hint', getHint);

module.exports = router;

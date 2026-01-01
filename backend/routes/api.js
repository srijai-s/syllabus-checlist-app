const express = require('express');
const router = express.Router();
const { generateChecklist } = require('../services/aiService');

router.post('/generate-checklist', async (req, res) => {
    const { syllabusText } = req.body;

    if (!syllabusText) {
        return res.status(400).json({ error: 'Syllabus text is required' });
    }

    try {
        console.log("Received request to generate checklist...");
        const checklistText = await generateChecklist(syllabusText);
        res.json({ checklistText });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;

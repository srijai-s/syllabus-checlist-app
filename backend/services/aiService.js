// Rule-based syllabus parser - No API required!

const generateChecklist = async (syllabusText) => {
    try {
        console.log("Using rule-based parser (no API required)...");

        const lines = syllabusText.split('\n').map(l => l.trim()).filter(l => l.length > 0);
        let result = '';
        let currentUnit = null;
        let currentTopic = null;

        // Keywords that indicate units/modules
        const unitKeywords = ['unit', 'module', 'chapter', 'week', 'section', 'part'];
        // Keywords that indicate topics
        const topicKeywords = ['topic', 'lesson', 'lecture'];
        // High-priority keywords (80/20 rule - core concepts)
        const highPriorityKeywords = ['introduction', 'fundamental', 'basic', 'core', 'essential', 'key', 'main', 'primary', 'critical'];
        // Low-priority keywords
        const lowPriorityKeywords = ['advanced', 'optional', 'supplementary', 'additional', 'extra', 'bonus'];

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            const lowerLine = line.toLowerCase();

            // Check if it's a unit/module header
            const isUnit = unitKeywords.some(keyword => {
                const regex = new RegExp(`^${keyword}\\s*\\d+|^${keyword}\\s*[ivxlcdm]+`, 'i');
                return regex.test(lowerLine);
            });

            if (isUnit) {
                currentUnit = line;
                result += `\nUnit: ${line}\n`;
                currentTopic = null;
                continue;
            }

            // Check if it's a topic header
            const isTopic = topicKeywords.some(keyword => lowerLine.startsWith(keyword));

            if (isTopic || (line.endsWith(':') && line.length < 60)) {
                currentTopic = line.replace(':', '');
                result += `Topic: ${currentTopic}\n`;
                continue;
            }

            // If we have context, treat as content to convert to tasks
            if (currentUnit || currentTopic) {
                // Skip very short lines or lines that look like headers
                if (line.length < 10 || line.match(/^[A-Z\s]+$/)) continue;

                // Determine priority based on keywords
                let priority = 'Medium';
                if (highPriorityKeywords.some(kw => lowerLine.includes(kw))) {
                    priority = 'High';
                } else if (lowPriorityKeywords.some(kw => lowerLine.includes(kw))) {
                    priority = 'Low';
                }

                // Convert line to actionable task
                let task = line;
                if (!task.toLowerCase().startsWith('learn') &&
                    !task.toLowerCase().startsWith('understand') &&
                    !task.toLowerCase().startsWith('study')) {
                    task = `Study ${task}`;
                }

                result += `- [${priority}] ${task}\n`;
            }
        }

        // If no structure was detected, create a simple breakdown
        if (!result.trim()) {
            result = `Unit: General Study Topics\n`;
            result += `Topic: Course Content\n`;

            const chunks = syllabusText.split(/[,;.]/).filter(c => c.trim().length > 10);
            chunks.slice(0, 10).forEach((chunk, idx) => {
                const priority = idx < 3 ? 'High' : idx < 7 ? 'Medium' : 'Low';
                result += `- [${priority}] Study ${chunk.trim()}\n`;
            });
        }

        return result;

    } catch (error) {
        console.error("Parser Error:", error);

        // Ultimate fallback
        return `Unit: Study Plan
Topic: Course Overview
- [High] Review the entire syllabus carefully
- [High] Identify key topics and themes
- [Medium] Create a study schedule
- [Low] Gather supplementary materials`;
    }
};

module.exports = { generateChecklist };

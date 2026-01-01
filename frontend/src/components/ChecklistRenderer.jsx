import React, { useState, useEffect } from 'react';

const ChecklistRenderer = ({ checklistText }) => {
    const [items, setItems] = useState([]);

    // Parse text on mount or change
    useEffect(() => {
        if (!checklistText) return;
        const parsed = parseChecklist(checklistText);
        setItems(parsed);
    }, [checklistText]);

    const toggleTask = (index) => {
        const newItems = [...items];
        newItems[index].checked = !newItems[index].checked;
        setItems(newItems);
        // In a real app, save to localStorage here
    };

    if (!items.length) return null;

    return (
        <div className="checklist-section">
            <h2>2. Your Study Checklist</h2>
            <div className="checklist-container">
                {items.map((item, idx) => (
                    <div key={idx} className={`checklist-item type-${item.type} priority-${item.priority}`}>
                        {item.type === 'task' ? (
                            <label>
                                <input
                                    type="checkbox"
                                    checked={item.checked || false}
                                    onChange={() => toggleTask(idx)}
                                />
                                <span className="task-text">{item.text}</span>
                                {item.priority && <span className={`badge ${item.priority}`}>{item.priority}</span>}
                            </label>
                        ) : (
                            <div className="header-text">{item.text}</div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

// Simple Parser for the custom text format
const parseChecklist = (text) => {
    const lines = text.split('\n');
    const result = [];

    lines.forEach(line => {
        line = line.trim();
        if (!line) return;

        if (line.startsWith('Unit:')) {
            result.push({ type: 'unit', text: line.replace('Unit:', '').trim() });
        } else if (line.startsWith('Topic:')) {
            result.push({ type: 'topic', text: line.replace('Topic:', '').trim() });
        } else if (line.startsWith('-')) {
            // Task line: "- [High] Task description"
            const match = line.match(/- \[(.*?)\] (.*)/);
            if (match) {
                result.push({
                    type: 'task',
                    priority: match[1], // High/Medium/Low
                    text: match[2],
                    checked: false
                });
            } else {
                // Fallback for simple bullets
                result.push({ type: 'task', text: line.replace('-', '').trim(), priority: 'Medium', checked: false });
            }
        }
    });
    return result;
};

export default ChecklistRenderer;

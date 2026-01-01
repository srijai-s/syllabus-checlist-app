import React, { useState } from 'react';

const SyllabusInput = ({ onGenerate, isLoading }) => {
    const [text, setText] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        onGenerate(text);
    };

    return (
        <div className="input-section">
            <h2>1. Paste Syllabus</h2>
            <form onSubmit={handleSubmit}>
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Paste your course syllabus here..."
                    rows={10}
                    disabled={isLoading}
                />
                <button type="submit" disabled={isLoading || !text.trim()}>
                    {isLoading ? 'Generating Checklists...' : 'Generate Study Plan'}
                </button>
            </form>
        </div>
    );
};

export default SyllabusInput;

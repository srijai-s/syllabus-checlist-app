import React, { useState } from 'react';
import SyllabusInput from './components/SyllabusInput';
import ChecklistRenderer from './components/ChecklistRenderer';
import './App.css';

function App() {
  const [checklistText, setChecklistText] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGenerate = async (text) => {
    setIsLoading(true);
    setError(null);
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';
      const response = await fetch(`${API_URL}/api/generate-checklist`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ syllabusText: text }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate checklist');
      }

      const data = await response.json();
      setChecklistText(data.checklistText);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>Syllabus-to-Checklist Planner</h1>
        <p>Using 80/20 Principle</p>
      </header>
      <main>
        <SyllabusInput onGenerate={handleGenerate} isLoading={isLoading} />
        {error && <div className="error">{error}</div>}
        <ChecklistRenderer checklistText={checklistText} />
      </main>
    </div>
  );
}

export default App;

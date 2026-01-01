# Syllabus-to-Checklist Study Planner

Convert unstructured academic syllabi into structured, prioritized study checklists using the 80/20 (Pareto) principle.

## Features

- 📝 **Smart Parsing**: Automatically detects units, topics, and converts them into actionable tasks
- 🎯 **80/20 Prioritization**: Tasks are categorized as High/Medium/Low impact
- ✅ **Interactive Checklist**: Check off tasks as you complete them
- 💾 **Local Storage**: Your progress is saved automatically
- 🚀 **No API Keys Required**: Works completely offline with rule-based parsing

## Tech Stack

- **Frontend**: React + Vite
- **Backend**: Node.js + Express
- **Parsing**: Custom rule-based algorithm (no external AI APIs)

## Local Development

### Prerequisites
- Node.js (v18+)

### Setup

1. Clone the repository:
```bash
git clone https://github.com/srijai-s/syllabus-checklist-app.git
cd syllabus-checklist-app
```

2. Install backend dependencies:
```bash
cd backend
npm install
npm start
```

3. Install frontend dependencies (in a new terminal):
```bash
cd frontend
npm install
npm run dev
```

4. Open http://localhost:5173 in your browser

## Deployment

See [deployment_plan.md](deployment_plan.md) for detailed deployment instructions.

## How It Works

The application uses pattern matching and keyword analysis to:
1. Detect units/modules (keywords: "Unit", "Module", "Chapter", etc.)
2. Identify topics and subtopics
3. Convert content into actionable study tasks
4. Assign priorities based on keywords:
   - **High**: "introduction", "fundamental", "basic", "core", "essential"
   - **Low**: "advanced", "optional", "supplementary"
   - **Medium**: Everything else

## License

MIT

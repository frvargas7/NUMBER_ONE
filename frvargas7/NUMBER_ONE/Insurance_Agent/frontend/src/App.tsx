import React, { useState } from 'react';
import { AssessmentForm, AssessmentPayload } from './components/AssessmentForm';
import { Results } from './components/Results';

function App() {
  const [results, setResults] = useState<any[]>([]);

  const handleSubmit = async (payload: AssessmentPayload) => {
    const backendBase = import.meta?.env?.VITE_BACKEND_URL || 'http://localhost:4000';
    const resp = await fetch(`${backendBase}/api/assess`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await resp.json();
    setResults(data.results || []);
  };

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 16 }}>
      <h1>Solopreneur Insurance Assistant</h1>
      <AssessmentForm onSubmit={handleSubmit} />
      <Results results={results} />
    </div>
  );
}

export default App;


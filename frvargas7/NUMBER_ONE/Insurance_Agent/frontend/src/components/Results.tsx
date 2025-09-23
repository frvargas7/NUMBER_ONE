import React from 'react';

export function Results({ results }: { results: any[] }) {
  if (!results?.length) return <p>No recommendations yet.</p>;
  return (
    <div style={{ marginTop: 16 }}>
      <h2>Recommendations</h2>
      <ul>
        {results.map((r) => (
          <li key={r.ruleId}>
            <strong>{r.coverageName}</strong> ({r.category}) - {r.reason}
          </li>
        ))}
      </ul>
    </div>
  );
}


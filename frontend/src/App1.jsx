import React, { useState } from 'react';
import './App.css';

function App1() {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/search', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query }),
    });
    const data = await res.json();
    setResponse(data.message || 'Search complete');
  };

  return (
    <div className="app">
      <h1>Google</h1>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search Google"
        />
        <button type="submit">Search</button>
      </form>
      <p>{response}</p>
    </div>
  );
}

export default App1;


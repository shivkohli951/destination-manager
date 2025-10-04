// App.jsx
import React, { useState } from 'react';
import './App.css';

function App() {
  const [destinations, setDestinations] = useState([
    { id: 1, place: 'Paris', country: 'France' },
    { id: 2, place: 'Tokyo', country: 'Japan' },
    { id: 3, place: 'New York', country: 'USA' }
  ]);

  const deleteDestination = (id) => {
    setDestinations(destinations.filter(dest => dest.id !== id));
  };

  return (
    <div className="App">
      <h1>Destination Manager</h1>
      <ul>
        {destinations.map(dest => (
          <li key={dest.id}>
            {dest.place}, {dest.country}
            <button onClick={() => deleteDestination(dest.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

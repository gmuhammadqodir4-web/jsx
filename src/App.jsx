import React from 'react';
import GameCard from './GameCard';
import './index.css';

function App() {
  return (
    <div className="app-container">
      <h1>Mening sevimli o'yinlarim</h1>
      <div className="cards-grid">
        <GameCard title="Minecraft" emoji="🧱" rating="4.9" />
        <GameCard title="Counter-Strike 2" emoji="🎯" rating="4.7" />
        <GameCard title="GTA V" emoji="🚗" rating="4.8" />
      </div>
    </div>
  );
}

export default App;
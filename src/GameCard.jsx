import React from 'react';

function GameCard({ title, emoji, rating }) {
  return (
    <div className="game-card">
      <span className="game-emoji">{emoji}</span>
      <h2 className="game-title">{title}</h2>
      <p className="game-rating">Reyting: {rating} / 5</p>
    </div>
  );
}

export default GameCard;
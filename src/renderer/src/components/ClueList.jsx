import React from "react";

export default function ClueList({ clues, direction }) {
  return (
    <div>
      <h2 className="font-bold">{direction}</h2>
      <ul>
        {Object.entries(clues).map(([num, clue]) => (
          <li key={num} className="mb-1">
            <span className="font-bold">{num}.</span> {clue}
          </li>
        ))}
      </ul>
    </div>
  );
}

import React from "react";
import "../CrosswordGrid.css";

const gridData = [
  [{ black: true }, { black: true }, { number: 1 }, { number: 2 }, { number: 3 }],
  [{ black: true }, { number: 4 }, {}, {}, {}],
  [{ number: 5 }, {}, {}, {}, {}],
  [{ number: 6 }, {}, {}, {}, {}],
  [{ number: 7 }, {}, {}, { black: true }, { black: true }]
];

export default function CrosswordGrid({ userAnswers, handleCellChange, isSolved }) {
  return (
    <div className="crossword-grid">
      {gridData.map((row, rowIndex) => (
        <div key={rowIndex} className="crossword-row">
          {row.map((cell, colIndex) => {
            if (cell.black) {
              return <div key={colIndex} className="cell black"></div>;
            }
            const cellId = `cell-${rowIndex * 5 + colIndex}`; // consistent with App.jsx

            return (
              <div key={colIndex} className="cell">
                {cell.number && <span className="cell-number">{cell.number}</span>}
                <input
                  type="text"
                  maxLength="1"
                  className="cell-input"
                  value={userAnswers[cellId] || ""}
                  onChange={(e) => handleCellChange(e, cellId)}
                  disabled={isSolved} // lock inputs if puzzle solved
                />
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

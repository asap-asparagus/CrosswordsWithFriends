import React, { useState, useEffect } from "react";
import CrosswordGrid from "./components/CrosswordGrid";
//import ClueList from "./components/ClueList";

// Placeholder for the ClueList component.
const ClueList = ({ title, clues }) => {
  return (
    <div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <ul className="space-y-1 text-base">
        {Object.entries(clues).map(([key, value]) => (
          <li key={key} className="p-1 rounded-md">
            <span className="font-semibold">{key}.</span> {value}
          </li>
        ))}
      </ul>
    </div>
  );
};


// The provided JSON data, now included directly in the file.
const puzzleData = {
  "title": "Mini Puzzle 1",
  "clues": {
    "across": {
      "1": "Icon of the Cuban Revolution",
      "4": "Sound of a fall",
      "5": "Sound of a spring",
      "6": "How far an electric vehicle can go before recharging",
      "7": "GPS lines; abbr"
    },
    "down": {
      "1": "Goatees grow on them",
      "2": "Like a deadlocked jury",
      "3": "Slight advantage",
      "4": "Mushroom-headed character of the Mario games",
      "5": "Sound of winter"
    }
  },
  "answers": {
    "across": { "1": "CHE", "4": "THUD", "5": "BOING", "6": "RANGE", "7": "RDS" },
    "down": { "1": "CHINS", "2": "HUNG", "3": "EDGE", "4": "TOAD", "5": "BRR" }
  }
};

const clueCoordinates = {
  // ACROSS
  "across-1": [ { row: 0, col: 2 }, { row: 0, col: 3 }, { row: 0, col: 4 } ], // CHE
  "across-4": [ { row: 1, col: 1 }, { row: 1, col: 2 }, { row: 1, col: 3 }, { row: 1, col: 4 } ], // THUD
  "across-5": [ { row: 2, col: 0 }, { row: 2, col: 1 }, { row: 2, col: 2 }, { row: 2, col: 3 }, { row: 2, col: 4 } ], // BOING
  "across-6": [ { row: 3, col: 0 }, { row: 3, col: 1 }, { row: 3, col: 2 }, { row: 3, col: 3 }, { row: 3, col: 4 } ], // RANGE
  "across-7": [ { row: 4, col: 0 }, { row: 4, col: 1 }, { row: 4, col: 2 } ], // RDS (fits remaining cells)

  // DOWN
  "down-1": [ { row: 0, col: 2 }, { row: 1, col: 2 }, { row: 2, col: 2 }, { row: 3, col: 2 }, { row: 4, col: 2 } ], // CHINS
  "down-2": [ { row: 0, col: 3 }, { row: 1, col: 3 }, { row: 2, col: 3 }, { row: 3, col: 3 } ], // HUNG
  "down-3": [ { row: 0, col: 4 }, { row: 1, col: 4 }, { row: 2, col: 4 }, { row: 3, col: 4 } ], // EDGE
  "down-4": [ { row: 1, col: 1 }, { row: 2, col: 1 }, { row: 3, col: 1 }, { row: 4, col: 1 } ], // TOAD
  "down-5": [ { row: 2, col: 0 }, { row: 3, col: 0 }, { row: 4, col: 0 } ] // BRR
};


const App = () => {
  const [startTime, setStartTime] = useState(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [timerInterval, setTimerInterval] = useState(null);
  const [isSolved, setIsSolved] = useState(false);
  const [userAnswers, setUserAnswers] = useState({});
  const [message, setMessage] = useState(null);

  useEffect(() => {
    // Clear the interval when the component unmounts
    return () => clearInterval(timerInterval);
  }, [timerInterval]);

  const handleGo = () => {
    // Stop any existing timer before starting a new one
    if (timerInterval) {
      clearInterval(timerInterval);
    }
    const start = Date.now();
    setStartTime(start);
    setElapsedTime(0);
    setIsSolved(false);
    setMessage(null);
    setUserAnswers({});

    // Start a new timer
    const interval = setInterval(() => {
      setElapsedTime(Math.floor((Date.now() - start) / 1000));
    }, 1000);
    setTimerInterval(interval);
  };

  const handleCellChange = (e, cellId) => {
    if (!startTime || isSolved) return;
    const { value } = e.target;
    setUserAnswers(prev => ({
      ...prev,
      [cellId]: value.toUpperCase(),
    }));
  };

  const getAnswerFromGrid = (direction, clueKey) => {
    let answer = "";
    const key = `${direction}-${clueKey}`;
    const cells = clueCoordinates[key];
    if (cells) {
      answer = cells.map(cell => {
        const index = cell.row * 5 + cell.col;
        return userAnswers[`cell-${index}`] || "";
      }).join('');
    }
    return answer;
  };

  const checkAnswers = () => {
    if (isSolved) return;

    let allCorrect = true;

    // Check across answers
    for (const key in puzzleData.answers.across) {
      if (puzzleData.answers.across.hasOwnProperty(key)) {
        const userAnswer = getAnswerFromGrid("across", key);

      // Debug log to see what the user has entered vs the correct answer
      console.log("Across", key, "User:", userAnswer, "Answer:", puzzleData.answers.across[key]);

        if (userAnswer.toUpperCase() !== puzzleData.answers.across[key].toUpperCase()) {
          allCorrect = false;
          break;
        }
      }
    }

    // Check down answers only if across answers are correct so far
    if (allCorrect) {
      for (const key in puzzleData.answers.down) {
        if (puzzleData.answers.down.hasOwnProperty(key)) {
          const userAnswer = getAnswerFromGrid("down", key);


      // Debug log for down clues
      console.log("Down", key, "User:", userAnswer, "Answer:", puzzleData.answers.down[key]);

          if (userAnswer.toUpperCase() !== puzzleData.answers.down[key].toUpperCase()) {
            allCorrect = false;
            break;
          }
        }
      }
    }

    if (allCorrect) {
      clearInterval(timerInterval);
      setIsSolved(true);
      console.log(`Puzzle solved in ${elapsedTime} seconds.`);
      setMessage({ type: 'success', text: `Congratulations! You solved the puzzle in ${elapsedTime} seconds.` });
    } else {
      setMessage({ type: 'error', text: "Incorrect answers. Keep trying!" });
    }
    
    // Clear the message after a few seconds
    setTimeout(() => {
      setMessage(null);
    }, 20000);
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(remainingSeconds).padStart(2, '0');
    return `${formattedMinutes}:${formattedSeconds}`;
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 font-sans flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-2xl">
        <h2 className="text-3xl font-bold text-center mb-4">{puzzleData.title}</h2>
        
        <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-6">
          <button
            onClick={handleGo}
            disabled={startTime !== null && !isSolved}
            className="bg-blue-500 text-white font-bold py-2 px-6 rounded-full shadow-lg hover:bg-blue-600 transition-colors duration-200 disabled:bg-gray-400"
          >
            Go
          </button>
          <button
            onClick={checkAnswers}
            disabled={!startTime || isSolved}
            className="bg-green-500 text-white font-bold py-2 px-6 rounded-full shadow-lg hover:bg-green-600 transition-colors duration-200 disabled:bg-gray-400"
          >
            Check Answers
          </button>
        </div>
        
        <div className="text-center mb-6">
          <span className="text-xl font-mono text-gray-800">
            Time: {formatTime(elapsedTime)}
          </span>
        </div>
        
        {message && (
          <div className={`text-center p-4 font-bold rounded-lg mb-6 ${message.type === 'success' ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}`}>
            {message.text}
          </div>
        )}

        <CrosswordGrid userAnswers={userAnswers} handleCellChange={handleCellChange} isSolved={isSolved} />
        
        <div className="flex flex-col md:flex-row md:space-x-8 mt-6">
          <div className="md:w-1/2">
            <ClueList title="Across" clues={puzzleData.clues.across} />
          </div>
          <div className="md:w-1/2 mt-6 md:mt-0">
            <ClueList title="Down" clues={puzzleData.clues.down} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;

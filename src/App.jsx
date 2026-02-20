import React from 'react';
import { useTimer } from "./hooks/useTimer";
import "./index.css"; // <--- Import your new CSS file here

const INITIAL_TIME = 90 * 60;

function App() {
  const { time, start, stop, reset } = useTimer(INITIAL_TIME);

  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (time / INITIAL_TIME) * circumference;

  const formatTime = (time) => `${time < 10 ? `0${time}` : time}`;  

  const timeString = `${formatTime(Math.floor(time / 60))}:${formatTime(time % 60)}`;
  return (
    <div className="container">
      <div className="timer-wrapper">
        <svg width="200" height="200">
          <circle
            cx="100"
            cy="100"
            r={radius}
            stroke="#333"
            strokeWidth="6"
            fill="transparent"
          />
          <circle
            className="progress-ring"
            cx="100"
            cy="100"
            r={radius}
            stroke="#d936f1"
            strokeWidth="6"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </svg>
        <h1 className="time-display">{timeString}</h1>
      </div>

      <button 
        onClick={time === 0 ? reset : start} 
        className="start-button"
      >
        {time === 0 ? "RESET" : "START"}
      </button>

      <div className="secondary-controls">
        <button onClick={stop} className="secondary-btn">Stop</button>
        <button onClick={reset} className="secondary-btn">Reset</button>
      </div>
    </div>
  );
}

export default App;
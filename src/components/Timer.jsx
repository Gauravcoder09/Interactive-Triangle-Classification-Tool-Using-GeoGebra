import React from 'react';

export const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

const Timer = ({ time }) => {
    return (
        <div className="timer-display">
            <span className="timer-label">TIME:</span>
            <span className="timer-value">{formatTime(time)}</span>
        </div>
    );
};

export default Timer;

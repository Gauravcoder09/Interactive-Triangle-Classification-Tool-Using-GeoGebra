import React from 'react';
import Timer from './Timer';

const Instructions = ({ time, onReset }) => {
    return (
        <div className="instructions">
            <div className="instruction-list">
                <Timer time={time} />
                <div className="instruction-item">
                    <span className="number">1.</span>
                    <span className="text">Measure the edges of the triangles using the ruler!</span>
                </div>
                <div className="instruction-item">
                    <span className="number">2.</span>
                    <span className="text">Drag the triangles into the suitable category</span>
                </div>
            </div>
            <button className="reset-btn" onClick={onReset} title="Reset Game">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46C19.54 15.03 20 13.57 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74C4.46 8.97 4 10.43 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z" fill="currentColor" />
                </svg>
            </button>
        </div>
    );
};

export default Instructions;

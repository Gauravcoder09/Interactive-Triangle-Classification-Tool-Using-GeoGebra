import React from 'react';

const Ruler = ({ position, angle, onMouseDown, onHandleMouseDown }) => {
    return (
        <div
            className="ruler-container"
            style={{
                left: position.x,
                top: position.y,
                transform: `rotate(${angle}deg)`,
                transformOrigin: '0 50%'
            }}
            onMouseDown={onMouseDown}
        >
            <div className="ruler-body">
                {/* Generate ruler marks from 0 to 15 with subdivisions */}
                {Array.from({ length: 76 }, (_, i) => {
                    const value = i * 0.2; // 0.2 increments for fine divisions
                    const isMainMark = i % 5 === 0; // Every 5th mark is a main number
                    const isMidMark = i % 5 === 2 || i % 5 === 3; // Slightly longer mid-marks

                    return (
                        <div key={i} className="ruler-mark">
                            <div className={`tick ${isMainMark ? 'main' : isMidMark ? 'mid' : 'small'}`}></div>
                            {isMainMark && <span className="number">{Math.round(value)}</span>}
                        </div>
                    );
                })}
            </div>
            <div
                className="ruler-handle"
                onMouseDown={onHandleMouseDown}
            ></div>
        </div>
    );
};

export default Ruler;

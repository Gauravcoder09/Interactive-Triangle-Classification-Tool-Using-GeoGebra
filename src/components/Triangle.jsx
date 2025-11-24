import React from 'react';
import { triangleShapes } from '../constants';

const Triangle = ({ triangle, onDragStart }) => {
    if (triangle.placed) return null;

    return (
        <div
            className="triangle"
            style={{
                left: triangle.position.x,
                top: triangle.position.y
            }}
            draggable={true}
            onDragStart={(e) => onDragStart(e, triangle)}
        >
            <svg width="120" height="110" viewBox="0 0 120 110">
                <polygon
                    points={triangleShapes[triangle.shape]}
                    fill={triangle.color}
                    stroke="#333"
                    strokeWidth="2"
                />
            </svg>
        </div>
    );
};

export default Triangle;

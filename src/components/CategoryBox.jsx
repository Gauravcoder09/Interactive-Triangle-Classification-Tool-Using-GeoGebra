import React from 'react';
import { triangleShapes } from '../constants';

const CategoryBox = ({ category, title, triangles, onDragOver, onDrop }) => {
    const placedTriangles = triangles.filter(t => t.placed && t.placedIn === category);
    const count = placedTriangles.length;

    return (
        <div className="category-container">
            <div
                className={`category-box ${category}`}
                onDragOver={onDragOver}
                onDrop={(e) => onDrop(e, category)}
            >
                <h3>{title}</h3>
                <p className="hint">Drop triangles here</p>

                {/* Show placed triangles */}
                <div className="placed-triangles">
                    {placedTriangles.map(triangle => (
                        <svg key={triangle.id} width="80" height="70" viewBox="0 0 120 110">
                            <polygon
                                points={triangleShapes[triangle.shape]}
                                fill={triangle.color}
                                stroke="#333"
                                strokeWidth="2"
                            />
                        </svg>
                    ))}
                </div>
            </div>

            {/* Checkmarks beside box */}
            <div className="checkmarks">
                {[...Array(count)].map((_, i) => (
                    <div key={i} className="checkmark">✓</div>
                ))}
            </div>
        </div>
    );
};

export default CategoryBox;

import { useState, useEffect } from 'react';
import './App.css';
import { initialTriangles } from './constants';
import Instructions from './components/Instructions';
import Ruler from './components/Ruler';
import Triangle from './components/Triangle';
import CategoryBox from './components/CategoryBox';
import SuccessMessage from './components/SuccessMessage';

function App() {
    const [triangles, setTriangles] = useState(initialTriangles);
    const [rulerPosition, setRulerPosition] = useState({ x: 320, y: 120 });
    const [rulerAngle, setRulerAngle] = useState(0);
    const [isDraggingRuler, setIsDraggingRuler] = useState(false);
    const [isRotatingRuler, setIsRotatingRuler] = useState(false);
    const [draggedTriangle, setDraggedTriangle] = useState(null);
    const [time, setTime] = useState(0);
    const [isTimerRunning, setIsTimerRunning] = useState(false);
    const [timerStarted, setTimerStarted] = useState(false);
    const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

    // Timer effect
    useEffect(() => {
        let interval;
        if (isTimerRunning) {
            interval = setInterval(() => {
                setTime(prevTime => prevTime + 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [isTimerRunning]);

    // Start timer on first interaction
    const startTimer = () => {
        if (!timerStarted) {
            setIsTimerRunning(true);
            setTimerStarted(true);
        }
    };

    // Check if all triangles are correctly placed
    useEffect(() => {
        const allPlaced = triangles.every(t => t.placed);
        if (allPlaced && timerStarted) {
            setIsTimerRunning(false);
        }
    }, [triangles, timerStarted]);

    // Handle ruler rotation via red handle
    const handleHandleMouseDown = (e) => {
        e.stopPropagation();
        startTimer();
        setIsRotatingRuler(true);
    };

    // Handle ruler drag (anywhere except handle)
    const handleRulerMouseDown = (e) => {
        startTimer();
        if (!isRotatingRuler) {
            setIsDraggingRuler(true);
            const offsetX = e.clientX - rulerPosition.x;
            const offsetY = e.clientY - rulerPosition.y;
            setDragOffset({ x: offsetX, y: offsetY });
        }
    };

    const handleMouseMove = (e) => {
        if (isRotatingRuler) {
            const dx = e.clientX - rulerPosition.x;
            const dy = e.clientY - rulerPosition.y;
            const angle = Math.atan2(dy, dx) * (180 / Math.PI);
            setRulerAngle(angle);
        } else if (isDraggingRuler) {
            setRulerPosition({
                x: e.clientX - dragOffset.x,
                y: e.clientY - dragOffset.y
            });
        }
    };

    const handleMouseUp = () => {
        setIsDraggingRuler(false);
        setIsRotatingRuler(false);
    };

    // Handle triangle drag
    const handleTriangleDragStart = (e, triangle) => {
        if (triangle.placed) return;
        startTimer();
        setDraggedTriangle(triangle);
        e.dataTransfer.effectAllowed = 'move';
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    };

    const handleDrop = (e, category) => {
        e.preventDefault();
        if (!draggedTriangle) return;

        const isCorrect = draggedTriangle.type === category;

        if (isCorrect) {
            setTriangles(prev => prev.map(t =>
                t.id === draggedTriangle.id
                    ? { ...t, placed: true, placedIn: category }
                    : t
            ));
        }

        setDraggedTriangle(null);
    };

    // Reset game
    const handleReset = () => {
        setTriangles(initialTriangles);
        setRulerAngle(0);
        setTime(0);
        setIsTimerRunning(false);
        setTimerStarted(false);
    };

    return (
        <div
            className="app"
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
        >
            <Instructions time={time} onReset={handleReset} />

            <div className="game-area">
                <Ruler
                    position={rulerPosition}
                    angle={rulerAngle}
                    onMouseDown={handleRulerMouseDown}
                    onHandleMouseDown={handleHandleMouseDown}
                />

                {triangles.map(triangle => (
                    <Triangle
                        key={triangle.id}
                        triangle={triangle}
                        onDragStart={handleTriangleDragStart}
                    />
                ))}

                <div className="category-boxes">
                    <CategoryBox
                        category="equilateral"
                        title="Equilateral Triangle"
                        triangles={triangles}
                        onDragOver={handleDragOver}
                        onDrop={handleDrop}
                    />
                    <CategoryBox
                        category="isosceles"
                        title="Isosceles Triangle"
                        triangles={triangles}
                        onDragOver={handleDragOver}
                        onDrop={handleDrop}
                    />
                    <CategoryBox
                        category="scalene"
                        title="Scalene Triangle"
                        triangles={triangles}
                        onDragOver={handleDragOver}
                        onDrop={handleDrop}
                    />
                </div>
            </div>

            {triangles.every(t => t.placed) && (
                <SuccessMessage time={time} onReset={handleReset} />
            )}
        </div>
    );
}

export default App;

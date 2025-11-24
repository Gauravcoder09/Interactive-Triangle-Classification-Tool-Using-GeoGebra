import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { formatTime } from './Timer';

const SuccessMessage = ({ time, onReset }) => {
    useEffect(() => {
        // Trigger confetti animation on mount
        const duration = 3000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 2000 };

        const randomInRange = (min, max) => Math.random() * (max - min) + min;

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);

            // Since particles fall down, start a bit higher than random
            confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
            });
            confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
            });
        }, 250);

        // Also fire a big burst in the center
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            zIndex: 2000
        });

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="success-overlay">
            <div className="success-message">
                <div className="success-icon">🎉</div>
                <h2>Congratulations!</h2>
                <p>You correctly classified all triangles!</p>
                <div className="success-time">
                    <span className="time-label">Your Time:</span>
                    <span className="time-value">{formatTime(time)}</span>
                </div>
                <button onClick={onReset}>Play Again</button>
            </div>
        </div>
    );
};

export default SuccessMessage;

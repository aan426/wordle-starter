//Set Up and display timer
import { useState, useEffect } from 'react';
import '../styles/WordleTimer.css';

function WordleTimer({ gameId, isFinished }) {
    const [elapsed, setElapsed] = useState(0);

    useEffect(() => {
        if (!gameId) return;

        // Unique storage keys for each game: to preserve after refreshing
        const startKey = `wordle_start_${gameId}`;
        const finalKey = `wordle_final_${gameId}`;

        // Retrieve original start time or initialize it
        let startTime = Number(sessionStorage.getItem(startKey));

        if (!startTime || !Number.isFinite(startTime)) {
            startTime = Date.now();
            sessionStorage.setItem(startKey, startTime);
        }

        // Check whether a final time was already saved
        let finalTime = sessionStorage.getItem(finalKey);

        // Stop and save the timer when the game finishes
        if (isFinished && finalTime === null) {
            finalTime = Math.floor(
                (Date.now() - startTime) / 1000
            ).toString();

            sessionStorage.setItem(finalKey, finalTime);
        }

        // Calculate elapsed seconds
        function updateTimer() {
            const savedTime = sessionStorage.getItem(finalKey);

            if (savedTime !== null) {
                setElapsed(Number(savedTime));
            } else {
                setElapsed(
                    Math.floor((Date.now() - startTime) / 1000)
                );
            }
        }

        updateTimer();

        // Don't start interval if game is finished
        if (isFinished) return;

        const interval = setInterval(updateTimer, 1000);

        return () => clearInterval(interval);

    }, [gameId, isFinished]);

    // Format seconds into MM:SS
    const minutes = Math.floor(elapsed / 60);
    const seconds = elapsed % 60;

    const formattedTime =
        `${String(minutes).padStart(2, '0')}:` +
        `${String(seconds).padStart(2, '0')}`;

    return (
        <div className="wordle-timer">
            <h3>Timer</h3>

            <div className="timer-display">
                {formattedTime}
            </div>
        </div>
    );
}

export default WordleTimer;

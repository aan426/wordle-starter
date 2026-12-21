import './HomePage.css';
import { useNavigate } from 'react-router-dom';

// Big redesign, only create a user at WordleChoice
function HomePage() {
    const navigate = useNavigate();

    return (
        <div className="home-page">
            <div className="welcome-box">
                <div className="welcome-content">
                    <h1>Welcome to Infinite Wordle!</h1>
                    <p>Infinite Wordle is a fun twist on the classic word-guessing game.</p>
                    <p> Pick the word length (5-8 letters) and begin Guessing. <br />
                        How fast you can guess the hidden word? <br />
                        How many times?
                    </p>
                    <p>Click the start button to begin!</p>

                </div> 

                <button
                    className="start-button"
                    onClick={() => navigate('/wordle')}
                >
                    Start
                </button>
            </div>
        </div>
    );
}

export default HomePage;
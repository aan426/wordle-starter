import { Link } from "react-router-dom";
import './HomePage.css';

function HomePage() {
    return (
        <div className="home-page">
            <div className="welcome-box">
                <div className="welcome-content">
                    <h1>Welcome to Infinite Wordle!</h1>
                    <p>Infinite Wordle is a fun twist on the classic word-guessing game.</p>
                    <p> Pick the word length (5-8 letters) and begin Guessing. 
                        See how fast you can guess the hidden word?</p>
                    <p>Click the start button to begin!</p>

                </div> 
            
                <Link to="/wordle" className="start-button">
                    Start
                </Link>

            </div>
        </div>
    )
}

export default HomePage;
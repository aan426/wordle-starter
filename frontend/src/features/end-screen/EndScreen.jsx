function EndScreen({ winStatus }) {

    return (
        <div className="end-screen-overlay">
            <div className="end-screen-modal">

                {winStatus ? (
                    <h1>You Win! 🎉</h1>
                ) : (
                    <h1>You Lose!</h1>
                )}

            </div>
        </div>
    );
}

export default EndScreen;
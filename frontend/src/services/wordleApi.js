import { API_URL } from '../config';

// Handle API responses and errors helper
async function handleResponse(response) {
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(data.detail || 'Something went wrong');
    }

    return data;
}

// Fetch target word
export async function getTargetWord(gameId, userId) {
    const response = await fetch(
        `${API_URL}/api/wordle/target-word/${gameId}/${userId}`
    );

    const data = await handleResponse(response);

    return data.target_word;
}

// Fetch user scores
export async function getUserScore(userId) {
    const response = await fetch(
        `${API_URL}/api/wordle/score/${userId}`
    );

    const data = await handleResponse(response);

    return {
        wins: data.win_score,
        totalGames: data.total_games
    };
}

// Delete game
export async function deleteWordleGame(gameId, userId) {
    const response = await fetch(
        `${API_URL}/api/wordle/game/${gameId}/${userId}`,
        { method: 'DELETE' }
    );

    return handleResponse(response);
}

// Delete user
export async function deleteWordleUser(userId) {
    const response = await fetch(
        `${API_URL}/api/wordle/user/${userId}`,
        { method: 'DELETE' }
    );

    return handleResponse(response);
}
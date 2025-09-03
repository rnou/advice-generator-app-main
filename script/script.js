// DOM elements
const adviceIdElement = document.getElementById('advice-id');
const adviceTextElement = document.getElementById('advice-text');
const diceButton = document.getElementById('dice-btn');

const API_URL = 'https://api.adviceslip.com/advice';

function addDiceAnimation() {
    diceButton.style.transform = 'translateX(-50%) rotate(360deg)';
    setTimeout(() => {
        diceButton.style.transform = 'translateX(-50%) rotate(0deg)';
    }, 300);
}

async function fetchAdvice() {
    try {

        addDiceAnimation();

        // Disable button and show loading state
        diceButton.disabled = true;
        diceButton.style.opacity = '0.6';
        adviceTextElement.textContent = 'Loading advice...';
        adviceIdElement.textContent = '...';
        
        // Add timestamp to prevent caching issues
        const timestamp = new Date().getTime();
        const response = await fetch(`${API_URL}?timestamp=${timestamp}`, {
            cache: 'no-cache'
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Update DOM with new advice
        updateAdviceDisplay(data.slip);
        
    } catch (error) {
        console.error('Error fetching advice:', error);
        showError();
    } finally {
        // Re-enable button
        diceButton.disabled = false;
        diceButton.style.opacity = '1';
    }
}

function updateAdviceDisplay(slip) {
    adviceIdElement.textContent = slip.id;
    adviceTextElement.textContent = `"${slip.advice}"`;
}

function showError() {
    adviceIdElement.textContent = 'Error';
    adviceTextElement.textContent = 'Sorry, couldn\'t fetch advice. Please try again!';
}

diceButton.addEventListener('click', fetchAdvice);

diceButton.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        fetchAdvice();
    }
});

// Fetch initial advice when page loads
document.addEventListener('DOMContentLoaded', fetchAdvice);
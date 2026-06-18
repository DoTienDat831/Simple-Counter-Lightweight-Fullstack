const API_URL = 'http://localhost:3000';
let currentCount = 0;
const display = document.getElementById('countDisplay');

// UI Update function
function updateUI() {
    display.innerText = currentCount;
}

// Change number function (not saved into DB)
function changeCount(amount) {
    currentCount += amount;
    updateUI();
}

// Load function (GET request)
async function loadCount() {
    try {
        const response = await fetch(`${API_URL}/load`);
        const data = await response.json();
        currentCount = data.value;
        updateUI();
    } catch (error) {
        console.error("Error: ", error)
    }
}

// Save function
async function saveCount() {
    try {
        const response = await fetch(`${API_URL}/save`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ value: currentCount })
        });
        const data = await response.json();
        if (data.success) alert(data.message);
    } catch (error) {
        console.error("Saved error:", error);
    }
}

// Reset function
function resetCount() {
    currentCount = 0;
    updateUI(); 
    alert("Reset");
}

window.onload = loadCount;
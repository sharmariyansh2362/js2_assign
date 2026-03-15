const API_KEY = '3214061b985ad15ad2c5fbcfc5fb0af2';

const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherDisplay = document.getElementById('weatherDisplay');
const historyList = document.getElementById('historyList');
const visualConsole = document.getElementById('visualConsole');

function logToScreen(message) {
    const entry = document.createElement('div');
    entry.className = 'log-entry';
    entry.textContent = `> ${message}`;
    visualConsole.appendChild(entry);
    visualConsole.scrollTop = visualConsole.scrollHeight;
    console.log(message);
}

async function fetchWeather(city) {
    logToScreen("SYNC START: Fetching weather for " + city);
    weatherDisplay.innerHTML = "Loading...";

    try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
        logToScreen("ASYNC: Sending request to API...");
        
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error("City not found or API error");
        }

        const data = await response.json();
        logToScreen("ASYNC: Data received successfully");
        displayWeather(data);
        saveToHistory(city);

    } catch (error) {
        weatherDisplay.innerHTML = `<p style="color: #e94560;">${error.message}</p>`;
        logToScreen("ERROR: " + error.message);
    }

    logToScreen("SYNC END: Fetch function reached the end");
}

function displayWeather(data) {
    weatherDisplay.innerHTML = `
        <div class="weather-info">
            <h4>${data.name}, ${data.sys.country}</h4>
            <p><strong>Temp:</strong> ${data.main.temp}°C</p>
            <p><strong>Condition:</strong> ${data.weather[0].main}</p>
            <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
            <p><strong>Wind:</strong> ${data.wind.speed} m/s</p>
        </div>
    `;
}

function saveToHistory(city) {
    let history = JSON.parse(localStorage.getItem('weatherHistory')) || [];
    const cleanCity = city.trim();
    if (cleanCity && !history.includes(cleanCity)) {
        history.push(cleanCity);
        localStorage.setItem('weatherHistory', JSON.stringify(history));
        renderHistory();
    }
}

function renderHistory() {
    const history = JSON.parse(localStorage.getItem('weatherHistory')) || [];
    historyList.innerHTML = '';
    history.forEach(city => {
        const li = document.createElement('li');
        li.textContent = city;
        li.addEventListener('click', () => fetchWeather(city));
        historyList.appendChild(li);
    });
}

searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (!city) {
        alert("Please enter a city name");
        return;
    }

    logToScreen("--- New Search Initialized ---");
    
    Promise.resolve().then(() => {
        logToScreen("MICROTASK: .then() executed (Higher priority than Macrotasks)");
    });

    fetchWeather(city);

    setTimeout(() => {
        logToScreen("MACROTASK: setTimeout executed (Lower priority)");
    }, 0);
});

window.onload = () => {
    renderHistory();
    logToScreen("Application Ready.");
};

function clearConsole() {
    visualConsole.innerHTML = '';
    logToScreen("Console cleared.");
}
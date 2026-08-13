// Digital Clock Functionality
function updateClock() {
    const now = new Date();
    
    // Get time components
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    
    // Convert to 12-hour format
    hours = hours % 12;
    hours = hours ? hours : 12; // Handle midnight (0 becomes 12)
    
    // Format with leading zeros
    const formattedHours = hours.toString().padStart(2, '0');
    const formattedMinutes = minutes.toString().padStart(2, '0');
    const formattedSeconds = seconds.toString().padStart(2, '0');
    
    // Update DOM elements
    document.getElementById('hours').textContent = formattedHours;
    document.getElementById('minutes').textContent = formattedMinutes;
    document.getElementById('seconds').textContent = formattedSeconds;
    document.getElementById('ampm').textContent = ampm;
    
    // Get date components
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 
                    'July', 'August', 'September', 'October', 'November', 'December'];
    
    const dayName = days[now.getDay()];
    const monthName = months[now.getMonth()];
    const date = now.getDate();
    const year = now.getFullYear();
    
    // Update date and day
    document.getElementById('date').textContent = `${monthName} ${date}, ${year}`;
    document.getElementById('day').textContent = dayName;
}

// Stopwatch Functionality
let stopwatchInterval;
let stopwatchRunning = false;
let stopwatchTime = 0;
let lapTimes = [];
let lapCounter = 0;

function formatStopwatchTime(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const milliseconds = ms % 1000;
    
    return {
        hours: hours.toString().padStart(2, '0'),
        minutes: minutes.toString().padStart(2, '0'),
        seconds: seconds.toString().padStart(2, '0'),
        milliseconds: milliseconds.toString().padStart(3, '0'),
        formatted: `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(3, '0')}`
    };
}

function updateStopwatchDisplay() {
    const formatted = formatStopwatchTime(stopwatchTime);
    document.getElementById('sw-hours').textContent = formatted.hours;
    document.getElementById('sw-minutes').textContent = formatted.minutes;
    document.getElementById('sw-seconds').textContent = formatted.seconds;
    document.getElementById('sw-milliseconds').textContent = formatted.milliseconds;
}

function startStopwatch() {
    if (!stopwatchRunning) {
        stopwatchRunning = true;
        const startTime = Date.now() - stopwatchTime;
        
        stopwatchInterval = setInterval(() => {
            stopwatchTime = Date.now() - startTime;
            updateStopwatchDisplay();
        }, 10);
        
        document.getElementById('startBtn').textContent = 'Pause';
    } else {
        stopwatchRunning = false;
        clearInterval(stopwatchInterval);
        document.getElementById('startBtn').textContent = 'Start';
    }
}

function resetStopwatch() {
    stopwatchRunning = false;
    clearInterval(stopwatchInterval);
    stopwatchTime = 0;
    lapTimes = [];
    lapCounter = 0;
    updateStopwatchDisplay();
    document.getElementById('startBtn').textContent = 'Start';
    updateLapDisplay();
}

function recordLap() {
    if (stopwatchTime > 0) {
        lapCounter++;
        const currentLapTime = stopwatchTime;
        const previousLapTime = lapTimes.length > 0 ? lapTimes[lapTimes.length - 1].totalTime : 0;
        const lapDiff = currentLapTime - previousLapTime;
        
        lapTimes.push({
            lapNumber: lapCounter,
            totalTime: currentLapTime,
            lapDiff: lapDiff
        });
        
        updateLapDisplay();
    }
}

function updateLapDisplay() {
    const lapTimesContainer = document.getElementById('lapTimes');
    
    if (lapTimes.length === 0) {
        lapTimesContainer.innerHTML = '<p class="no-laps">No laps recorded yet</p>';
        return;
    }
    
    let lapHTML = '';
    lapTimes.forEach((lap, index) => {
        const formattedTime = formatStopwatchTime(lap.totalTime);
        const formattedDiff = formatStopwatchTime(lap.lapDiff);
        
        lapHTML += `
            <div class="lap-item">
                <span class="lap-number">Lap ${lap.lapNumber}</span>
                <span class="lap-time">${formattedTime.formatted}</span>
                <span class="lap-diff">+${formattedDiff.formatted}</span>
            </div>
        `;
    });
    
    lapTimesContainer.innerHTML = lapHTML;
}

// Event Listeners
document.getElementById('startBtn').addEventListener('click', startStopwatch);
document.getElementById('lapBtn').addEventListener('click', recordLap);
document.getElementById('resetBtn').addEventListener('click', resetStopwatch);

// Initialize clock
updateClock();
setInterval(updateClock, 1000);

// Initialize stopwatch display
updateStopwatchDisplay();

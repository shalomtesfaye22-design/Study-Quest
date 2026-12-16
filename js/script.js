
// PAGE NAVIGATION

function showPage(pageName) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageName).classList.add("active");

    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.remove("active");
    });

    document.querySelector(`[data-page="${pageName}"]`).classList.add("active");
}


// NAVIGATION BUTTONS

document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        showPage(this.dataset.page);

    });

});


// CURRENT DATE

const dateElement = document.getElementById("currentDate");

dateElement.textContent = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
});


// XP AND COMPLETED TASKS

let totalXP = 650;
let completedTasks = 12;

function updateProgress() {

    document.getElementById("xpCount").textContent = totalXP + " XP";

    document.getElementById("progressXP").textContent = totalXP + " XP";

    document.getElementById("completedCount").textContent = completedTasks;

    document.getElementById("progressTasks").textContent = completedTasks;

    let progress = totalXP % 1000;

    document.getElementById("levelProgress").style.width =
        (progress / 10) + "%";

}


// COMPLETE MISSION

function completeTask(button) {

    if (button.textContent === "Complete") {

        let mission = button.parentElement;

        let xpText = mission.querySelector("small").textContent;

        let xp = parseInt(xpText.match(/\d+/)[0]);

        totalXP += xp;

        completedTasks++;

        button.textContent = "Completed ✓";

        button.style.background = "#E0F7EB";

        button.style.color = "#299E62";

        button.disabled = true;

        mission.style.opacity = "0.7";

        updateProgress();

        alert("Mission completed! You earned " + xp + " XP!");

    }

}


// ADD NEW MISSION

function addTask() {

    let taskName = prompt("Enter your new mission:");

    if (taskName && taskName.trim() !== "") {

        let taskList = document.getElementById("taskList");

        let newTask = document.createElement("div");

        newTask.className = "mission-item";

        newTask.innerHTML = `
            <div>
                <strong></strong>
                <p>New personal mission</p>
                <small>⭐ 50 XP</small>
            </div>
            <button onclick="completeTask(this)">Complete</button>
        `;

        newTask.querySelector("strong").textContent = taskName;

        taskList.appendChild(newTask);

    }

}


// STUDY TIMER

let selectedMinutes = 25;

let timeLeft = selectedMinutes * 60;

let timerInterval = null;


// DISPLAY TIMER

function updateTimerDisplay() {

    let minutes = Math.floor(timeLeft / 60);

    let seconds = timeLeft % 60;

    document.getElementById("timer").textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

}


// SET CUSTOM TIMER

function setTimer() {

    let input = document.getElementById("studyMinutes");

    let minutes = Number(input.value);

    if (!Number.isInteger(minutes) || minutes < 1 || minutes > 180) {

        alert("Please choose a time between 1 and 180 minutes.");

        return;

    }

    // Stop any running timer

    clearInterval(timerInterval);

    timerInterval = null;

    // Save selected duration

    selectedMinutes = minutes;

    timeLeft = selectedMinutes * 60;

    updateTimerDisplay();

    document.getElementById("startBtn").textContent = "Start";

    alert("Your timer is set to " + selectedMinutes + " minutes!");

}


// START TIMER

function startTimer() {

    if (timerInterval !== null) return;

    if (timeLeft <= 0) {

        resetTimer();

    }

    document.getElementById("startBtn").textContent = "Running...";

    timerInterval = setInterval(function() {

        if (timeLeft > 0) {

            timeLeft--;

            updateTimerDisplay();

        } else {

            pauseTimer();

            document.getElementById("startBtn").textContent = "Start";

            alert("Congratulations! You completed your study session!");

        }

    }, 1000);

}


// PAUSE TIMER

function pauseTimer() {

    clearInterval(timerInterval);

    timerInterval = null;

    document.getElementById("startBtn").textContent = "Resume";

}


// RESET TIMER

function resetTimer() {

    clearInterval(timerInterval);

    timerInterval = null;

    timeLeft = selectedMinutes * 60;

    updateTimerDisplay();

    document.getElementById("startBtn").textContent = "Start";

}


// SETTINGS

function saveSettings() {

    let name = document.getElementById("userName").value;

    let goal = Number(document.getElementById("studyGoal").value);

    if (name.trim() === "" || goal < 1 || goal > 24 || !Number.isInteger(goal)) {

        alert("Please enter a valid name and study goal.");

        return;

    }

    document.querySelector(".profile strong").textContent = name;

    alert("Your settings have been saved!");

}


// INITIALIZE WEBSITE

updateTimerDisplay();

updateProgress();

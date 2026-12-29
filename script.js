// ===================================
// LIFESYNC APPLICATION
// ===================================


// DATA STORAGE

let data = JSON.parse(localStorage.getItem("lifesyncData")) || {

    jobs: [],
    tasks: [],
    trips: [],
    skills: [],
    cricket: [],
    notes: []

};


function saveData() {

    localStorage.setItem(
        "lifesyncData",
        JSON.stringify(data)
    );

    renderAll();

}


// NAVIGATION

function showPage(pageId) {

    document.querySelectorAll(".page").forEach(page => {

        page.classList.remove("active");

    });

    document.querySelectorAll(".nav-btn").forEach(button => {

        button.classList.remove("active");

    });

    document.getElementById(pageId).classList.add("active");

    const activeButton = document.querySelector(
        `[data-page="${pageId}"]`
    );

    if (activeButton) {

        activeButton.classList.add("active");

    }

    document.getElementById("pageTitle").textContent =
        activeButton ? activeButton.textContent.trim() : "Dashboard";

}


document.querySelectorAll(".nav-btn").forEach(button => {

    button.addEventListener("click", () => {

        showPage(button.dataset.page);

    });

});


// DATE

function updateDate() {

    const today = new Date();

    document.getElementById("currentDate").textContent =
        today.toLocaleDateString("en-IN", {

            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"

        });

}

updateDate();


// HELPER FUNCTIONS

function getValue(id) {

    return document.getElementById(id).value.trim();

}


function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, char => ({

        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"

    })[char]);

}


function removeItem(type, id) {

    data[type] = data[type].filter(item => item.id !== id);

    saveData();

}


function createId() {

    return Date.now().toString() +
        Math.random().toString(36).slice(2);

}


function formatDate(date) {

    if (!date) return "Not scheduled";

    const [year, month, day] = date.split("-");

    return `${day}/${month}/${year}`;

}


// JOB APPLICATIONS

document.getElementById("jobForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const job = {

        id: createId(),

        company: getValue("company"),

        role: getValue("role"),

        date: getValue("jobDate"),

        status: getValue("jobStatus"),

        interview: getValue("interviewDate"),

        notes: getValue("jobNotes")

    };

    data.jobs.push(job);

    this.reset();

    saveData();

});


function renderJobs() {

    const list = document.getElementById("jobList");

    list.innerHTML = "";

    data.jobs.forEach(job => {

        list.innerHTML += `

        <tr>

            <td>${escapeHTML(job.company)}</td>

            <td>${escapeHTML(job.role)}</td>

            <td>${formatDate(job.date)}</td>

            <td>
                <span class="status">
                    ${escapeHTML(job.status)}
                </span>
            </td>

            <td>${formatDate(job.interview)}</td>

            <td>
                <button class="delete-btn"
                onclick="removeItem('jobs','${job.id}')">
                    Delete
                </button>
            </td>

        </tr>

        `;

    });

}


// REMINDERS

document.getElementById("taskForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const task = {

        id: createId(),

        name: getValue("taskName"),

        date: getValue("taskDate"),

        time: getValue("taskTime"),

        category: getValue("taskCategory"),

        completed: false

    };

    data.tasks.push(task);

    this.reset();

    saveData();

});


function toggleTask(id) {

    const task = data.tasks.find(item => item.id === id);

    if (task) {

        task.completed = !task.completed;

    }

    saveData();

}


function renderTasks() {

    const list = document.getElementById("taskList");

    list.innerHTML = "";

    data.tasks.forEach(task => {

        list.innerHTML += `

        <div class="task-item ${task.completed ? "done" : ""}">

            <div>

                <div class="task-title">
                    ${escapeHTML(task.name)}
                </div>

                <small>
                    ${formatDate(task.date)}
                    ${escapeHTML(task.time || "")}
                    | ${escapeHTML(task.category)}
                </small>

            </div>

            <div class="task-actions">

                <input type="checkbox"
                ${task.completed ? "checked" : ""}
                onchange="toggleTask('${task.id}')"
                aria-label="Mark ${escapeHTML(task.name)} as completed">

                <button class="delete-btn"
                onclick="removeItem('tasks','${task.id}')">
                    Delete
                </button>

            </div>

        </div>

        `;

    });

}


// TRAVEL PLANNER

document.getElementById("travelForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const start = getValue("travelStart");

    const end = getValue("travelEnd");

    if (end < start) {

        alert("Return date cannot be before travel date.");

        return;

    }

    const trip = {

        id: createId(),

        destination: getValue("destination"),

        start: start,

        end: end,

        budget: Number(getValue("travelBudget")) || 0,

        travellers: Number(getValue("travellers")) || 1

    };

    data.trips.push(trip);

    this.reset();

    saveData();

});


function renderTrips() {

    const list = document.getElementById("travelList");

    list.innerHTML = "";

    data.trips.forEach(trip => {

        list.innerHTML += `

        <div class="item-card">

            <h4>✈ ${escapeHTML(trip.destination)}</h4>

            <p>Start: ${formatDate(trip.start)}</p>

            <p>Return: ${formatDate(trip.end)}</p>

            <p>Budget: ₹${trip.budget.toLocaleString("en-IN")}</p>

            <p>Travellers: ${trip.travellers}</p>

            <button class="delete-btn"
            onclick="removeItem('trips','${trip.id}')">
                Delete
            </button>

        </div>

        `;

    });

}


// SKILLS TRACKER

document.getElementById("skillForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const progress = Number(getValue("skillProgress"));

    if (!Number.isInteger(progress) || progress < 0 || progress > 100) {

        alert("Enter a whole number between 0 and 100.");

        return;

    }

    const skill = {

        id: createId(),

        name: getValue("skillName"),

        progress: progress,

        goal: getValue("skillGoal")

    };

    data.skills.push(skill);

    this.reset();

    saveData();

});


function renderSkills() {

    const list = document.getElementById("skillList");

    list.innerHTML = "";

    data.skills.forEach(skill => {

        list.innerHTML += `

        <div class="skill-item">

            <div class="skill-info">

                <strong>${escapeHTML(skill.name)}</strong>

                <span>${skill.progress}%</span>

            </div>

            <div class="skill-bar">

                <div class="skill-fill"
                style="width:${skill.progress}%">
                </div>

            </div>

            <p class="muted">${escapeHTML(skill.goal || "No learning goal added")}</p>

            <button class="delete-btn"
            onclick="removeItem('skills','${skill.id}')">
                Delete
            </button>

        </div>

        `;

    });

}


// CRICKET MANAGER

document.getElementById("cricketForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const match = {

        id: createId(),

        name: getValue("matchName"),

        date: getValue("matchDate"),

        location: getValue("matchLocation"),

        type: getValue("matchType")

    };

    data.cricket.push(match);

    this.reset();

    saveData();

});


function renderCricket() {

    const list = document.getElementById("cricketList");

    list.innerHTML = "";

    data.cricket.forEach(match => {

        list.innerHTML += `

        <div class="item-card">

            <h4>🏏 ${escapeHTML(match.name)}</h4>

            <p>Date: ${formatDate(match.date)}</p>

            <p>Location: ${escapeHTML(match.location || "Not specified")}</p>

            <p>Type: ${escapeHTML(match.type)}</p>

            <button class="delete-btn"
            onclick="removeItem('cricket','${match.id}')">
                Delete
            </button>

        </div>

        `;

    });

}


// PERSONAL NOTES

document.getElementById("noteForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const note = {

        id: createId(),

        title: getValue("noteTitle"),

        content: getValue("noteContent"),

        date: new Date().toLocaleDateString("en-IN")

    };

    data.notes.push(note);

    this.reset();

    saveData();

});


function renderNotes() {

    const list = document.getElementById("noteList");

    list.innerHTML = "";

    data.notes.forEach(note => {

        list.innerHTML += `

        <div class="item-card">

            <h4>${escapeHTML(note.title)}</h4>

            <p>${escapeHTML(note.content)}</p>

            <small>${escapeHTML(note.date)}</small>

            <br><br>

            <button class="delete-btn"
            onclick="removeItem('notes','${note.id}')">
                Delete
            </button>

        </div>

        `;

    });

}


// DASHBOARD STATISTICS

function renderDashboard() {

    document.getElementById("jobCount").textContent =
        data.jobs.length;

    document.getElementById("taskCount").textContent =
        data.tasks.filter(task => !task.completed).length;

    document.getElementById("skillCount").textContent =
        data.skills.length;

    document.getElementById("tripCount").textContent =
        data.trips.filter(trip => trip.end >= todayString()).length;

    const completed = data.tasks.filter(task => task.completed).length;

    const total = data.tasks.length;

    const progress = total === 0 ? 0 :
        Math.round((completed / total) * 100);

    document.getElementById("focusBar").style.width =
        progress + "%";

    document.getElementById("focusText").textContent =
        `${progress}% tasks completed (${completed}/${total})`;

    renderUpcoming();

}


function todayString() {

    const now = new Date();

    const year = now.getFullYear();

    const month = String(now.getMonth() + 1).padStart(2, "0");

    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;

}


// UPCOMING ACTIVITIES

function renderUpcoming() {

    const list = document.getElementById("upcomingActivities");

    list.innerHTML = "";

    const activities = [];

    data.tasks.forEach(task => {

        if (!task.completed && task.date >= todayString()) {

            activities.push({

                title: task.name,

                date: task.date,

                category: task.category

            });

        }

    });


    data.jobs.forEach(job => {

        if (
            job.interview &&
            job.interview >= todayString() &&
            job.status === "Interview Scheduled"
        ) {

            activities.push({

                title: job.company + " - Interview",

                date: job.interview,

                category: "Interview"

            });

        }

    });


    data.trips.forEach(trip => {

        if (trip.start >= todayString()) {

            activities.push({

                title: "Trip to " + trip.destination,

                date: trip.start,

                category: "Travel"

            });

        }

    });


    data.cricket.forEach(match => {

        if (match.date >= todayString()) {

            activities.push({

                title: match.name,

                date: match.date,

                category: "Cricket"

            });

        }

    });


    activities.sort((a, b) => a.date.localeCompare(b.date));

    activities.slice(0, 8).forEach(activity => {

        list.innerHTML += `

        <div class="task-item">

            <div>

                <div class="task-title">
                    ${escapeHTML(activity.title)}
                </div>

                <small>
                    ${formatDate(activity.date)}
                    | ${escapeHTML(activity.category)}
                </small>

            </div>

        </div>

        `;

    });


    if (activities.length === 0) {

        list.innerHTML = '<p class="empty">No upcoming activities.</p>';

    }

}


// RENDER EVERYTHING

function renderAll() {

    renderJobs();

    renderTasks();

    renderTrips();

    renderSkills();

    renderCricket();

    renderNotes();

    renderDashboard();

}


// INITIALIZE

renderAll();

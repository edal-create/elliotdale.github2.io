// Global Variables
let schedule = [
    { id: 1, name: "Intro to CS", day: "Monday", time: "9:00 AM", room: "Room 220" },
    { id: 2, name: "Forest & Human Experience", day: "Monday", time: "12:00 PM", room: "Room 106" }
];
let nextId = 3;
let selectedDay = "Monday";
const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const timeOrder = ["8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM",
                   "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM"];


const dayHeading = document.getElementById('day-heading');
const classList = document.getElementById('class-list');
const nameInput = document.getElementById('class-name');
const daySelect = document.getElementById('class-day');
const timeSelect = document.getElementById('class-time');
const roomInput = document.getElementById('class-room');
const message = document.getElementById('message');


function getClassesForDay(day) {
    const result = [];

    for (let i = 0; i < schedule.length; i++) {
        if (schedule[i].day === day) {
            result.push(schedule[i]);
        }
    }

    result.sort(function(a, b) {
        return timeOrder.indexOf(a.time) - timeOrder.indexOf(b.time);
    });

    return result;
}

function isTimeTaken(day, time) {
    for (let i = 0; i < schedule.length; i++) {
        if (schedule[i].day === day && schedule[i].time === time) {
            return true;
        }
    }
    return false;
}

function displayClasses() {
    const classes = getClassesForDay(selectedDay);

    dayHeading.textContent = selectedDay;
    classList.innerHTML = "";

    if (classes.length === 0) {
        classList.innerHTML = '<div class="no-classes">(no classes)</div>';
        return;
    }

    for (let i = 0; i < classes.length; i++) {
        const item = document.createElement('div');
        item.className = "class-item";
        item.innerHTML =
            '<span class="class-time">' + classes[i].time + '</span>' +
            '<span class="class-name">' + classes[i].name + '</span>' +
            '<span class="class-room">' + classes[i].room + '</span>' +
            '<button class="btn-remove" onclick="removeClass(' + classes[i].id + ')">Remove</button>';
        classList.appendChild(item);
    }

    const end = document.createElement('div');
    end.className = "no-classes";
    end.textContent = "(no more classes)";
    classList.appendChild(end);
}

function showDay(day) {
    selectedDay = day;

    for (let i = 0; i < days.length; i++) {
        const tab = document.getElementById('tab-' + days[i]);
        if (days[i] === day) {
            tab.className = "tab active";
        } else {
            tab.className = "tab";
        }
    }

    displayClasses();
}

function showMessage(text, type) {
    message.textContent = text;
    message.className = type;
}

function addClass() {
    const name = nameInput.value.trim();
    const day = daySelect.value;
    const time = timeSelect.value;
    const room = roomInput.value.trim();

    if (name === "") {
        showMessage("Please enter a class name.", "error");
    } else if (room === "") {
        showMessage("Please enter a room.", "error");
    } else if (isTimeTaken(day, time)) {
        showMessage(day + " at " + time + " already has a class.", "error");
    } else {
        schedule.push({ id: nextId, name: name, day: day, time: time, room: room });
        nextId++;

        nameInput.value = "";
        roomInput.value = "";
        showMessage("Added " + name + " on " + day + " at " + time + ".", "success");
        showDay(day);
    }
}

function removeClass(id) {
    for (let i = 0; i < schedule.length; i++) {
        if (schedule[i].id === id) {
            schedule.splice(i, 1);
            break;
        }
    }
    displayClasses();
}

showDay("Monday");

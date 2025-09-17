// Load tasks from localStorage or empty array
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Save tasks to localStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Display tasks in current page
function displayTasks() {
    let list = document.getElementById('taskList');
    if (!list) return;
    list.innerHTML = '';
    for (let i = 0; i < tasks.length; i++) {
        let li = document.createElement('li');
        li.textContent = (i+1) + ". " + tasks[i].text + (tasks[i].done ? " (Done)" : "");
        list.appendChild(li);
    }
}

// Add task from add.html page
function addTaskPage() {
    let input = document.getElementById('taskInput');
    let msg = document.getElementById('message');
    let text = input.value.trim();
    if (text === "") {
        msg.textContent = "Please enter task";
        return;
    }
    tasks.push({text: text, done: false});
    saveTasks();
    msg.textContent = "Task added!";
    input.value = "";
    displayTasks();
}

// Mark done from done.html
function markDonePage() {
    let num = parseInt(document.getElementById('taskNumber').value);
    let msg = document.getElementById('message');
    if (isNaN(num) || num < 1 || num > tasks.length) {
        msg.textContent = "Invalid number";
        return;
    }
    if (tasks[num-1].done) {
        msg.textContent = "Task already done";
        return;
    }
    tasks[num-1].done = true;
    saveTasks();
    msg.textContent = "Task marked done";
    displayTasks();
}

// Delete task from delete.html
function deleteTaskPage() {
    let num = parseInt(document.getElementById('taskNumber').value);
    let msg = document.getElementById('message');
    if (isNaN(num) || num < 1 || num > tasks.length) {
        msg.textContent = "Invalid number";
        return;
    }
    tasks.splice(num-1, 1);
    saveTasks();
    msg.textContent = "Task deleted";
    displayTasks();
}

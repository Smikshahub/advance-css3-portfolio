// =============================
// DOM Elements
// =============================

const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const priority = document.getElementById("priority");
const addTaskBtn = document.getElementById("addTask");

const taskList = document.getElementById("taskList");

const searchInput = document.getElementById("searchInput");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const remainingTasks = document.getElementById("remainingTasks");

const emptyState = document.getElementById("emptyState");

const clearCompletedBtn = document.getElementById("clearCompleted");

const filterButtons = document.querySelectorAll(".filter");

// =============================
// App State
// =============================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

// =============================
// Save Tasks
// =============================

function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}

// =============================
// Update Dashboard
// =============================

function updateDashboard() {

    totalTasks.textContent = tasks.length;

    const completed = tasks.filter(task => task.completed).length;

    completedTasks.textContent = completed;

    remainingTasks.textContent = tasks.length - completed;

}

// =============================
// Empty State
// =============================

function updateEmptyState() {

    if (tasks.length === 0) {

        emptyState.style.display = "block";

    } else {

        emptyState.style.display = "none";

    }

}

// =============================
// Create HTML
// =============================

function createTaskElement(task) {

    return `

<li class="task ${task.completed ? "completed" : ""}" data-id="${task.id}">

<div class="task-left">

<input
type="checkbox"
class="complete-checkbox"
${task.completed ? "checked" : ""}>

<div class="task-info">

<h3>${task.text}</h3>

<p>Due : ${task.date || "No Date"}</p>

<div class="badges">

<span class="badge ${task.priority.toLowerCase()}">

${task.priority}

</span>

</div>

</div>

</div>

<div class="actions">

<button class="edit-btn">

<i class="fa-solid fa-pen"></i>

</button>

<button class="delete-btn">

<i class="fa-solid fa-trash"></i>

</button>

</div>

</li>

`;

}

// =============================
// Render Tasks
// =============================

function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = [...tasks];

    // Filter

    if (currentFilter === "active") {

        filteredTasks = filteredTasks.filter(task => !task.completed);

    }

    if (currentFilter === "completed") {

        filteredTasks = filteredTasks.filter(task => task.completed);

    }

    // Search

    const keyword = searchInput.value.toLowerCase();

    filteredTasks = filteredTasks.filter(task =>

        task.text.toLowerCase().includes(keyword)

    );

    filteredTasks.forEach(task => {

        taskList.innerHTML += createTaskElement(task);

    });

    updateDashboard();

    updateEmptyState();

    saveTasks();

}

// =============================
// Add Task
// =============================

function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {

        alert("Please enter a task.");

        return;

    }

    const task = {

        id: Date.now(),

        text: text,

        date: taskDate.value,

        priority: priority.value,

        completed: false

    };

    tasks.unshift(task);

    taskInput.value = "";

    taskDate.value = "";

    priority.value = "Low";

    renderTasks();

}

// =============================
// Event Delegation
// =============================

taskList.addEventListener("click", function (e) {

    const taskItem = e.target.closest(".task");

    if (!taskItem) return;

    const id = Number(taskItem.dataset.id);

    const task = tasks.find(t => t.id === id);

    // Delete Task
    if (e.target.closest(".delete-btn")) {

        if (confirm("Delete this task?")) {

            tasks = tasks.filter(t => t.id !== id);

            renderTasks();

        }

    }

    // Edit Task
    if (e.target.closest(".edit-btn")) {

        const newText = prompt("Edit your task", task.text);

        if (newText !== null && newText.trim() !== "") {

            task.text = newText.trim();

            renderTasks();

        }

    }

});

// =============================
// Complete Task
// =============================

taskList.addEventListener("change", function (e) {

    if (!e.target.classList.contains("complete-checkbox")) return;

    const taskItem = e.target.closest(".task");

    const id = Number(taskItem.dataset.id);

    const task = tasks.find(t => t.id === id);

    task.completed = e.target.checked;

    renderTasks();

});

// =============================
// Filter Buttons
// =============================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        renderTasks();

    });

});

// =============================
// Search
// =============================

searchInput.addEventListener("input", renderTasks);

// =============================
// Clear Completed
// =============================

clearCompletedBtn.addEventListener("click", () => {

    if (!confirm("Remove all completed tasks?")) return;

    tasks = tasks.filter(task => !task.completed);

    renderTasks();

});

// =============================
// Add Button
// =============================

addTaskBtn.addEventListener("click", addTask);

// =============================
// Enter Key Support
// =============================

taskInput.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        addTask();

    }

});

// =============================
// Initial Load
// =============================

renderTasks();
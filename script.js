let tasks = [
    { id: 1, text: "Learn JavaScript", completed: false },
    { id: 2, text: "Build Project", completed: true }
];

const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");

function renderTasks(filter = "all") {
    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {
        if (filter === "completed") return task.completed;
        if (filter === "pending") return !task.completed;
        return true;
    });

    filteredTasks.forEach(task => {
        let li = document.createElement("li");
        li.className = task.completed ? "completed" : "";
        li.innerHTML = `
            <span>${task.text}</span>
            <div class="task-buttons">
                <button data-action="toggle" data-id="${task.id}">✔</button>
                <button data-action="edit" data-id="${task.id}">Edit</button>
                <button data-action="delete" data-id="${task.id}">X</button>
            </div>
        `;
        taskList.appendChild(li);
    });
}

addBtn.addEventListener("click", () => {
    let text = taskInput.value.trim();
    if (!text) return;

    tasks.push({
        id: Date.now(),
        text: text,
        completed: false
    });

    taskInput.value = "";
    renderTasks();
});

taskList.addEventListener("click", (e) => {
    let action = e.target.dataset.action;
    let id = Number(e.target.dataset.id);

    if (!action) return;

    if (action === "delete") {
        tasks = tasks.filter(task => task.id !== id);
    }

    if (action === "toggle") {
        tasks = tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        );
    }

    if (action === "edit") {
        let newText = prompt("Edit task:");
        if (newText) {
            tasks = tasks.map(task =>
                task.id === id ? { ...task, text: newText } : task
            );
        }
    }

    renderTasks();
});

document.querySelectorAll(".filter-section button").forEach(btn => {
    btn.addEventListener("click", () => {
        renderTasks(btn.dataset.filter);
    });
});

renderTasks();
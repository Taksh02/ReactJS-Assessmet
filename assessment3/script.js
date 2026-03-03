// Select HTML elements
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const errorMessage = document.getElementById("error-message");

// Load saved data from localStorage
let todos = JSON.parse(localStorage.getItem("todos")) || [];

// Function to display todos
function renderTodos() {
    todoList.innerHTML = "";

    todos.forEach((todo, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <input type="checkbox" ${todo.completed ? "checked" : ""} data-index="${index}">
            <span class="${todo.completed ? "completed" : ""}">
                ${todo.text}
            </span>
            <button data-action="edit" data-index="${index}">Edit</button>
            <button data-action="delete" data-index="${index}">Delete</button>
        `;

        todoList.appendChild(li);
    });

    localStorage.setItem("todos", JSON.stringify(todos));
}

// Add new task
form.addEventListener("submit", function(e) {
    e.preventDefault();

    const taskText = input.value.trim();

    if (taskText === "") {
        errorMessage.textContent = "Task cannot be empty!";
        return;
    }

    errorMessage.textContent = "";

    todos.push({
        text: taskText,
        completed: false
    });

    input.value = "";
    renderTodos();
});

// Handle Edit & Delete (Event Delegation)
todoList.addEventListener("click", function(e) {

    const index = e.target.dataset.index;

    if (e.target.dataset.action === "delete") {
        todos.splice(index, 1);
        renderTodos();
    }

    if (e.target.dataset.action === "edit") {
        const newText = prompt("Edit task:", todos[index].text);

        if (newText !== null && newText.trim() !== "") {
            todos[index].text = newText.trim();
            renderTodos();
        }
    }
});

// Handle checkbox change
todoList.addEventListener("change", function(e) {

    if (e.target.type === "checkbox") {
        const index = e.target.dataset.index;
        todos[index].completed = e.target.checked;
        renderTodos();
    }
});

// Load tasks on page load
renderTodos();
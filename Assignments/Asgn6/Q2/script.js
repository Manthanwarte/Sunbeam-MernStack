
let total = 0;
let completed = 0;

// Add Task Function
function addTask() {

    let input = document.getElementById("taskInput");

    let task = input.value.trim();

    // Prevent empty task
    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    // Create new list item
    let li = document.createElement("li");

    // Create left section
    let left = document.createElement("div");
    left.className = "task-left";

    // Create checkbox
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Create task text
    let span = document.createElement("span");
    span.innerText = task;

    // Checkbox functionality
    checkbox.onchange = function() {

        if (checkbox.checked) {
            span.classList.add("completed");
            completed++;
        }
        else {
            span.classList.remove("completed");
            completed--;
        }

        updateCount();
    };

    // Delete button
    let deleteBtn = document.createElement("button");

    deleteBtn.innerText = "Delete";
    deleteBtn.className = "delete-btn";

    deleteBtn.onclick = function() {

        if (checkbox.checked) {
            completed--;
        }

        li.remove();
        total--;

        updateCount();
    };

    // Add elements
    left.appendChild(checkbox);
    left.appendChild(span);

    li.appendChild(left);
    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);

    total++;

    input.value = "";

    updateCount();
}

// Update task count
function updateCount() {

    document.getElementById("totalTasks").innerText = total;

    document.getElementById("completedTasks").innerText = completed;

}
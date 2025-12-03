document.addEventListener("DOMContentLoaded", () => {

    // Select DOM elements
    const addButton = document.getElementById("add-task-btn");
    const taskInput = document.getElementById("task-input");
    const taskList = document.getElementById("task-list");

    // Function to add a task
    function addTask() {
        try {
            let taskText = taskInput.value.trim();

            if (taskText === "") {
                alert("Please enter a task.");
                return;
            }

            // Create list item
            const li = document.createElement("li");
            li.textContent = taskText;

            // Create remove button
            const removeButton = document.createElement("button");
            removeButton.textContent = "Remove";
            removeButton.className = "remove-button";

            // Remove functionality
            removeButton.onclick = () => {
                taskList.removeChild(li);
            };

            // Append button to li, and li to list
            li.appendChild(removeButton);
            taskList.appendChild(li);

            // Clear input
            taskInput.value = "";

        } catch (error) {
            console.error("Error adding task:", error);
        }
    }

    // Event listener for button click
    addButton.addEventListener("click", addTask);

    // Event listener for Enter key
    taskInput.addEventListener("keypress", (event) => {
        if (event.key === "Enter") {
            addTask();
        }
    });

});





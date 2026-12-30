// getElementById and querySelector: select elements
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.querySelector(".todo-list");

// addEventListener: button click
addButton.addEventListener("click", function () {
    if (taskInput.value === "") {
        return;
    }

    // createElement: new list item
    const item = document.createElement("li");
    const text = document.createElement("span");
    const doneButton = document.createElement("button");
    const deleteButton = document.createElement("button");

    // textContent: set the text
    text.textContent = taskInput.value;
    doneButton.textContent = "Done";
    deleteButton.textContent = "Delete";

    // style: appearance when marked done
    doneButton.addEventListener("click", function () {
        text.style.textDecoration = "line-through";
    });

    // remove(): delete the task
    deleteButton.addEventListener("click", function () {
        item.remove();
    });

    // appendChild: add to the list
    item.appendChild(text);
    item.appendChild(doneButton);
    item.appendChild(deleteButton);
    taskList.appendChild(item);

    taskInput.value = "";
});

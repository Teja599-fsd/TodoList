let unorderedList = document.getElementById("unorderedList");

function addButton() {
    let userInput = document.getElementById("userInput");

    if (userInput.value.trim() === "") {return};

    let uniqueId = Date.now();

    createTodoItem(userInput.value, uniqueId);

    userInput.value = "";
}

function createTodoItem(text, id) {

    let listElement = document.createElement("li");
    listElement.classList.add("task-item");
    unorderedList.appendChild(listElement);

    let checkboxElement = document.createElement("input");
    checkboxElement.id = "checkbox" + id;
    checkboxElement.type = "checkbox";
    checkboxElement.classList.add("task-checkbox");
    listElement.appendChild(checkboxElement);

    let taskBox = document.createElement("div");
    taskBox.classList.add("task-box");
    listElement.appendChild(taskBox);

    let textElement = document.createElement("label");
    textElement.htmlFor = checkboxElement.id;
    textElement.textContent = text;
    textElement.style.cursor = "pointer";
    textElement.classList.add("task-text");
    taskBox.appendChild(textElement);

    checkboxElement.onclick = function () {
        if(checkboxElement.checked === true){
            textElement.style.textDecoration = "line-through";
        }else{
            textElement.style.textDecoration = "none";
        }
    };

    let deleteIcon = document.createElement("i");
    deleteIcon.classList.add("bi", "bi-trash", "delete-icon");
    taskBox.appendChild(deleteIcon);

    deleteIcon.onclick = function () {
        unorderedList.removeChild(listElement);
    };
}

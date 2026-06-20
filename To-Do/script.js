const inputEle = document.getElementById("input-ele")
const taskList = document.getElementById("list")
const remBtn = document.getElementById("rem-btn")
let taskArr = JSON.parse(localStorage.getItem("tasks")) || [];



function render() {
    taskList.innerHTML = "";

    for (let i = 0; i < taskArr.length; i++) {

        let task = taskArr[i];

        taskList.innerHTML += `
            <li>
                <span class="task-text" style="${task.completed ? 'text-decoration: line-through;' : ''}">
                    ${task.text}
                </span>

                <div>
                    <button class="complete-btn" onclick="toggleTask(${task.id})">
                        ${task.completed ? "Undo" : "Complete"}
                    </button>

                    <button class="remove-btn" onclick="removeTask(${task.id})">
                        Remove
                    </button>
                </div>
            </li>
        `;
    }
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(taskArr));
}


function addTask(){
    if (inputEle.value.trim() === "") return;

    let task = {
        id: Date.now(),
        text: inputEle.value,
        completed: false
    };

    taskArr.push(task);

    inputEle.value = "";
    saveTasks()
    render();
}

function removeTask(id) {
    taskArr = taskArr.filter(task => task.id !== id);
    saveTasks()
    render();
}

function toggleTask(id) {
    for (let i = 0; i < taskArr.length; i++) {
        if (taskArr[i].id === id) {
            taskArr[i].completed = !taskArr[i].completed;
        }
    }
    saveTasks()
    render();
}

render();
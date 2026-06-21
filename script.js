let input = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");

let allBtn = document.getElementById("allBtn");
let activeBtn = document.getElementById("activeBtn");
let completedBtn = document.getElementById("completedBtn");

loadTasks();

addBtn.addEventListener("click", function () {

    if (input.value === "") {
        return;
    }

    createTask(input.value);

    saveTasks();

    input.value = "";
});


function createTask(taskText) {

    let li = document.createElement("li");

    li.innerHTML = `
    <span>${taskText}</span>
    <button class="complete">✔</button>
    <button class="edit">✏</button>
    <button class="delete">❌</button>
    `;

    taskList.appendChild(li);
}



taskList.addEventListener("click", function (event) {

    let li = event.target.parentElement;

    if (event.target.classList.contains("delete")) {

        li.remove();
        saveTasks();
    }

    if (event.target.classList.contains("complete")) {

        li.classList.toggle("completed");
        saveTasks();
    }

    if (event.target.classList.contains("edit")) {

        let newTask = prompt(
            "Edit task",
            li.querySelector("span").textContent
        );

        if (newTask) {

            li.querySelector("span").textContent = newTask;
            saveTasks();
        }
    }

});



function saveTasks() {

    let tasks = [];

    document.querySelectorAll("#taskList li").forEach(function (li) {

        tasks.push({

            text: li.querySelector("span").textContent,

            completed: li.classList.contains("completed")

        });

    });

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}



function loadTasks() {

    let tasks =
        JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(function (task) {

        let li = document.createElement("li");

        li.innerHTML = `
        <span>${task.text}</span>
        <button class="complete">✔</button>
        <button class="edit">✏</button>
        <button class="delete">❌</button>
        `;

        if (task.completed) {
            li.classList.add("completed");
        }

        taskList.appendChild(li);

    });

}



allBtn.addEventListener("click", function () {

    document.querySelectorAll("#taskList li").forEach(function (li) {

        li.style.display = "block";

    });

});



activeBtn.addEventListener("click", function () {

    document.querySelectorAll("#taskList li").forEach(function (li) {

        if (li.classList.contains("completed")) {

            li.style.display = "none";

        } else {

            li.style.display = "block";

        }

    });

});



completedBtn.addEventListener("click", function () {

    document.querySelectorAll("#taskList li").forEach(function (li) {

        if (li.classList.contains("completed")) {

            li.style.display = "block";

        } else {

            li.style.display = "none";

        }

    });

});
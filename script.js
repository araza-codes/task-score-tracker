const taskInput = document.getElementById("task-name");
const taskPoints = document.getElementById("task-points");
const status = document.getElementById("status");
const taskList = document.getElementById("task-list");
const form = document.getElementById("task-form");


let tasks = [];

function createIdGenerator() {

    let count = 0;

    return function () {

        count++;

        return count;

    };

}

const generateId = createIdGenerator();

function renderTask() {

    taskList.innerHTML = tasks
        .map(task => {

            return `

        <li>

            <span>
                ${task.name} - ${task.score}
            </span>

            <button
                    class = "delete-btn" 
                    data-id ="${task.id}"
                >

                delete

            </button>

        </li>`;

        })

        .join("")

}

document.getElementById("task-form").addEventListener("submit", (e) => {

    e.preventDefault();

    let taskName = taskInput.value.trim();
    let taskScore = taskPoints.value;

    // console.log("taskName...", typeof(taskName));
    // console.log("taskScore....", typeof(taskScore));

    let score = Number(taskScore);

    // console.log("score is Number...",typeof(score))

    if (taskName === "" || taskScore === "") {

        status.innerText = "Enter Task Name and Points:"

        return;

    }

    if (score <= 0 || score > 100) {

        status.innerText = "Plese Enter points value between 1 and 100";

        return;

    }

    const task = {

        id: generateId(),
        name: taskName,
        score: score,

    }


    tasks.push(task);
    renderTask();
    form.reset();


    status.innerText = "Processing task...";


    setTimeout(() => {

        status.innerText = "Task saved successfully!";

    }, 1000);

});


taskList.addEventListener("click", function (e) {

    if (e.target.classList.contains("delete-btn")) {

        const id = Number(e.target.dataset.id);

        // console.log("id ...", id)

        tasks = tasks.filter(task => {

            return task.id !== id;

        })

        renderTask();

    }

})




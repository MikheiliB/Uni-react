const taskNameInput = document.getElementById("taskName");
const taskTimeInput = document.getElementById("taskTime");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", () => {
    const name = taskNameInput.value;
    const time = parseInt(taskTimeInput.value) * 1000;

    if (!name || !time) {
        alert("Please input some values");
        return;
    } else if(time < 0) {
        alert("Please input positive values for time");
        return;
    }

    createTask(name, time);

    taskNameInput.value = "";
    taskTimeInput.value = "";
});

function createTask(name, time) {
    let remainingTime = time / 1000;

    const task = document.createElement("div");
    task.classList.add("task", "pending");

    const header = document.createElement("div");
    header.classList.add("task-header");

    const title = document.createElement("span");
    title.textContent = name;

    const timer = document.createElement("span");
    timer.textContent = `${remainingTime}s`;

    header.appendChild(title);
    header.appendChild(timer);

    const finishBtn = document.createElement("button");
    finishBtn.textContent = "Finish";

    task.appendChild(header);
    task.appendChild(finishBtn);
    taskList.appendChild(task);

    const interval = setInterval(() => {
        remainingTime--;
        timer.textContent = `${remainingTime}s`;

        if (remainingTime <= 0) {
            clearInterval(interval);
        }
    }, 1000);

    const timeout = setTimeout(() => {
        task.classList.remove("pending");
        task.classList.add("expired");
        finishBtn.disabled = true;
    }, time);

    finishBtn.addEventListener("click", () => {
        clearTimeout(timeout);
        clearInterval(interval);

        task.classList.remove("pending");
        task.classList.add("finished");
        finishBtn.disabled = true;
    });
}
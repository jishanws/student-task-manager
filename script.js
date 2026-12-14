const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const warningMsg = document.getElementById("warningMsg");

function showWarning(message) {
  warningMsg.textContent = message;
  warningMsg.classList.add("visible");
}

function clearWarning() {
  warningMsg.textContent = "";
  warningMsg.classList.remove("visible");
}

function toggleTaskCompletion(taskItem) {
  taskItem.classList.toggle("completed");
}

function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    showWarning("Please enter a task before clicking Add Task.");
    taskInput.focus();
    return;
  }

  clearWarning();

  const li = document.createElement("li");
  li.className = "task-item";
  li.textContent = taskText;
  li.addEventListener("click", function () {
    toggleTaskCompletion(li);
  });

  taskList.appendChild(li);
  taskInput.value = "";
  taskInput.focus();
}

// Allow clicking pre-loaded example tasks to mark them completed
document.querySelectorAll(".task-item").forEach(function (item) {
  item.addEventListener("click", function () {
    toggleTaskCompletion(item);
  });
});

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});

const createBtn = document.querySelector("#create");
const modalOverlay = document.querySelector(".modal-overlay");
const closeBtn = document.querySelector(".modal-close");
const taskForm = document.querySelector(".task-form");
const titleInput = document.querySelector("#title");
const descriptionInput = document.querySelector("#description");
const categorySelect = document.querySelector("#category");
const taskContainer = document.querySelector(".task-container");
const clearAllBtn = document.querySelector("#clear-all");
const submitBtn = document.querySelector("#submit-btn");
const themeToggle = document.querySelector("#theme-toggle");
const currentSavedTheme = localStorage.getItem("theme") || "light";
themeToggle.innerHTML =
  currentSavedTheme === "dark"
    ? '<i class="ri-sun-fill"></i>'
    : '<i class="ri-moon-fill"></i>';
const savedTheme = localStorage.getItem("theme") || "light";
document.documentElement.setAttribute("data-theme", savedTheme);
themeToggle.addEventListener("click", () => {
  const currentTheme = document.documentElement.dataset.theme;
  if (currentTheme === "light") {
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem("theme", "dark");
    themeToggle.innerHTML = '<i class="ri-sun-fill"></i>';
  } else {
    document.documentElement.setAttribute("data-theme", "light");
    localStorage.setItem("theme", "light");
    themeToggle.innerHTML = '<i class="ri-moon-fill"></i>';
  }
});

const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let editingTaskId = null;

function renderTasks() {
  taskContainer.innerHTML = "";
  clearAllBtn.disabled = tasks.length === 0;

  if (tasks.length === 0) {
    taskContainer.innerHTML = `
      <div class="empty-state">
        <h2>Ready to be productive?</h2>
        <p>Create your first task and start organizing your day.</p>
      </div>
    `;
    return;
  }

  tasks.forEach((task) => {
    createTaskCard(task);
  });
}

renderTasks();

createBtn.addEventListener("click", () => {
  modalOverlay.classList.remove("hidden");
});

closeBtn.addEventListener("click", () => {
  editingTaskId = null;
  submitBtn.textContent = "Add Task";
  modalOverlay.classList.add("hidden");
});

clearAllBtn.addEventListener("click", () => {
  if (!confirm("Are you sure you want to clear all tasks?")) {
    return;
  }
  tasks.length = 0;

  saveTasks();
  renderTasks();
});

taskContainer.addEventListener("click", (e) => {
  const action = e.target.dataset.action;
  if (!action) return;
  const taskCard = e.target.closest(".task-card");
  const taskId = Number(taskCard.dataset.id);
  if (action === "delete") {
    if (!confirm("Delete this task?")) {
      return;
    }
    const index = tasks.findIndex((task) => task.id === taskId);
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
  }
  if (action === "complete") {
    const task = tasks.find((task) => task.id === taskId);
    task.status = "completed";
    saveTasks();
    renderTasks();
  }
  if (action === "edit") {
    const task = tasks.find((task) => task.id === taskId);
    editingTaskId = task.id;
    titleInput.value = task.title;
    descriptionInput.value = task.description;
    categorySelect.value = task.category;
    submitBtn.textContent = "Update Task";
    modalOverlay.classList.remove("hidden");
  }
});
//! sir yha par ye create element se bhi hoskta hai par uspar kam karna bohot tuf ho raha tha is liye direct innerHTML se kar diya
function createTaskCard(task) {
  taskContainer.innerHTML += `
    <article
      class="task-card ${task.status}"
      data-id="${task.id}"
      data-status="${task.status}"
      data-category="${task.category}"
    >
      <div class="task-content">
        <div class="task-header">
          <div class="task-title-wrapper">
            <span class="status-dot"></span>
            <h2 class="task-title">${task.title}</h2>
          </div>

          <span class="task-status badge ${task.status}">
            ${task.status[0].toUpperCase() + task.status.slice(1)}
          </span>
        </div>

        <p class="task-description">
          ${task.description}
        </p>

        <span class="task-category badge">
          ${task.category}
        </span>
      </div>

      <div class="task-divider"></div>

      <div class="task-actions">
        <button class="btn btn-edit" data-action="edit">
          Edit
        </button>

        <button class="btn btn-complete" data-action="complete">
          Complete
        </button>

        <button class="btn btn-delete" data-action="delete">
          Delete
        </button>
      </div>
    </article>
  `;
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = titleInput.value.trim();
  const description = descriptionInput.value.trim();
  const category = categorySelect.value;
  if (!title || !description) {
    alert("Please fill all fields");
    return;
  }

  if (editingTaskId) {
    const task = tasks.find((task) => task.id === editingTaskId);
    task.title = title;
    task.description = description;
    task.category = category;
    task.status = "pending";
    editingTaskId = null;
  } else {
    const task = {
      id: Date.now(),
      title,
      description,
      category,
      status: "pending",
    };
    tasks.push(task);
  }

  saveTasks();

  renderTasks();
  titleInput.value = "";
  descriptionInput.value = "";
  categorySelect.value = "study";
  submitBtn.textContent = "Add Task";
  modalOverlay.classList.add("hidden");
});

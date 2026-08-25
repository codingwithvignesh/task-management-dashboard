/* =====================================================
   TASKLY
   TASK MANAGEMENT APPLICATION
===================================================== */

/* =====================================================
   DEFAULT TASK DATA
===================================================== */

const defaultTasks = [
  {
    id: 1,

    title: "Finish homepage responsive layout",

    priority: "High",

    category: "Website development",

    date: "2025-03-25",

    completed: false,
  },

  {
    id: 2,

    title: "Client feedback call",

    priority: "Medium",

    category: "Meetings",

    date: "2025-03-25",

    completed: false,
  },

  {
    id: 3,

    title: "Create presentation slides",

    priority: "High",

    category: "Website redesign",

    date: "2025-03-27",

    completed: false,
  },

  {
    id: 4,

    title: "Set up project analytics",

    priority: "High",

    category: "Website development",

    date: "2025-03-28",

    completed: false,
  },

  {
    id: 5,

    title: "Review onboarding screens",

    priority: "Medium",

    category: "Mobile app",

    date: "2025-03-26",

    completed: false,
  },

  {
    id: 6,

    title: "Update portfolio",

    priority: "High",

    category: "Personal",

    date: "2025-03-30",

    completed: true,
  },
];

/* =====================================================
   LOAD DATA
===================================================== */

let tasks = JSON.parse(localStorage.getItem("tasklyTasks")) || defaultTasks;

/* =====================================================
   APP STATE
===================================================== */

let currentFilter = "all";

let currentCategory = null;

let editingTaskId = null;

let deletingTaskId = null;

/* =====================================================
   DOM ELEMENTS
===================================================== */

const taskList = document.getElementById("taskList");

const searchInput = document.getElementById("searchInput");

const priorityFilter = document.getElementById("priorityFilter");

const taskModal = document.getElementById("taskModal");

const deleteModal = document.getElementById("deleteModal");

const taskForm = document.getElementById("taskForm");

const modalTitle = document.getElementById("modalTitle");

const taskId = document.getElementById("taskId");

const taskName = document.getElementById("taskName");

const taskPriority = document.getElementById("taskPriority");

const taskCategory = document.getElementById("taskCategory");

const taskDate = document.getElementById("taskDate");

/* =====================================================
   STORAGE
===================================================== */

function saveTasks() {
  localStorage.setItem("tasklyTasks", JSON.stringify(tasks));
}

/* =====================================================
   DATE
===================================================== */

function formatDate(dateString) {
  const date = new Date(dateString + "T00:00:00");

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

/* =====================================================
   TODAY
===================================================== */

function getToday() {
  const today = new Date();

  const year = today.getFullYear();

  const month = String(today.getMonth() + 1).padStart(2, "0");

  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

/* =====================================================
   DISPLAY DATE
===================================================== */

function updateCurrentDate() {
  const date = new Date();

  const formatted = date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  document.getElementById("currentDate").textContent = formatted.toUpperCase();
}

/* =====================================================
   CATEGORY NAME
===================================================== */

function categoryShortName(category) {
  const names = {
    "Website redesign": "Website redesign",

    "Website development": "Website development",

    "Mobile app": "Mobile app",

    Personal: "Personal",

    Meetings: "Meetings",
  };

  return names[category] || category;
}

/* =====================================================
   HTML SAFETY
===================================================== */

function escapeHTML(value) {
  const element = document.createElement("div");

  element.textContent = value;

  return element.innerHTML;
}

/* =====================================================
   RENDER TASKS
===================================================== */

function renderTasks() {
  let filteredTasks = [...tasks];

  /* -----------------------------------------------
     SEARCH
  ------------------------------------------------ */

  const search = searchInput.value.trim().toLowerCase();

  if (search) {
    filteredTasks = filteredTasks.filter((task) =>
      task.title.toLowerCase().includes(search)
    );
  }

  /* -----------------------------------------------
     STATUS
  ------------------------------------------------ */

  if (currentFilter === "active") {
    filteredTasks = filteredTasks.filter((task) => !task.completed);
  }

  if (currentFilter === "done") {
    filteredTasks = filteredTasks.filter((task) => task.completed);
  }

  /* -----------------------------------------------
     PRIORITY
  ------------------------------------------------ */

  const priority = priorityFilter.value;

  if (priority !== "all") {
    filteredTasks = filteredTasks.filter((task) => task.priority === priority);
  }

  /* -----------------------------------------------
     CATEGORY
  ------------------------------------------------ */

  if (currentCategory) {
    filteredTasks = filteredTasks.filter(
      (task) => task.category === currentCategory
    );
  }

  /* -----------------------------------------------
     CLEAR
  ------------------------------------------------ */

  taskList.innerHTML = "";

  /* -----------------------------------------------
     EMPTY
  ------------------------------------------------ */

  if (filteredTasks.length === 0) {
    taskList.innerHTML = `

      <div class="empty-state">

        <h3>
          No tasks found
        </h3>

        <p>
          Try another search or change your filters.
        </p>

      </div>

    `;

    updateStatistics();

    return;
  }

  /* -----------------------------------------------
     CREATE TASK CARDS
  ------------------------------------------------ */

  filteredTasks.forEach((task) => {
    const card = document.createElement("article");

    card.className = "task-card";

    if (task.completed) {
      card.classList.add("completed");
    }

    card.innerHTML = `

        <!-- COMPLETE -->

        <button
          class="check"
          data-action="complete"
          data-id="${task.id}"
          type="button"
          aria-label="Complete task"
        ></button>


        <!-- CONTENT -->

        <div class="task-info">

          <div class="task-title">
            ${escapeHTML(task.title)}
          </div>


          <div class="task-meta">

            <span
              class="priority ${task.priority.toLowerCase()}"
            >
              ${task.priority}
            </span>


            <span>
              ${categoryShortName(task.category)}
            </span>


            <span>
              ${formatDate(task.date)}
            </span>

          </div>

        </div>


        <!-- ACTIONS -->

        <div class="task-actions">

          <button
            class="task-action"
            data-action="edit"
            data-id="${task.id}"
            type="button"
            title="Edit"
            aria-label="Edit task"
          >

            <img
              src="assets/icons/edit.svg"
              alt=""
            >

          </button>


          <button
            class="task-action delete"
            data-action="delete"
            data-id="${task.id}"
            type="button"
            title="Delete"
            aria-label="Delete task"
          >

            <img
              src="assets/icons/delete.svg"
              alt=""
            >

          </button>

        </div>

      `;

    taskList.appendChild(card);
  });

  updateStatistics();
}

/* =====================================================
   STATISTICS
===================================================== */

function updateStatistics() {
  const total = tasks.length;

  const completed = tasks.filter((task) => task.completed).length;

  const active = tasks.filter((task) => !task.completed).length;

  const today = getToday();

  const dueToday = tasks.filter(
    (task) => task.date === today && !task.completed
  ).length;

  const completionRate =
    total === 0 ? 0 : Math.round((completed / total) * 100);

  document.getElementById("allTasks").textContent = total;

  document.getElementById("progressTasks").textContent = active;

  document.getElementById("completedTasks").textContent = completed;

  document.getElementById("totalCompleted").textContent = `/${total}`;

  document.getElementById(
    "completionRate"
  ).textContent = `${completionRate}% completion rate`;

  document.getElementById("dueToday").textContent = dueToday;

  document.getElementById("taskCount").textContent = active;
}

/* =====================================================
   COMPLETE TASK
===================================================== */

function toggleTask(id) {
  const task = tasks.find((item) => item.id === id);

  if (!task) return;

  task.completed = !task.completed;

  saveTasks();

  renderTasks();
}

/* =====================================================
   ADD TASK MODAL
===================================================== */

function openAddModal() {
  editingTaskId = null;

  modalTitle.textContent = "Add task";

  taskForm.reset();

  taskId.value = "";

  taskPriority.value = "Medium";

  taskCategory.value = "Website development";

  taskDate.value = getToday();

  taskModal.classList.add("show");

  taskModal.setAttribute("aria-hidden", "false");

  setTimeout(() => taskName.focus(), 100);
}

/* =====================================================
   EDIT TASK MODAL
===================================================== */

function openEditModal(id) {
  const task = tasks.find((item) => item.id === id);

  if (!task) return;

  editingTaskId = id;

  modalTitle.textContent = "Edit task";

  taskId.value = task.id;

  taskName.value = task.title;

  taskPriority.value = task.priority;

  taskCategory.value = task.category;

  taskDate.value = task.date;

  taskModal.classList.add("show");

  taskModal.setAttribute("aria-hidden", "false");

  setTimeout(() => taskName.focus(), 100);
}

/* =====================================================
   CLOSE TASK MODAL
===================================================== */

function closeTaskModal() {
  taskModal.classList.remove("show");

  taskModal.setAttribute("aria-hidden", "true");

  editingTaskId = null;
}

/* =====================================================
   SUBMIT TASK
===================================================== */

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = taskName.value.trim();

  if (!title) {
    taskName.focus();

    return;
  }

  /* EDIT */

  if (editingTaskId !== null) {
    const task = tasks.find((item) => item.id === editingTaskId);

    if (task) {
      task.title = title;

      task.priority = taskPriority.value;

      task.category = taskCategory.value;

      task.date = taskDate.value;
    }
  } else {

  /* ADD */
    const newTask = {
      id: Date.now(),

      title: title,

      priority: taskPriority.value,

      category: taskCategory.value,

      date: taskDate.value,

      completed: false,
    };

    tasks.unshift(newTask);
  }

  saveTasks();

  closeTaskModal();

  renderTasks();
});

/* =====================================================
   DELETE MODAL
===================================================== */

function openDeleteModal(id) {
  deletingTaskId = id;

  deleteModal.classList.add("show");
}

function closeDeleteModal() {
  deletingTaskId = null;

  deleteModal.classList.remove("show");
}

/* =====================================================
   CONFIRM DELETE
===================================================== */

document.getElementById("confirmDelete").addEventListener("click", () => {
  if (deletingTaskId === null) return;

  tasks = tasks.filter((task) => task.id !== deletingTaskId);

  saveTasks();

  closeDeleteModal();

  renderTasks();
});

/* =====================================================
   CANCEL DELETE
===================================================== */

document
  .getElementById("cancelDelete")
  .addEventListener("click", closeDeleteModal);

/* =====================================================
   TASK ACTIONS
===================================================== */

taskList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");

  if (!button) return;

  const id = Number(button.dataset.id);

  const action = button.dataset.action;

  if (action === "complete") {
    toggleTask(id);
  }

  if (action === "edit") {
    openEditModal(id);
  }

  if (action === "delete") {
    openDeleteModal(id);
  }
});

/* =====================================================
   SEARCH
===================================================== */

searchInput.addEventListener("input", renderTasks);

/* =====================================================
   PRIORITY FILTER
===================================================== */

priorityFilter.addEventListener("change", renderTasks);

/* =====================================================
   STATUS FILTER
===================================================== */

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document
      .querySelectorAll(".filter")
      .forEach((item) => item.classList.remove("active"));

    button.classList.add("active");

    currentFilter = button.dataset.filter;

    currentCategory = null;

    renderTasks();
  });
});

/* =====================================================
   PROJECT FILTER
===================================================== */

document.querySelectorAll(".project-item").forEach((button) => {
  button.addEventListener("click", () => {
    currentCategory = button.dataset.category;

    currentFilter = "all";

    document
      .querySelectorAll(".filter")
      .forEach((item) => item.classList.remove("active"));

    document.querySelector('[data-filter="all"]').classList.add("active");

    renderTasks();
  });
});

/* =====================================================
   SIDEBAR NAVIGATION
===================================================== */

document.querySelectorAll(".nav-item[data-view]").forEach((button) => {
  button.addEventListener("click", () => {
    document
      .querySelectorAll(".nav-item")
      .forEach((item) => item.classList.remove("active"));

    button.classList.add("active");

    const view = button.dataset.view;

    currentCategory = null;

    if (view === "completed") {
      currentFilter = "done";

      setFilterButton("done");
    } else if (view === "tasks") {
      currentFilter = "active";

      setFilterButton("active");
    } else {
      currentFilter = "all";

      setFilterButton("all");
    }

    renderTasks();
  });
});

/* =====================================================
   SET FILTER BUTTON
===================================================== */

function setFilterButton(filter) {
  document.querySelectorAll(".filter").forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === filter);
  });
}

/* =====================================================
   ADD BUTTON
===================================================== */

document.getElementById("openAddTask").addEventListener("click", openAddModal);

/* =====================================================
   CLOSE BUTTON
===================================================== */

document.getElementById("closeModal").addEventListener("click", closeTaskModal);

document
  .getElementById("cancelModal")
  .addEventListener("click", closeTaskModal);

/* =====================================================
   CLICK OUTSIDE MODALS
===================================================== */

taskModal.addEventListener("click", (event) => {
  if (event.target === taskModal) {
    closeTaskModal();
  }
});

deleteModal.addEventListener("click", (event) => {
  if (event.target === deleteModal) {
    closeDeleteModal();
  }
});

/* =====================================================
   ESC KEY
===================================================== */

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeTaskModal();

    closeDeleteModal();
  }
});

/* =====================================================
   SEARCH SHORTCUT
   Press "/" to focus search
===================================================== */

document.addEventListener("keydown", (event) => {
  if (
    event.key === "/" &&
    document.activeElement.tagName !== "INPUT" &&
    document.activeElement.tagName !== "TEXTAREA"
  ) {
    event.preventDefault();

    searchInput.focus();
  }
});

/* =====================================================
   NOTIFICATIONS
===================================================== */

document.getElementById("notificationBtn").addEventListener("click", () => {
  const due = tasks.filter(
    (task) => task.date === getToday() && !task.completed
  ).length;

  if (due > 0) {
    alert(`You have ${due} task${due > 1 ? "s" : ""} due today.`);
  } else {
    alert("You're all caught up for today.");
  }
});

/* =====================================================
   PROFILE BUTTON
===================================================== */

document.querySelector(".profile-more").addEventListener("click", () => {
  alert("Profile options coming soon.");
});

/* =====================================================
   INITIALIZE
===================================================== */

updateCurrentDate();

renderTasks();

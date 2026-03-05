let tasks = [
  { id: 1, name: "Java Homework", priority: "High", status: "Progress" },
  { id: 2, name: "Korean Homework", priority: "Medium", status: "Progress" },
  { id: 3, name: "Java Project", priority: "Low", status: "Progress" },
];
let nextId = 4;
let editingId = null;
let deletingId = null;
let addPriority = "High";
let addStatus = "To Do";
let editPriority = "High";
let editStatus = "Progress";
function renderTasks() {
  let list = document.getElementById("task-list");
  list.innerHTML = "";
  for (let i = 0; i < tasks.length; i++) {
    let task = tasks[i];
    let colorClass = "";
    if (task.priority === "High") {
      colorClass = "text-red-500";
    } else if (task.priority === "Medium") {
      colorClass = "text-yellow-500";
    } else if (task.priority === "Low") {
      colorClass = "text-green-500";
    }
    let row = document.createElement("div");
    row.className = "bg-white rounded-2xl px-10 py-6 grid grid-cols-4 items-center shadow-sm";
    let html = "";
    html += "<span class='font-bold'>" + task.name + "</span>";
    html += "<span class='font-bold " + colorClass + "'>" + task.priority + "</span>";
    html += "<span class='font-bold'>" + task.status + "</span>";
    html += "<div class='flex gap-4 items-center'>";
    html += "<button onclick='openEditModal(" + task.id + ")' class='w-20 py-2 rounded-sm bg-blue-300'>Edit</button>";
    html += "<button onclick='openDeleteModal(" + task.id + ")' class='w-20 py-2 rounded-sm bg-red-300'>Delete</button>";
    html += "</div>";
    row.innerHTML = html;
    list.appendChild(row);
  }
}
function selectPriority(mode, value) {
  if (mode === "add") {
    addPriority = value;
  } else {
    editPriority = value;
  }
  let priorityList = ["High", "Medium", "Low"];
  let colorList = ["red", "yellow", "green"];
  for (let i = 0; i < priorityList.length; i++) {
    let p = priorityList[i];
    let c = colorList[i];
    let btn = document.getElementById(mode + "-p-" + p);
    if (btn == null) continue;
    if (p === value) {
      btn.className = "priority-btn px-6 py-2 rounded-full border-2 font-bold border-" + c + "-500 bg-" + c + "-500 text-black transition";
    } else {
      btn.className = "priority-btn px-6 py-2 rounded-full border-2 font-bold border-" + c + "-500 text-" + c + "-500 hover:bg-" + c + "-500 hover:text-white transition";
    }
  }
}
function selectStatus(mode, value) {
  if (mode === "add") {
    addStatus = value;
  } else {
    editStatus = value;
  }

  let statusList = ["To Do", "Progress", "Done"];

  for (let i = 0; i < statusList.length; i++) {
    let s = statusList[i];
    let btn = document.getElementById(mode + "-s-" + s);

    if (btn == null) continue;

    if (s === value) {
      btn.className = "status-btn px-5 py-2 rounded-full border-2 font-bold border-cyan-400 bg-cyan-400 text-white transition";
    } else {
      btn.className = "status-btn px-5 py-2 rounded-full border-2 font-bold border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-white transition";
    }
  }
}
function openAddModal() {
  addPriority = "High";
  addStatus = "To Do";
  document.getElementById("add-name").value = "";
  selectPriority("add", "High");
  selectStatus("add", "To Do");
  document.getElementById("add-modal").showModal();
}
function closeAddModal() {
  document.getElementById("add-modal").close();
}
function addTask() {
  let input = document.getElementById("add-name");
  let name = input.value.trim();
  if (name === "") return;
  let newTask = {
    id: nextId,
    name: name,
    priority: addPriority,
    status: addStatus
  };

  tasks.push(newTask);
  nextId++;
  input.value = "";

  closeAddModal();
  renderTasks();
}

function openEditModal(id) {
  let task = null;

  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id === id) {
      task = tasks[i];
      break;
    }
  }

  if (task === null) return;

  editingId = id;
  editPriority = task.priority;
  editStatus = task.status;

  document.getElementById("edit-name").value = task.name;

  selectPriority("edit", task.priority);
  selectStatus("edit", task.status);

  document.getElementById("edit-modal").showModal();
}

function closeEditModal() {
  editingId = null;
  document.getElementById("edit-modal").close();
}
function updateTask() {
  let name = document.getElementById("edit-name").value.trim();
  if (name === "") return;
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id === editingId) {
      tasks[i].name = name;
      tasks[i].priority = editPriority;
      tasks[i].status = editStatus;
      break;
    }
  }
  editingId = null;
  closeEditModal();
  renderTasks();
}

function openDeleteModal(id) {
  deletingId = id;
  document.getElementById("delete-modal").showModal();
}

function closeDeleteModal() {
  deletingId = null;
  document.getElementById("delete-modal").close();
}

function confirmDelete() {
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id === deletingId) {
      tasks.splice(i, 1);
      break;
    }
  }

  deletingId = null;
  closeDeleteModal();
  renderTasks();
}

renderTasks();
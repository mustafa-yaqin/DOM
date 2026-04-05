const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const stats = document.getElementById("stats");
const filterButtons = document.querySelectorAll("[data-filter]");

let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];
let currentFilter = "all";

function saveToLocal() {
  localStorage.setItem("myTasks", JSON.stringify(tasks));
}

// اضافه کردن تسک با چک کردن خالی بودن
addBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();

  // الرت انگلیسی در صورت خالی بودن
  if (text === "") {
    alert("Please enter a task!");
    return;
  }

  const task = {
    id: Date.now(),
    text: text,
    done: false,
  };

  tasks.push(task);
  saveToLocal();
  taskInput.value = "";
  renderTasks(currentFilter);
});

// قابلیت اینتر زدن در باکس ورودی
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addBtn.click();
});

function renderTasks(filter = "all") {
  currentFilter = filter;
  taskList.innerHTML = "";

  let filteredTasks = tasks;
  if (filter === "done") {
    filteredTasks = tasks.filter((t) => t.done);
  } else if (filter === "undone") {
    filteredTasks = tasks.filter((t) => !t.done);
  }

  filteredTasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = "task";
    if (task.done) li.classList.add("done");

    const span = document.createElement("span");
    span.textContent = task.text;
    span.style.cursor = "pointer";

    span.addEventListener("click", () => {
      task.done = !task.done;
      saveToLocal();
      renderTasks(currentFilter);
    });

    // دکمه ویرایش (انگلیسی)
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => {
      const newText = prompt("Edit Task:", task.text);
      if (newText !== null && newText.trim() !== "") {
        task.text = newText.trim();
        saveToLocal();
        renderTasks(currentFilter);
      }
    });

    // دکمه حذف (انگلیسی)
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => {
      tasks = tasks.filter((t) => t.id !== task.id);
      saveToLocal();
      renderTasks(currentFilter);
    });

    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });

  updateStats();
}

// فیلترها
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    renderTasks(btn.dataset.filter);
  });
});

// آمار (انگلیسی)
function updateStats() {
  const total = tasks.length;
  const done = tasks.filter((t) => t.done).length;
  const undone = total - done;

  if (stats) {
    stats.textContent = `Total: ${total} | Done: ${done} | Pending: ${undone}`;
  }
}

// اجرای اولیه
renderTasks();

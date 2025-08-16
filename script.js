const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const addBtn = document.querySelector(".add-btn");
const counter = document.querySelector(".counter");
const themeToggle = document.querySelector(".theme-toggle");

addBtn.addEventListener("click", addTask);
listContainer.addEventListener("click", handleTask);
themeToggle.addEventListener("click", toggleTheme);

function addTask() {
  if (inputBox.value === "") {
    alert("You must write something!");
  } else {
    let li = document.createElement("li");

    let icon = document.createElement("i");
    icon.className = "far fa-circle";
    li.appendChild(icon);

    li.appendChild(document.createTextNode(" " + inputBox.value));

    let span = document.createElement("span");
    span.innerHTML = "\u00d7"; // ×
    li.appendChild(span);

    listContainer.appendChild(li);
  }
  inputBox.value = "";
  saveData();
  updateCounter();
}

function handleTask(e) {
  if (e.target.tagName === "I") {
    let li = e.target.parentElement;
    li.classList.toggle("checked");

    if (li.classList.contains("checked")) {
      e.target.className = "fas fa-check-circle";
    } else {
      e.target.className = "far fa-circle";
    }
    saveData();
    updateCounter();
  } else if (e.target.tagName === "SPAN") {
    e.target.parentElement.remove();
    saveData();
    updateCounter();
  }
}

function updateCounter() {
  let totalTasks = listContainer.querySelectorAll("li").length;
  let completedTasks = listContainer.querySelectorAll("li.checked").length;
  let remaining = totalTasks - completedTasks;
  counter.textContent = `You have ${remaining} task${remaining !== 1 ? "s" : ""} left`;
}

function saveData() {
  localStorage.setItem("data", listContainer.innerHTML);
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
}

function showTasks() {
  listContainer.innerHTML = localStorage.getItem("data") || "";
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeToggle.className = "fas fa-sun theme-toggle";
  }
  updateCounter();
}
showTasks();

function toggleTheme() {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    themeToggle.className = "fas fa-sun theme-toggle";
  } else {
    themeToggle.className = "fas fa-moon theme-toggle";
  }
  saveData();
}

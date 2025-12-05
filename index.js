let items = [
  "Сделать проектную работу",
  "Полить цветы",
  "Пройти туториал по Реакту",
  "Сделать фронт для своего проекта",
  "Прогуляться по улице в солнечный день",
  "Помыть посуду",
];

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");

function loadTasks() {
  const saved = localStorage.getItem("tasks");
  if (saved) {
    return JSON.parse(saved);
  }
  return items;
}

function createItem(item) {
  const template = document.getElementById("to-do__item-template");
  const clone = template.content.querySelector(".to-do__item").cloneNode(true);
  const textElement = clone.querySelector(".to-do__item-text");
  const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
  const duplicateButton = clone.querySelector(
    ".to-do__item-button_type_duplicate"
  );
  const editButton = clone.querySelector(".to-do__item-button_type_edit");

  textElement.textContent = item;

  function handleDelete() {
    clone.remove();
    saveTasks(getTasksFromDOM());
  }

  function handleDuplicate() {
    const newItem = textElement.textContent;
    const newElement = createItem(newItem);
    listElement.prepend(newElement);
    saveTasks(getTasksFromDOM());
  }

  function handleEdit() {
    textElement.setAttribute("contenteditable", "true");
    textElement.focus();
  }

  function handleEditBlur() {
    textElement.setAttribute("contenteditable", "false");
    saveTasks(getTasksFromDOM());
  }

  deleteButton.addEventListener("click", handleDelete);
  duplicateButton.addEventListener("click", handleDuplicate);
  editButton.addEventListener("click", handleEdit);
  textElement.addEventListener("blur", handleEditBlur);
  return clone;
}

function getTasksFromDOM() {
  const elements = listElement.querySelectorAll(".to-do__item-text");
  const tasks = [];
  elements.forEach(function (el) {
    tasks.push(el.textContent);
  });
  return tasks;
}

function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

const tasks = loadTasks();
tasks.forEach(function (item) {
  const element = createItem(item);
  listElement.append(element);
});

formElement.addEventListener("submit", function (evt) {
  evt.preventDefault();
  const newTask = inputElement.value.trim();
  if (newTask !== "") {
    const element = createItem(newTask);
    listElement.prepend(element);
    saveTasks(getTasksFromDOM());
    formElement.reset();
  }
});

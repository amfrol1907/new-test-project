const FORMCONTAINER = document.querySelector(".form-container");
const FORM = document.querySelector("form");

const CANSELBTN = document.querySelector(".cancel-btn");

const LOCAL_STORAGE_TODOLIST_KEY = "todoList";
const LocalStorageData = window.localStorage.getItem(
  LOCAL_STORAGE_TODOLIST_KEY
);
let TODOS = !LocalStorageData?.length ? [] : JSON.parse(LocalStorageData);

// сбросить данные при нажатии на кнопку "Отменить"
CANSELBTN.addEventListener("click", () => {
  FORM.reset();
});

function updateLocalStorage(todosCollection, key = LOCAL_STORAGE_TODOLIST_KEY) {
  window.localStorage.setItem(key, JSON.stringify(todosCollection));
}

//вытаскиваем инпуты из формы
function serializeForm(formNode) {
  const { elements } = formNode;
  const todoElement = {};

  const formElementsCollection = Array.from(elements).filter(
    (elem) => !!elem.name
  );

  formElementsCollection.forEach((elem) => {
    todoElement[elem.name] = elem.value;
  });

  todoElement.id = Date.now();

  TODOS.push(todoElement);
  createdUl.appendChild(createElementLi(todoElement));
  updateLocalStorage(TODOS, LOCAL_STORAGE_TODOLIST_KEY);
}

// Просим форму не отправлять данные самостоятельно
function handleFormSubmit(event) {
  event.preventDefault();
  serializeForm(event.target);
}

FORM.addEventListener("submit", handleFormSubmit);

//  event.preventDefault() - не обновлять страницу после отправки формы

//из лс выводить актуальные данные в интерфейс при каждом добавлении.
// 1.

function createList() {
  const newUl = document.createElement("ul");
  FORMCONTAINER.insertAdjacentElement("afterend", newUl);
}

function createElementLi(el) {
  const newLi = document.createElement("li");
  newLi.dataset.id = el.id;
  newLi.innerHTML = `<div>
      <span>${el["what-to-do"]}</span><br/>
      <span>${el["date"]}</span><br/>
      <span>${el["comment"]}</span>
      <button class="edit-btn">редактировать</button>
      <button class="delete-btn">удалить</button>
    </div>`;
  return newLi;
}
// const newTodoList = document.createElement("ul")
// n.innerHTML = createElementLi()

createList();
const createdUl = document.querySelector("ul");

TODOS.forEach((element) => {
  createdUl.appendChild(createElementLi(element));
});

// удаление элементов списка
const DELETEBTN = document.querySelectorAll(".delete-btn");

function deleteListItem(event) {
  event.target.closest("li").remove();
}

function deletefromTodos(event) {
  const id = event.target.closest("li").dataset.id;
  if (!id) return;
  TODOS = [...TODOS.filter((elem) => id != elem.id)];
}

function deleteElement(event) {
  deleteListItem(event);
  deletefromTodos(event);
  updateLocalStorage(TODOS, LOCAL_STORAGE_TODOLIST_KEY);
}

DELETEBTN.forEach((btn) => {
  btn.addEventListener("click", deleteElement);
});

// кнопка редактирования
const EDIT_BUTTON = document.querySelectorAll(".edit-btn");
const OVERLAY = document.querySelector(".overlay");
const POPUP = document.querySelector(".popup");
const POPUP_BTN_CLOSE = document.querySelector(".popup-btn-close");

EDIT_BUTTON.forEach((btn) => {
  btn.addEventListener("click", (event) => {
    OVERLAY.classList.toggle("opened");
    POPUP.classList.toggle("opened");
    console.log(getListItemData(event));
  });
});

POPUP_BTN_CLOSE.addEventListener("click", () => {
  OVERLAY.classList.toggle("opened");
  POPUP.classList.toggle("opened");
});

// console.log(TODOS);

// получить данные из li
function getListItemData(event) {
  const id = event.target.closest("li").dataset.id;
  if (!id) return;
  return TODOS.find((elem) => id == elem.id);
}

// получить форму попап
const POPUP_FORM = document.querySelector(".popup-form");

// перенести в форму данные из объекта

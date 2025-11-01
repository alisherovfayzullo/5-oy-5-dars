const elTodos = document.querySelector(".todos");
const overlay = document.querySelector(".overlay");
const modalForm = document.querySelector(".modal-form");
const modalInput = document.querySelector(".modal-input");
const modalClose = document.querySelector(".modal-btn");

let currentEditId = null;

function getTodos() {
  return JSON.parse(localStorage.getItem("todos")) || [];
}
function saveTodos(todos) {
  localStorage.setItem("todos", JSON.stringify(todos));
}
modalClose.addEventListener("click", () => overlay.classList.add("hidden"));
modalForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const newText = modalInput.value.trim();
  if (!newText) return;

  const todos = getTodos().map((todo) =>
    todo.id === currentEditId ? { ...todo, text: newText } : todo
  );

  saveTodos(todos);
  overlay.classList.add("hidden");
  createUi();
});

export function createUi() {
  const todos = getTodos();
  elTodos.innerHTML = "";

  todos.forEach(({ id, text, isComplited }) => {
    const elLi = document.createElement("li");
    const elSpan = document.createElement("span");
    const elText = document.createElement("p");
    const elDiv = document.createElement("div");
    const elDelete = document.createElement("button");
    const elRename = document.createElement("button");

    elRename.innerHTML = '<i class="fa-solid fa-pencil"></i>';
    elDelete.innerHTML = '<i class="fa-solid fa-trash"></i>';

    elDelete.addEventListener("click", (e) => {
      e.stopPropagation();
      const newTodos = getTodos().filter((todo) => todo.id !== id);
      saveTodos(newTodos);
      createUi();
    });

    elRename.addEventListener("click", (e) => {
      e.stopPropagation();
      currentEditId = id;
      modalInput.value = text;
      overlay.classList.remove("hidden");
      modalInput.focus();
    });

    elLi.addEventListener("click", () => {
      const newTodos = getTodos().map((todo) =>
        todo.id === id ? { ...todo, isComplited: !todo.isComplited } : todo
      );
      saveTodos(newTodos);
      createUi();
    });

    elSpan.textContent = ")";
    elText.textContent = text;
    elDiv.append(elDelete, elRename);
    elLi.append(elSpan, elText, elDiv);
    elTodos.append(elLi);

    if (isComplited) elLi.classList.add("complated");
  });
}

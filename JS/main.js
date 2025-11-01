import { createUi } from "./update.js";

const elForm = document.querySelector(".form");
const elInput = document.querySelector(".input");

createUi();

elForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = elInput.value.trim();
  if (!text) return;

  const todos = JSON.parse(localStorage.getItem("todos")) || [];

  const newTodo = {
    id: Date.now(),
    text,
    isComplited: false,
  };

  todos.push(newTodo);
  localStorage.setItem("todos", JSON.stringify(todos));

  elForm.reset();
  createUi();
});

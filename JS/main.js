import { createUi } from "./update.js";

// HTML ELEMENTS
const elForm = document.querySelector(".form");
const elInput = document.querySelector(".input");
// TODOS ARR
const todos = JSON.parse(localStorage.getItem("todos")) || [];
createUi(todos);
// FORM SUBMIT
elForm.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!elInput.value.trim()) return;
  const todo = {
    id: Math.random(),
    text: elInput.value,
    isComplited: false,
  };
  todos.push(todo);
  localStorage.setItem("todos", JSON.stringify(todos));
  createUi(todos);
  elForm.reset();
});

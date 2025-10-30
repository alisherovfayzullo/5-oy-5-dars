const elTodos = document.querySelector(".todos");

export function createUi(todos) {
  elTodos.innerHTML = "";

  todos.forEach(({ id, text, isComplited }) => {
    const elLi = document.createElement("li");
    const elSpan = document.createElement("span");
    const elText = document.createElement("p");
    const elDiv = document.createElement("div");

    elSpan.textContent = ")";
    elText.textContent = text;
    elLi.append(elSpan, elText, elDiv);
    elTodos.append(elLi);
    if (isComplited) elLi.classList.add("complated");
    elLi.addEventListener("click", () => {
      const newTodos = todos.map((todo) => {
        return todo.id === id
          ? { ...todo, isComplited: !todo.isComplited }
          : todo;
      });

      localStorage.setItem("todos", JSON.stringify(newTodos));
      createUi(newTodos);
    });
  });
}

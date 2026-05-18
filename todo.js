let todoListArr = JSON.parse(localStorage.getItem("todoList")) || [];
addTodoList();

function addTodo() {
  let inputElement = document.querySelector("#todo-input");
  let inputdate = document.querySelector("#date-input");

  if (inputElement.value.trim() === "") return;

  todoListArr.push({
    todo: inputElement.value,
    date: inputdate.value,
  });

  localStorage.setItem("todoList", JSON.stringify(todoListArr));

  inputElement.value = "";
  inputdate.value = "";

  addTodoList();
}

function addTodoList() {
  let todoContainer = document.querySelector(".todo-container");
  let newHtml = "";

  for (let index = 0; index < todoListArr.length; index++) {
    let { todo, date } = todoListArr[index];

    newHtml += `
     <span>${todo}</span><span>${date}</span>
     <button id="delete-btn" onclick="deleteTodo(${index})">delete</button>
    `;
  }
  todoContainer.innerHTML = newHtml;
}

function deleteTodo(index) {
  todoListArr.splice(index, 1);
  localStorage.setItem("todoList", JSON.stringify(todoListArr)); // Save the update
  addTodoList();
}

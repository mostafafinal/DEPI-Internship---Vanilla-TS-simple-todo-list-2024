import { TaskMethods } from "../models/task";
import handleNewTask from "./handleNewTask";
import renderToDo from "./renderToDo";

function screenController(data: TaskMethods[]) {
  const todoItemContainer: HTMLDivElement | null =
    document.querySelector(".todoItemContainer");
  const todoField: HTMLInputElement | null =
    document.querySelector(".enterTodo");
  const addBtn: HTMLButtonElement | null = document.querySelector(".addTodo");

  handleNewTask(todoField, addBtn);

  renderToDo(data, todoItemContainer);
}

export default screenController;

import { TaskMethods } from "../models/task";
import createElement from "../utilities/createElement";
import handleEditTask from "./handleEditTask";
import handleRemoveTask from "./handleRemoveTask";

function renderToDo(
  tasksData: TaskMethods[],
  container: HTMLDivElement | null
) {
  const fragment = new DocumentFragment();

  tasksData.forEach((task) => {
    const taskElement = createElement(
      "div",
      { class: "todoItem" },
      `<div class: taskName>${task.getTaskName()}</div>`
    );

    const removeTask = createElement(
      "button",
      { class: "removeTask", id: task.getTaskId() },
      `<i class="fa fa-trash"></i>`
    );
    handleRemoveTask(removeTask, removeTask.id);

    const editTask = createElement(
      "button",
      { class: "editTask", id: task.getTaskId() },
      `<i class="fa fa-pencil"></i>
`
    ) as HTMLButtonElement;
    handleEditTask(editTask);

    const btnsContainer = createElement("div", { class: "btnsContainer" });

    btnsContainer.append(removeTask, editTask);
    taskElement.append(btnsContainer);
    fragment.append(taskElement);
  });

  container?.append(fragment);
}

export default renderToDo;

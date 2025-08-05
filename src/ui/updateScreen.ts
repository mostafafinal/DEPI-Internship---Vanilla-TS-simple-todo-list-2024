import data from "../data";
import { serializeData } from "../utilities/serialDeserial";
import renderToDo from "./renderToDo";

function removeContainers(...containers: HTMLDivElement[]) {
  containers.forEach((container) => (container.innerHTML = ""));
}

function updateScreen() {
  const todoContainer = document.querySelector(
    ".todoItemContainer"
  ) as HTMLDivElement;

  removeContainers(todoContainer);

  serializeData(data);

  renderToDo(data, todoContainer);
}

export default updateScreen;

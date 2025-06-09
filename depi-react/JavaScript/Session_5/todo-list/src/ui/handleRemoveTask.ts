import data from "../data";
import removeTask from "../modules/removeTask";
import updateScreen from "./updateScreen";

function handleRemoveTask(element: HTMLElement, elementId: string) {
  try {
    if (element === null) throw Error("Invalid element");

    element.addEventListener("click", () => {
      removeTask(elementId);

      updateScreen();

      console.log(data);
    });
  } catch (error) {
    console.log(error);
  }
}

export default handleRemoveTask;

import addTask from "../modules/addTask";
import updateScreen from "./updateScreen";

function handleNewTask(
  input: HTMLInputElement | null,
  toggler: HTMLButtonElement | null
) {
  try {
    if (input === null || toggler === null)
      throw Error("input or toggler are not well assigned");

    toggler.addEventListener("click", () => {
      addTask({ name: input.value });

      input.value = "";

      updateScreen();
    });
  } catch (error) {
    console.log(error);
  }
}

export default handleNewTask;

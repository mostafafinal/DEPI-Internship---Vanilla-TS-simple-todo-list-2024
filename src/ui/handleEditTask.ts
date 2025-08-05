import taskPopup from "./taskPopup";

function handleEditTask(toggler: HTMLButtonElement) {
  try {
    if (toggler === null) throw Error("Invalid element");

    toggler.addEventListener("click", () => {
      taskPopup(toggler.id);
    });
  } catch (error) {
    console.log(error);
  }
}

export default handleEditTask;

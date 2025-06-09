import editTask from "../modules/editTask";
import createElement from "../utilities/createElement";
import updateScreen from "./updateScreen";

function handlePopupEdit(field: HTMLInputElement, toggler: HTMLButtonElement) {
  try {
    if (field === null || toggler === null)
      throw Error("Invalid popup elements");

    toggler.addEventListener("click", () => {
      editTask(toggler.id, field.value);

      updateScreen();

      field.parentElement?.remove();
    });
  } catch (error) {
    console.log(error);
  }
}

function createPopupHTML(elementRef: string): HTMLElement {
  const popupContainer = createElement("div", { class: "popupContainer" });

  const popupField = createElement("input", {
    class: "popupField",
  }) as HTMLInputElement;
  popupField.setAttribute("type", "text"); // no time :)
  popupField.placeholder = "Edit This Task"; // no Time :)

  const editBtn = createElement(
    "button",
    {
      class: "editTask",
      id: elementRef,
    },
    "Edit"
  ) as HTMLButtonElement;

  handlePopupEdit(popupField, editBtn);

  popupContainer.append(popupField, editBtn);

  return popupContainer;
}

function taskPopup(taskId: string) {
  document.body.firstChild?.appendChild(createPopupHTML(taskId));
}

export default taskPopup;

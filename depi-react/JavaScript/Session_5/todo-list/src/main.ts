import data from "./data";
import addTask from "./modules/addTask";
import "./style.css";
import screenController from "./ui/screenController";
import { deserializeData } from "./utilities/serialDeserial";

const localCheck = localStorage.getItem("data");

if (localCheck) {
  screenController(deserializeData(localCheck));
} else {
  //demo
  addTask({ name: "chores" });
  addTask({ name: "feat" });
  addTask({ name: "chores" });
  addTask({ name: "feat" });
  addTask({ name: "chores" });
  addTask({ name: "feat" });
  addTask({ name: "chores" });
  addTask({ name: "feat" });
  addTask({ name: "chores" });
  addTask({ name: "feat" });
  addTask({ name: "chores" });
  addTask({ name: "feat" });

  screenController(data);
}

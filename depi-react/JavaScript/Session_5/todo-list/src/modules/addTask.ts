import data from "../data";
import { TaskFactory } from "../factories/TaskFactory";
import { TaskData } from "../models/task";

function addTask(taskData: TaskData): void {
  const task = TaskFactory(taskData);

  data.push(task);
}

export default addTask;

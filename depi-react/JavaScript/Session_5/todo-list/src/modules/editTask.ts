import data from "../data";

function editTask(taskId: string, taskData: string) {
  data.forEach((task) => {
    if (task.getTaskId() === taskId) {
      task.changeTaskName(taskData);
    }
  });
}

export default editTask;

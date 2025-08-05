import data from "../data";

function removeTask(taskId: string): void {
  const taskToRemoveIndex = data.findIndex(
    (task) => task.getTaskId() === taskId
  );

  data.splice(taskToRemoveIndex, 1);
}

export default removeTask;

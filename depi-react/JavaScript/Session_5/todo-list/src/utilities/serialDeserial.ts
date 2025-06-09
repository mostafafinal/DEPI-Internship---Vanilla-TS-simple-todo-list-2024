import { TaskFactory } from "../factories/TaskFactory";
import { TaskData, TaskMethods } from "../models/task";
import centralData from "../data";

function serializeData(data: TaskMethods[]) {
  const serializedData: TaskData[] = [];

  data.forEach((obj) => {
    serializedData.push({ name: obj.getTaskName() });
  });

  localStorage.setItem("data", JSON.stringify(serializedData));
}

function deserializeData(data: string) {
  const deserializedData: TaskMethods[] = [];
  const parsedData: TaskData[] = JSON.parse(data);

  parsedData.forEach((obj) => {
    deserializedData.push(TaskFactory(obj));
    centralData.push(TaskFactory(obj));
  });
  console.log(centralData);

  return deserializedData;
}

export { serializeData, deserializeData };

import {v4 as uuidv4} from "uuid"
import type { TaskData, TaskMethods } from "../models/task";

function TaskFactory(taskData: TaskData): TaskMethods {
    const _id = uuidv4();

    const getTaskId = () => _id;
    const getTaskName = () => taskData.name;
    const changeTaskName = (newName: any) => {
        taskData.name = newName
    };
    
    return {
        getTaskId,
        getTaskName,
        changeTaskName
    }
}

export {TaskFactory}


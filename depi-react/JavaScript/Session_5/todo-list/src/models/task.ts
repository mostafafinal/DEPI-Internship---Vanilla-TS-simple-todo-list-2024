interface TaskData {
    name: string;
}

interface TaskMethods {
    getTaskId: () => string
    getTaskName: () => string
    changeTaskName: (newTaskName: string) => void
}

export type {TaskData, TaskMethods}
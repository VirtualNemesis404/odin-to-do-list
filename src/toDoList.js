import createTask from "./createTask.js";

export default function createToDoList(name){
    const listName = name;
    let toDoList = [];
    const id = crypto.randomUUID()

    const getName = () => listName;
    const getToDo = () => toDoList;
    const getId = () => id;

    const addTask = (title,description,dueDate,priority) =>{
        const task = createTask(title,description,dueDate,priority);
        toDoList.push(task);
    };

    return {getName,getToDo,getId,addTask}
};
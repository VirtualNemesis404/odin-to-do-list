import { format } from "date-fns";

function CreateTaskDOM(task,taskDiv){

    const taskHeader = document.createElement("div");
    taskHeader.className = "task-header";

    const priorityIndicator = document.createElement("div");
    priorityIndicator.className = "priority-indicator";
    taskHeader.append(priorityIndicator);

    const itemDiv = document.createElement("div");
    itemDiv.classList.add("item-container")
    taskHeader.append(itemDiv);

    const detailsDiv = document.createElement("div");
    detailsDiv.className = "task-details hidden";

    for (let item in task){
        if (item === "title" || item === "dueDate"){
            const taskItem = document.createElement("p");
            taskItem.textContent = task[item];
            if (item === "dueDate"){
                const date = new Date(task[item]);
                const formattedDate = format(date, "dd MMM yyyy");
                taskItem.textContent = formattedDate
            }
            itemDiv.append(taskItem);
        }
        else if (item === "description" || item === "priority") {
            const detail = document.createElement("p")
            detail.textContent = ` ${item}: ${task[item]}`;
            detailsDiv.append(detail);
        }
    }

    const editButton = createButton("Edit");
    editButton.classList.add("edit-task"); 
    taskHeader.append(editButton);

    const delButton = createButton("X");
    delButton.classList.add("delete-btn"); 
    delButton.classList.add("task");
    taskHeader.append(delButton);

    taskDiv.append(taskHeader,detailsDiv)

};

function CreateToDoDOM(todo,todoDiv){
    const taskList = todo.getToDo();

    taskList.forEach((task)=>{
        const taskDiv = document.createElement("div");
        taskDiv.className = `task ${task.priority}`;
        taskDiv.setAttribute("data-task-id",task.getId());
        taskDiv.setAttribute("data-project-id",todo.getId());
        CreateTaskDOM(task,taskDiv);

        todoDiv.append(taskDiv);
    })

       
};

function createButton(text){
    const button = document.createElement("button");
    button.textContent = text;
    button.className = "btn";
    return button
}

export default function Screen(){

    const container = document.querySelector("#container");

    const displayConsole = (message) => {
        console.log(message)
    }

    const displayDOM = (list) => {
        const buttonDiv = document.createElement("div");
        buttonDiv.className = "button-container";

        const btn1 = createButton("Add Project");
        btn1.setAttribute("command","show-modal");
        btn1.setAttribute("commandfor","add-project-dialog");
        buttonDiv.append(btn1);
        container.append(buttonDiv);

        if (list.length > 0){
            list.forEach((todo)=>{
                const todoDiv = document.createElement("div");
                todoDiv.className = "todo card";
                todoDiv.setAttribute("data-id",todo.getId());
    
                const todoHeader = document.createElement("div");
                todoHeader.classList.add("todo-header");
                todoHeader.textContent = todo.getName();

                const buttons = document.createElement("div")
                buttons.className = "button-container"

                const addButton = createButton("Add Task");
                addButton.classList.add("add-task")
                addButton.setAttribute("data-id",todo.getId());
    
                const delButton = createButton("Delete");
                delButton.classList.add("delete-btn");
                delButton.classList.add("project");

                buttons.append(addButton,delButton);
                todoHeader.append(buttons)
                
                todoDiv.append(todoHeader)
    
                CreateToDoDOM(todo,todoDiv);
    
                container.append(todoDiv);
            });
        }

    }

    const updateDOM = (list) =>{
        container.textContent = "";
        displayDOM(list)
    }

    return {displayConsole,displayDOM,updateDOM}
};
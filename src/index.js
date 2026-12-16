import createToDoList from "./toDoList.js"
import Screen from "./display.js"

function App(){
    let lists = [];

    const getLists = () => lists;

    const addToDo = (name) =>{
        const todo = createToDoList(name);
        lists.push(todo);
    };

    return {getLists,addToDo}

};

const screen = Screen()

const app = App()
let list = app.getLists()

if (list.length === 0){
    app.addToDo("Default")
}


let selectedProjectID;
let selectedTaskID;

function addProject(e){
    e.preventDefault();
    const name = e.target.form[0].value
    app.addToDo(name)
    screen.updateDOM(list)
}

function deleteProject(e){
    if (!e.target.classList.contains("delete-btn")){
        return
    }
    if (!e.target.classList.contains("project")){
        return
    }

    const projectDiv = e.target.closest(".todo")

    selectedProjectID = projectDiv.getAttribute("data-id")

    const index = list.findIndex((todo)=>todo.getId() === selectedProjectID)
    if (index !== -1){
        list.splice(index,1);
        screen.updateDOM(list)
    }
    
}

function deleteTask(e){

    if (!e.target.classList.contains("delete-btn") ){
        return
    }
    if (!e.target.classList.contains("task")){
        return
    }

    const taskDiv = e.target.parentNode.closest(".task")

    selectedProjectID =taskDiv.getAttribute("data-project-id")
    selectedTaskID = taskDiv.getAttribute("data-task-id")
    
    const project = list.find((todo)=>todo.getId() === selectedProjectID)

    if(project){
        const todo = project.getToDo()
        const taskIndex = todo.findIndex((task)=>task.getId() === selectedTaskID)
        
        if (taskIndex !== -1){
            todo.splice(taskIndex,1);
            screen.updateDOM(list)
        }
    }

}

function addTask(e){
    if (!e.target.classList.contains("add-task")){
        return
    }

    const dialog = document.querySelector("#add-task-dialog")
    dialog.showModal()

    selectedProjectID = e.target.dataset.id;

}

function add(e){

    e.preventDefault();
    const index = list.findIndex((todo)=>todo.getId() === selectedProjectID)
    const title = e.target[0].value;
    const description = e.target[1].value;
    const dueDate= e.target[2].value;
    const priority = e.target[3].value;
    
    if (index !== -1){
        list[index].addTask(title,description,dueDate,priority);
        screen.updateDOM(list)
    }

}

function expandTask(e){
    if (e.target.nodeName ==="BUTTON"){
        return
    }

    const element = e.target
    const task = element.closest(".task")

    if(!task){
        return
    }

    const details = task.querySelector(".task-details")

    if(details){
        details.classList.toggle('hidden');
    }  

}

function editTask(e){

    if (!e.target.classList.contains("edit-task")){
        return
    }

    const element = e.target
    const taskElement = element.closest(".task")

    selectedProjectID = taskElement.getAttribute("data-project-id")
    selectedTaskID = taskElement.getAttribute("data-task-id")

    const project = list.find((todo)=>todo.getId() === selectedProjectID)
    const task = project.getToDo().find((task)=>task.getId() === selectedTaskID)

    const editForm = document.querySelector("#edit-task-dialog > form")
    editForm.title.value = task.title
    editForm.description.value = task.description
    editForm.dueDate.value = task.dueDate
    editForm.priority.value = task.priority


    const dialog = document.querySelector("#edit-task-dialog")
    dialog.showModal()


}

function edit(e){
    e.preventDefault();
    const project = list.find((todo)=>todo.getId() === selectedProjectID)
    const task = project.getToDo().find((task)=>task.getId() === selectedTaskID)
    task.title = e.target[0].value;
    task.description = e.target[1].value;
    task.dueDate= e.target[2].value;
    task.priority = e.target[3].value;

    screen.updateDOM(list)

}

const add_project = document.querySelector(".add-project")
add_project.addEventListener("click",addProject)

const container = document.querySelector("#container")

container.addEventListener("click",addTask)
container.addEventListener("click",deleteProject)
container.addEventListener("click",deleteTask)
container.addEventListener("click",expandTask)
container.addEventListener("click",editTask)

const form = document.querySelector("#add-task-dialog > form")
form.addEventListener("submit",add)

const editForm = document.querySelector("#edit-task-dialog > form")
editForm.addEventListener("submit",edit)
screen.displayDOM(list)


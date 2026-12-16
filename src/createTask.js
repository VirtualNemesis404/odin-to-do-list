export default function createTask(title,description,dueDate,priority){
    const id = crypto.randomUUID()

    const getId = () => id;
    return {title,description,dueDate,priority,getId}
};

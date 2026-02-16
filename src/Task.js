class Task {
    constructor (title, priority){
        this.id = (Math.random()*10).toString(16).slice(2)
        this.title = title;
        this.completed = false;
    }
}

export default Task

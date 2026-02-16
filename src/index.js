import TaskManager from "./TaskManager.js";
import './styles/main.scss'


const tm = new TaskManager();


document.addEventListener('DOMContentLoaded', () => tm.taskLoader())

document.getElementById('task-form').addEventListener('submit', function (e) {
    e.preventDefault()

    const task = e.target
    let title = task.elements['title'].value

    tm.newTask(title);

    e.target.reset()
    tm.taskLoader();
})

document.querySelector('.task-box').addEventListener('click', function (e) {
    tm.removeTask(e)
})
document.querySelector('.task-box').addEventListener('change', function (e) {
    tm.markDone(e)
})




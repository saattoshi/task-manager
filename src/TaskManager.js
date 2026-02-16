import Task from "./Task.js"
import Storage from "./Storage.js"

class TaskManager {

    newTask(title) {
        const task = new Task (title)

        if (title === ''){

        }else{

            Storage.saveTask(task)
        }
    }

    removeTask(e) {
        if (e.target.matches('i')){
            const icon = e.target;
            icon.parentElement.remove()
            const id = icon.parentElement.querySelector('input').id;
            
            Storage.clearTask(id);
        }
    }

    markDone (e) {
        if (!e.target.matches('input[type="checkbox"]')) return

        const id = e.target.id
        const task = JSON.parse(localStorage.getItem(id))
        if (!task) return

        task.completed = e.target.checked;
        localStorage.setItem(id, JSON.stringify(task))
    }

    taskLoader() {
        document.querySelectorAll('.task-box').forEach(container => {
            container.innerHTML = ''
        })

        Object.keys(localStorage).forEach(key => {
            const task = JSON.parse(localStorage.getItem(key));

            const div = document.createElement('div');
            div.classList.add('task-card')
            div.innerHTML = `
                <input type="checkbox" name="completed-status" id="${task.id}" class="check-mark" ${task.completed ? 'checked' : ''}>                
                <h3 class="title" >${task.title}</h3>
                <i class="fa-solid fa-x remove"></i>
            `
            document.querySelector('.task-box').appendChild(div)
        });
    }
    
}

export default TaskManager
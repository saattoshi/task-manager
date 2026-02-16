class Storage {

    static saveTask (task) {
        localStorage.setItem(task.id, JSON.stringify(task))
    }

    static clearTask (id) {
        Object.keys(localStorage).forEach(key => {
            const task = JSON.parse(localStorage.getItem(key))

            if (task.id === id){
                localStorage.removeItem(key)
            }
        })
    }
}

export default Storage
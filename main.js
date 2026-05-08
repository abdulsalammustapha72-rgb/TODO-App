

const input = document.querySelector('.input')
const Addbtn = document.querySelector('.Add__btn')
const taskList = document.querySelector('.task__list')

const completedCount = document.querySelector('.completed-count')
const UncompletedCount = document.querySelector('.uncompleted-count')


//ADD TASK
Addbtn.addEventListener('click', () => {
    if (input.value.trim() === '') return
    
    createTask(input.value, false)

    input.value = ''

    saveTasks()
})
//CREATE TASK
const createTask = (taskText, checked) => {
    
    const task = document.createElement('div')
    task.classList.add('task')

    task.innerHTML = `
        <div class="task__left">
            <input type="checkbox" ${checked ? 'checked' : ''} />
            <p class="${checked ? 'completed' : ''}">${taskText}</p>
        </div>

        <button class="delete__btn">Delete</button>
    `
    const checkbox = task.querySelector('input')
    const text = task.querySelector('p')
    const deleteBtn = task.querySelector('.delete__btn')

    //CHECKBOX
    checkbox.addEventListener('change', () => {

        if (checked.checked) {
            task.classList.add('completed')
        } else {
            task.classList.remove('completed')
        }

        saveTasks()
        updateCounts()
    })

    // DELETE TASK
    deleteBtn.addEventListener('click', () => {
        task.remove()
        saveTasks()
        updateCounts()
    })

    taskList.appendChild(task)
    updateCounts()
}

//SAVE TASK
const saveTasks = () => {
    const tasks = []

    document.querySelectorAll('.task').forEach((task) => {
        tasks.push({
            text: task.querySelector('p').textContent,
            checked: task.querySelector('input').checked
        })
    })

    localStorage.setItem('tasks', JSON.stringify(tasks))
}

//LOAD TASK
const loadTasks = () => {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || []

    tasks.forEach(task => {
        createTask(task.text, task.checked)
    })
}

// UPDATE TASK
const updateCounts = () => {

    const allTasks = document.querySelectorAll('.task').length
    const completedTasks = document.querySelectorAll('.task input:checked').length

    completedCount.textContent = `Completed: ${completedTasks}`

    UncompletedCount.textContent =
    `Uncompleted: ${allTasks - completedTasks}`
  }


window.addEventListener('DOMContentLoaded', loadTasks)
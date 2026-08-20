document.addEventListener('DOMContentLoaded', () => {
const todoInput = document.getElementById("todo-input");
const addTaskButton = document.getElementById("add-task-btn");
const todoList = document.getElementById("todo-list");

//asking the DOM to take the array from local storage if available
let tasks = JSON.parse(localStorage.getItem("tasks")) || []

tasks.forEach(task => renderTask(task));

addTaskButton.addEventListener('click', () => {
    const taskText = todoInput.value.trim()
    if(taskText === "") return;

    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    }
        
    tasks.push(newTask)
    saveTasks();
    renderTask(newTask);
    todoInput.value = ""; //clear input
    console.log(tasks);
});

//function to bring the new tasks in the array and show them in the DOM
function renderTask(task){
   const li = document.createElement('li')
   li.setAttribute('data-id', task.id)
   if(task.completed) li.classList.add("completed")
   li.innerHTML = `
   <span> ${task.text}</span>
   <button> delete</button>
   `;
   li.addEventListener('click', (e) => {
    if(e.target.tagName === 'BUTTON') return
    task.completed = !task.completed //turns true to false, false to true
    li.classList.toggle('completed')
    saveTasks()
   })

   li.querySelector('button').addEventListener("click", (e) => {
    e.stopPropagation();//prevent toggle from firing

    tasks = tasks.filter(t => t.id !== task.id) //google this method
    li.remove()
    saveTasks();
   })

   todoList.appendChild(li);
}
//saving any changes to the local storage

function saveTasks(){
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

})
document.querySelector('#push').onclick = function() {
    let taskInput = document.querySelector('#newtask input');
    if (taskInput.value.length == 0) {
        alert("Please Enter a Task");
    } else {
        document.querySelector('#tasks').innerHTML += `
        <div class="task">
            <span id="taskname">
                ${taskInput.value}
            </span>
            <button class="delete"><i class="fa-regular fa-trash-can"></i></button>
        </div>
        `;

        // Delete task
        var current_tasks = document.querySelectorAll(".delete");
        for (var i = 0; i < current_tasks.length; i++) {
            current_tasks[i].onclick = function() {
                this.parentNode.remove();
            }
        }

        // Mark task as completed
        var tasks = document.querySelectorAll(".task");
        for (var i = 0; i < tasks.length; i++) {
            tasks[i].onclick = function() {
                this.classList.toggle('completed');
            }
        }

        // Clear input field
        taskInput.value = "";
    }
}

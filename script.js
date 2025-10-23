
(() => {
    const input = document.getElementById('taskInput');
    const list = document.getElementById('taskList');

    function createTaskElement(text, completed = false) {
        const li = document.createElement('li');
        if (completed) li.classList.add('completed');

        const span = document.createElement('span');
        span.textContent = text;
        span.style.flex = '1';
        span.addEventListener('click', () => {
            li.classList.toggle('completed');
            saveTasks();
        });

        const del = document.createElement('button');
        del.textContent = 'Delete';
        del.addEventListener('click', () => {
            li.remove();
            saveTasks();
        });

        li.appendChild(span);
        li.appendChild(del);
        return li;
    }

    function addTask() {
        const text = input.value.trim();
        if (!text) return;
        list.appendChild(createTaskElement(text));
        input.value = '';
        input.focus();
        saveTasks();
    }

    function saveTasks() {
        const tasks = Array.from(list.querySelectorAll('li')).map(li => ({
            text: li.querySelector('span').textContent,
            completed: li.classList.contains('completed')
        }));
        localStorage.setItem('todoTasks', JSON.stringify(tasks));
    }

    function loadTasks() {
        const tasks = JSON.parse(localStorage.getItem('todoTasks') || '[]');
        tasks.forEach(t => list.appendChild(createTaskElement(t.text, t.completed)));
    }


    window.addTask = addTask;

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') addTask();
    });

    loadTasks();
})();

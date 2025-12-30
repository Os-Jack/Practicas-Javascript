window, addEventListener("DOMContentLoaded", () => {
    const inputTask = document.getElementById('inputTask');
    const btnAdd = document.getElementById('btnAdd');
    const listEl = document.getElementById('list');
    const countEl = document.getElementById('count');
    const btnClearCompleted = document.getElementById('btnClearCompleted');
    const btnClearAll = document.getElementById('btnClearAll');

    // ----- 2) estado -----
    let tasks = []; // { id: number, text: string, completed: boolean }
    console.log("inicio", tasks);

    // ----- 3) localStorage key -----
    const STORAGE_KEY = 'mi_todo_app_v1';

    // ----- 4) util: guardar y cargar -----
    function saveTasks() {
        console.log("segundo", tasks);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }

    function loadTasks() {
        const raw = localStorage.getItem(STORAGE_KEY);

        if (!raw) return;
        try {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) tasks = parsed;
            console.log("tercero", tasks);
        } catch (e) {
            console.error('Error parseando localStorage', e);
        }
    }

    // ----- 5) renderizado -----
    function render() {
        // limpiar lista
        listEl.innerHTML = '';

        // crear nodos para cada tarea
        tasks.forEach(task => {
            const li = document.createElement('li');
            li.className = 'item' + (task.completed ? ' completed' : '');
            li.dataset.id = task.id; // guardamos id para identificar

            // checkbox (toggle)
            const chk = document.createElement('input');
            chk.type = 'checkbox';
            chk.checked = task.completed;
            chk.addEventListener('change', () => toggleTask(task.id));

            // texto (no usamos innerHTML por seguridad)
            const span = document.createElement('div');
            span.className = 'text';
            span.textContent = task.text;

            // acciones
            const actions = document.createElement('div');
            actions.className = 'actions';

            const btnDelete = document.createElement('button');
            btnDelete.textContent = 'Eliminar';
            btnDelete.className = 'del';
            btnDelete.addEventListener('click', () => deleteTask(task.id));

            // ensamblar
            li.appendChild(chk);
            li.appendChild(span);
            actions.appendChild(btnDelete);
            li.appendChild(actions);

            listEl.appendChild(li);
        });

        // actualizar contador (texto)
        const total = tasks.length;
        const completed = tasks.filter(t => t.completed).length;
        countEl.textContent = `${total} tarea${total !== 1 ? 's' : ''} · ${completed} completada${completed !== 1 ? 's' : ''}`;

        // guardar siempre al renderizar (sincronizar)
        saveTasks();
    }

    // ----- 6) operaciones sobre el estado -----
    function addTask(text) {
        const trimmed = text.trim();
        if (!trimmed) return; // no añadimos vacío
        const newTask = { id: Date.now(), text: trimmed, completed: false };
        tasks.unshift(newTask); // añadir arriba
        console.log("cuarto", tasks);
        render();
    }

    function toggleTask(id) {
        tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
        render();
    }

    function deleteTask(id) {
        tasks = tasks.filter(t => t.id !== id);
        render();
    }

    function clearCompleted() {
        tasks = tasks.filter(t => !t.completed);
        render();
    }

    function clearAll() {
        if (!confirm('¿Borrar todas las tareas?')) return;
        tasks = [];
        render();
    }

    // ----- 7) eventos de UI -----
    btnAdd.addEventListener('click', () => {
        addTask(inputTask.value);
        inputTask.value = '';
        inputTask.focus();
    });

    inputTask.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter') {
            addTask(inputTask.value);
            inputTask.value = '';
        }
    });

    btnClearCompleted.addEventListener('click', clearCompleted);
    btnClearAll.addEventListener('click', clearAll);

    // ----- 8) inicialización -----
    loadTasks();
    render();

})
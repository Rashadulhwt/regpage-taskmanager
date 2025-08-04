const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const taskCount = document.getElementById('taskCount');
const alertBox = document.getElementById('alertBox');

function showAlert(message, type = 'success') {
  alertBox.innerHTML = `
    <div class="alert alert-${type} alert-dismissible fade show" role="alert">
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>`;
}

function updateCount() {
  taskCount.textContent = taskList.children.length;
}

function createTaskElement(taskText) {
  const li = document.createElement('li');
  li.className = 'list-group-item d-flex justify-content-between align-items-center';

  const span = document.createElement('span');
  span.textContent = taskText;
  span.classList.add('task-text');
  span.style.cursor = 'pointer';

  span.addEventListener('click', () => {
    span.classList.toggle('completed');
  });

  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'btn btn-sm btn-danger';
  deleteBtn.textContent = 'Delete';

  deleteBtn.addEventListener('click', () => {
    li.remove();
    updateCount();
    showAlert('Task deleted successfully.', 'warning');
  });

  li.appendChild(span);
  li.appendChild(deleteBtn);

  return li;
}

addTaskBtn.addEventListener('click', () => {
  const taskText = taskInput.value.trim();
  if (taskText === '') {
    showAlert('Please enter a task.', 'danger');
    return;
  }

  const taskElement = createTaskElement(taskText);
  taskList.appendChild(taskElement);
  taskInput.value = '';
  updateCount();
  showAlert('Task added successfully.');
});

taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addTaskBtn.click();
  }
});

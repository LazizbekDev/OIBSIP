const STORAGE_KEY = 'taskflow-todos';

const form = document.getElementById('add-form');
const input = document.getElementById('task-input');
const pendingList = document.getElementById('pending-list');
const completedList = document.getElementById('completed-list');
const pendingCount = document.getElementById('pending-count');
const completedCount = document.getElementById('completed-count');
const pendingEmpty = document.getElementById('pending-empty');
const completedEmpty = document.getElementById('completed-empty');

let tasks = loadTasks();

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function createId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function formatTime(iso) {
  if (!iso) return '';
  const date = new Date(iso);
  return date.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function addTask(text) {
  const trimmed = text.trim();
  if (!trimmed) return;

  tasks.unshift({
    id: createId(),
    text: trimmed,
    completed: false,
    createdAt: new Date().toISOString(),
    completedAt: null,
  });

  saveTasks();
  render();
}

function toggleComplete(id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;

  task.completed = !task.completed;
  task.completedAt = task.completed ? new Date().toISOString() : null;
  saveTasks();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
  render();
}

function updateTaskText(id, newText) {
  const trimmed = newText.trim();
  if (!trimmed) return false;

  const task = tasks.find((t) => t.id === id);
  if (!task) return false;

  task.text = trimmed;
  saveTasks();
  return true;
}

function startEdit(li, task) {
  li.classList.add('task--editing');
  const body = li.querySelector('.task__body');
  const textEl = body.querySelector('.task__text');
  const actions = li.querySelector('.task__actions');

  const editInput = document.createElement('input');
  editInput.type = 'text';
  editInput.className = 'task__edit-input';
  editInput.value = task.text;
  editInput.maxLength = 120;

  textEl.replaceWith(editInput);
  editInput.focus();
  editInput.select();

  actions.innerHTML = `
    <button type="button" class="task__btn task__btn--save" data-action="save" title="Save">✓</button>
    <button type="button" class="task__btn task__btn--delete" data-action="cancel-edit" title="Cancel">✕</button>
  `;

  const finish = (save) => {
    if (save) {
      if (!updateTaskText(task.id, editInput.value)) return;
    }
    render();
  };

  editInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      finish(true);
    } else if (e.key === 'Escape') {
      finish(false);
    }
  });
}

function createTaskElement(task) {
  const li = document.createElement('li');
  li.className = `task${task.completed ? ' task--done' : ''}`;
  li.dataset.id = task.id;

  let meta = `Added ${formatTime(task.createdAt)}`;
  if (task.completed && task.completedAt) {
    meta += ` · Done ${formatTime(task.completedAt)}`;
  }

  const toggleLabel = task.completed ? 'Mark pending' : 'Mark complete';
  const toggleAction = task.completed ? 'undo' : 'complete';
  const toggleIcon = task.completed ? '↩' : '✓';
  const toggleClass = task.completed ? 'task__btn--undo' : 'task__btn--complete';

  li.innerHTML = `
    <div class="task__body">
      <p class="task__text"></p>
      <p class="task__meta">${meta}</p>
    </div>
    <div class="task__actions">
      <button type="button" class="task__btn ${toggleClass}" data-action="${toggleAction}" title="${toggleLabel}">${toggleIcon}</button>
      <button type="button" class="task__btn task__btn--edit" data-action="edit" title="Edit">✎</button>
      <button type="button" class="task__btn task__btn--delete" data-action="delete" title="Delete">🗑</button>
    </div>
  `;

  li.querySelector('.task__text').textContent = task.text;
  return li;
}

function render() {
  const pending = tasks.filter((t) => !t.completed);
  const completed = tasks.filter((t) => t.completed);

  pendingList.innerHTML = '';
  completedList.innerHTML = '';

  pending.forEach((task) => pendingList.appendChild(createTaskElement(task)));
  completed.forEach((task) => completedList.appendChild(createTaskElement(task)));

  pendingCount.textContent = `${pending.length} pending`;
  completedCount.textContent = `${completed.length} completed`;

  pendingEmpty.classList.toggle('visible', pending.length === 0);
  completedEmpty.classList.toggle('visible', completed.length === 0);
}

function handleListClick(e) {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;

  const li = btn.closest('.task');
  if (!li) return;

  const id = li.dataset.id;
  const action = btn.dataset.action;

  switch (action) {
    case 'complete':
    case 'undo':
      toggleComplete(id);
      break;
    case 'delete':
      deleteTask(id);
      break;
    case 'edit': {
      const task = tasks.find((t) => t.id === id);
      if (task) startEdit(li, task);
      break;
    }
    case 'save': {
      const editInput = li.querySelector('.task__edit-input');
      if (editInput && updateTaskText(id, editInput.value)) render();
      break;
    }
    case 'cancel-edit':
      render();
      break;
  }
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  addTask(input.value);
  input.value = '';
  input.focus();
});

pendingList.addEventListener('click', handleListClick);
completedList.addEventListener('click', handleListClick);

render();

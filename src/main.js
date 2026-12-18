import { nanoid } from 'nanoid';

const refs = {
  formEl: document.querySelector('.header-form'),
  list: document.querySelector('.tasks-list'),
  btn: document.querySelector('.theme-toggle-button'),
};

refs.formEl.addEventListener('submit', handleAddTask);
refs.list.addEventListener('click', handlerDeleteTask);
refs.btn.addEventListener('click', changeTheme);
document.addEventListener('DOMContentLoaded', initPage);

function handleAddTask(event) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const data = {
    id: nanoid(),
    title: formData.get('taskName').trim(),
    description: formData.get('taskDescription').trim(),
  };

  if (!data.title || !data.description) {
    alert('Fill in all fields');
    return;
  }

  renderTask(data);
  saveTask(data);
  event.currentTarget.reset();
}

function initPage() {
  const tasks = getTasks();
  renderList(tasks);

  if (getTheme() === 'theme-light') {
    document.body.classList.remove('theme-dark');
    document.body.classList.add('theme-light');
  }
}

function createMarkup({ title, description, id }) {
  return `<li class="task-list-item" data-id="${id}">
    <button class="task-list-item-btn">Delete</button>
    <h3>${title}</h3>
    <p>${description}</p>
  </li>`;
}

function renderList(arr) {
  refs.list.innerHTML = arr.map(createMarkup).join('');
}

function renderTask(task) {
  refs.list.insertAdjacentHTML('beforeend', createMarkup(task));
}

function handlerDeleteTask(event) {
  if (event.target.nodeName !== 'BUTTON') return;
  const item = event.target.closest('li');
  const id = item.dataset.id;
  deleteFromLSTask(id);
  item.remove();
}

function saveTask(obj) {
  const tasks = getTasks();
  tasks.push(obj);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function deleteFromLSTask(itemId) {
  const tasks = getTasks();
  const filteredTasks = tasks.filter(({ id }) => id !== itemId);
  localStorage.setItem('tasks', JSON.stringify(filteredTasks));
}

function getTasks() {
  const json = localStorage.getItem('tasks');
  const tasks = JSON.parse(json);
  return tasks ? tasks : [];
}

function changeTheme() {
  document.body.classList.toggle('theme-dark');
  document.body.classList.toggle('theme-light');

  const theme = document.body.classList.contains('theme-dark')
    ? 'theme-dark'
    : 'theme-light';
  saveTheme(theme);
}

function saveTheme(theme) {
  localStorage.setItem('theme', theme);
}

function getTheme() {
  return localStorage.getItem('theme');
}
// MENU
const menuBtn = document.getElementById('menu-btn');
const menuDropdown = document.getElementById('menu-dropdown');
const copilotTabBtn = document.getElementById('copilot-btn');
menuDropdown.classList.remove('open');
menuBtn.addEventListener('click', function(e) {
  e.stopPropagation();
  menuDropdown.classList.toggle('open');
});
document.body.addEventListener('click', function(){
  menuDropdown.classList.remove('open');
});
menuDropdown.addEventListener('click', e => e.stopPropagation());
copilotTabBtn.addEventListener('click', function(e){
  e.stopPropagation();
  window.open('https://copilot.microsoft.com/', '_blank');
});

// LOGIN DROPDOWN
const loginBtn = document.getElementById('login-btn');
const loginDropdown = document.getElementById('login-dropdown');
const loginMenuBtn = document.getElementById('login-btn-menu');
const signupMenuBtn = document.getElementById('signup-btn-menu');
loginDropdown.classList.remove('open');
loginBtn.addEventListener('click', function(e){
  e.stopPropagation();
  loginDropdown.classList.toggle('open');
});
loginDropdown.addEventListener('click', e => e.stopPropagation());
document.body.addEventListener('click', function(){
  loginDropdown.classList.remove('open');
});
// Show overlay pages for Login/SignUp
const loginPage = document.getElementById('login-page');
const signupPage = document.getElementById('signup-page');
function hideAllPages() {
  loginPage.classList.remove('active');
  signupPage.classList.remove('active');
}
loginMenuBtn.addEventListener('click', function(e){
  hideAllPages();
  loginDropdown.classList.remove('open');
  loginPage.classList.add('active');
});
signupMenuBtn.addEventListener('click', function(e){
  hideAllPages();
  loginDropdown.classList.remove('open');
  signupPage.classList.add('active');
});
document.getElementById('close-login').addEventListener('click', function() {
  loginPage.classList.remove('active');
});
document.getElementById('close-signup').addEventListener('click', function() {
  signupPage.classList.remove('active');
});
loginPage.addEventListener('click', function(e){
  if(e.target === loginPage) loginPage.classList.remove('active');
});
signupPage.addEventListener('click', function(e){
  if(e.target === signupPage) signupPage.classList.remove('active');
});
document.getElementById('login-page-form').addEventListener('submit', function(e){
  e.preventDefault(); alert('Logged in! (demo)'); loginPage.classList.remove('active');
});
document.getElementById('signup-page-form').addEventListener('submit', function(e){
  e.preventDefault(); alert('Signed up! (demo)'); signupPage.classList.remove('active');
});

// LANDING GET STARTED to APP and BACK
const getStartedBtn = document.getElementById('get-started-btn');
const landingContent = document.getElementById('landing-content');
const todoListContent = document.getElementById('todo-list-content');
const backBtn = document.getElementById('back-btn');
if (getStartedBtn) {
  getStartedBtn.addEventListener('click', function() {
    landingContent.style.display = 'none';
    todoListContent.style.display = 'block';
    backBtn.style.display = 'flex';
  });
}
if (backBtn) {
  backBtn.addEventListener('click', function() {
    todoListContent.style.display = 'none';
    landingContent.style.display = 'flex';
    backBtn.style.display = 'none';
  });
}
// TODO LIST LOGIC
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const clearCompletedBtn = document.getElementById('clear-completed');
let todos = JSON.parse(localStorage.getItem('todos-demo') || '[]');
renderTodos();
if (todoForm) todoForm.addEventListener('submit', function(e){
  e.preventDefault();
  const text = todoInput.value.trim();
  if (text){
    todos.push({ text, completed: false });
    todoInput.value = '';
    saveTodos();
    renderTodos();
  }
});
function renderTodos() {
  if (!todoList) return;
  todoList.innerHTML = '';
  todos.forEach((todo, idx) => {
    const li = document.createElement('li');
    if (todo.completed) li.classList.add('completed');
    li.innerHTML = `
      <span class="task-text">${todo.text}</span>
      <span class="todo-btns">
        <button title="Complete" onclick="completeTodo(${idx})">
          <span class="material-icons green">check_circle</span>
        </button>
        <button title="Delete" onclick="deleteTodo(${idx})">
          <span class="material-icons green">delete</span>
        </button>
      </span>
    `;
    todoList.appendChild(li);
  });
}
window.completeTodo = function(idx){
  todos[idx].completed = !todos[idx].completed;
  saveTodos();
  renderTodos();
};
window.deleteTodo = function(idx){
  todos.splice(idx,1);
  saveTodos();
  renderTodos();
};
if (clearCompletedBtn) clearCompletedBtn.addEventListener('click', function(){
  todos = todos.filter(todo=>!todo.completed);
  saveTodos();
  renderTodos();
});
function saveTodos() {
  localStorage.setItem('todos-demo', JSON.stringify(todos));
}
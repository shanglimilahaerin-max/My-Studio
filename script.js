const screens = [...document.querySelectorAll('.screen')];
const navItems = [...document.querySelectorAll('.nav-item')];

function showScreen(name) {
  screens.forEach(screen => screen.classList.toggle('active', screen.id === name));
  navItems.forEach(item => item.classList.toggle('selected', item.dataset.go === name));
}

document.querySelectorAll('[data-go]').forEach(button => {
  button.addEventListener('click', () => showScreen(button.dataset.go));
});
document.getElementById('start-recording').addEventListener('click', () => showScreen('recording'));
document.getElementById('new-project').addEventListener('click', () => showScreen('recording'));
document.getElementById('save-project').addEventListener('click', () => {
  alert('La función de guardar proyectos se implementará en la siguiente etapa.');
});

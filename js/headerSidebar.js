const botaoHamburguer = document.getElementById('hamburguer');
const sidebar = document.getElementById('sidebar');
const closeSidebar = document.getElementById('button_close_sidebar');

if (botaoHamburguer && sidebar) {
    botaoHamburguer.addEventListener('click', () => {
        sidebar.classList.add('show_sidebar');
    });
}

if (closeSidebar && sidebar) {
    closeSidebar.addEventListener('click', () => {
        sidebar.classList.remove('show_sidebar');
    });
}

// --- Auth Toggle Logic ---
const btnLogin = document.getElementById('btn-show-login');
const btnRegister = document.getElementById('btn-show-register');
const formLogin = document.getElementById('form-login');
const formRegister = document.getElementById('form-register');

btnLogin.addEventListener('click', () => {
    btnLogin.classList.add('active');
    btnRegister.classList.remove('active');
    formLogin.classList.remove('hidden-form');
    formLogin.classList.add('active-form');
    formRegister.classList.remove('active-form');
    formRegister.classList.add('hidden-form');
});

btnRegister.addEventListener('click', () => {
    btnRegister.classList.add('active');
    btnLogin.classList.remove('active');
    formRegister.classList.remove('hidden-form');
    formRegister.classList.add('active-form');
    formLogin.classList.remove('active-form');
    formLogin.classList.add('hidden-form');
});

// --- Mock Login Logic ---
function login() {
    // Hide Auth section
    document.getElementById('auth-section').classList.add('hidden-element');
    
    // Show Nav and Main Content
    document.getElementById('main-nav').classList.remove('hidden-element');
    document.getElementById('app-content').classList.remove('hidden-element');
}

// --- Navigation Logic ---
function navigateTo(sectionId) {
    // 1. Hide all pages
    const pages = document.querySelectorAll('.app-page');
    pages.forEach(page => {
        page.classList.remove('active-page');
    });

    // 2. Show the clicked page
    document.getElementById(sectionId).classList.add('active-page');
}
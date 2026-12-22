const menuBtn = document.querySelector('#menu-button');
const darkBtn = document.querySelector('#dark-button');
const navMenu = document.querySelector('#nav-menu');


const savedTheme = localStorage.getItem('theme'); 

if (savedTheme !== null) {
    document.documentElement.setAttribute('data-theme', savedTheme);
}

menuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

darkBtn.addEventListener('click', () => {
    const mode = document.documentElement.getAttribute('data-theme');
    if (mode === 'dark') {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light'); 
    }
    else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme','dark'); 
    }
});
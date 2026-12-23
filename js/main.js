const menuBtn = document.querySelector('#menu-button');
const darkBtn = document.querySelector('#dark-button');
const topBtn = document.querySelector('#top-button');
const navMenu = document.querySelector('#nav-menu');
const header = document.querySelector('header');
const savedTheme = localStorage.getItem('theme'); 
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        console.log('알림:', entry.target.id, entry.isIntersecting);   // ①
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('.fade').forEach((section) => {
    console.log('맡김:', section.id);                                   // ②
    observer.observe(section);
});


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

window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
        header.classList.add('scrolled');
    }
    else {
        header.classList.remove('scrolled');
    }
    if (window.scrollY > 140) {
        topBtn.classList.add('show');
    }
    else {
        topBtn.classList.remove('show');
    }
    
});

topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0});
});


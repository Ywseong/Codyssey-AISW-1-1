const menuBtn = document.querySelector('#menu-button');
const navMenu = document.querySelector('#nav-menu');
console.log(menuBtn,navMenu);

menuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});
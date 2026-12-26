const menuBtn = document.querySelector('#menu-button');
const darkBtn = document.querySelector('#dark-button');
const topBtn = document.querySelector('#top-button');

const navMenu = document.querySelector('#nav-menu');
const header = document.querySelector('header');

const form = document.querySelector('form');
const nameInput = document.querySelector('#name');
const nameError = document.querySelector('#name-error');
const emailInput = document.querySelector('#email');
const emailError = document.querySelector('#email-error');
const messageInput = document.querySelector('#message');
const messageError = document.querySelector('#message-error');
const submitSuccess = document.querySelector('#submit-success');

const savedTheme = localStorage.getItem('theme'); 

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('.fade').forEach((section) => {
    observer.observe(section);
});


if (savedTheme !== null) {
    document.documentElement.setAttribute('data-theme', savedTheme);
} else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.documentElement.setAttribute('data-theme', 'dark');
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
    if (window.scrollY > 300) {
        topBtn.classList.add('show');
    }
    else {
        topBtn.classList.remove('show');
    }
    
});

topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0});
});

form.addEventListener('submit', (e) => {
    e.preventDefault();
    let submitPass = true;
    if (nameInput.value === '') {
        nameError.textContent = '이름을 입력해주세요.';
        submitPass = false;
    } 
    if (emailInput.value === '') {
        emailError.textContent = '이메일을 입력하세요.';
        submitPass = false;
    } else if (!emailInput.value.includes('@')) {
        emailError.textContent = '특수문자 @를 포함시키세요';
        submitPass = false;
    }
    if (messageInput.value === '') {
        messageError.textContent = '메시지를 입력해주세요.';
        submitPass = false;
    }
    if (submitPass) {
        submitSuccess.textContent = '메시지가 전송되었습니다.';
    } else {
        submitSuccess.textContent = '';
    }
});

nameInput.addEventListener('input', ()=> {
    nameError.textContent = '';
});
emailInput.addEventListener('input', ()=> {
    emailError.textContent = '';
});
messageInput.addEventListener('input', ()=> {
    messageError.textContent = '';
});

const projectsContainer = document.querySelector('.projects-container');

let allRepos = [];

const renderProjects = (list) => {
    projectsContainer.innerHTML = '';
    list.forEach((repo) => {
        const {name, description, html_url} = repo;
        projectsContainer.innerHTML += `<article>
                                            <h3>${name}</h3>
                                            <p>${description||'없음'}</p>
                                            <a href="${html_url}">GitHub에서 보기</a>
                                        </article>`;
    });
};

const loadProjects = async () => {
    try {
        projectsContainer.innerHTML = `<article>
                                                <h3>불러오는 중...</h3>
                                        </article>`;

        const response = await fetch('https://api.github.com/users/Ywseong/repos');
        if(!response.ok) {
            throw new Error('요청 실패');
        } 

        projectsContainer.innerHTML = ``;
        
        const repos = await response.json();
        allRepos = repos;
        
        if (repos.length === 0) {
            projectsContainer.innerHTML = `<article>
                                                <h3>표시할 프로젝트가 없습니다</h3>
                                        </article>`;
            return;
        }
        renderProjects(repos);

    } catch (error) {
         projectsContainer.innerHTML = `<article>
                                                <h3>프로젝트를 불러올 수 없습니다.</h3>
                                                <button type="button" id="retry-button">다시 시도</button>
                                        </article>`;
        const retryBtn = document.querySelector("#retry-button");
        retryBtn.addEventListener('click', () => {
            loadProjects();
        });
    }
};

document.querySelectorAll('.filter-buttons button').forEach((button) => {
    button.addEventListener('click', () => {
        const language = button.dataset.language;
        if (language === 'all') {
            renderProjects(allRepos);
        } else {
            renderProjects(allRepos.filter(repo => repo.language === language));
        }   
    });
});

loadProjects();
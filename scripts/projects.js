// Функциональность для страницы проектов
document.addEventListener('DOMContentLoaded', function() {
    // Элементы DOM
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCategories = document.querySelectorAll('.projects-category');
    const projectCards = document.querySelectorAll('.project-card');
    const modal = document.getElementById('project-modal');
    const closeBtn = document.querySelector('.close');
    const projectDetailBtns = document.querySelectorAll('.project-details-btn');

    // Данные проектов для модального окна
    const projectsData = {
        'personal-website': {
            title: 'Личный сайт-портфолио',
            description: 'Современный адаптивный лендинг, разработанный с использованием чистого HTML, CSS и JavaScript. Сайт включает в себя анимированные элементы, плавные переходы и полностью адаптивный дизайн для всех устройств.',
            technologies: ['HTML5', 'CSS3', 'JavaScript', 'Flexbox', 'Grid'],
            liveLink: '#',
            codeLink: '#'
        },
        'corporate-site': {
            title: 'Корпоративный сайт',
            description: 'Многостраничный веб-сайт для компании с использованием Bootstrap 5. Включает главную страницу, страницу услуг, портфолио и контакты. Полностью адаптивный дизайн с мобильным меню.',
            technologies: ['Bootstrap 5', 'HTML', 'CSS', 'JavaScript'],
            liveLink: '#',
            codeLink: '#'
        }
    };

    // Функция фильтрации проектов
    function filterProjects(filter) {
        // Обновляем активную кнопку
        filterButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-filter') === filter) {
                btn.classList.add('active');
            }
        });

        // Показываем/скрываем категории
        projectCategories.forEach(category => {
            category.classList.remove('active');
            if (category.id === `${filter}-projects` || filter === 'all') {
                category.classList.add('active');
            }
        });

        // Для фильтра "Все" показываем все проекты
        if (filter === 'all') {
            document.getElementById('all-projects').classList.add('active');
        }
    }

    // Обработчики для кнопок фильтрации
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filterValue = this.getAttribute('data-filter');
            filterProjects(filterValue);
        });
    });

    // Функция открытия модального окна
    function openModal(projectId) {
        const project = projectsData[projectId];
        if (!project) return;

        document.getElementById('modal-title').textContent = project.title;
        document.getElementById('modal-description').textContent = project.description;
        
        // Очищаем и добавляем технологические теги
        const techTagsContainer = document.getElementById('modal-tech-tags');
        techTagsContainer.innerHTML = '';
        project.technologies.forEach(tech => {
            const tag = document.createElement('span');
            tag.className = 'tech-tag';
            tag.textContent = tech;
            techTagsContainer.appendChild(tag);
        });

        // Обновляем ссылки
        document.getElementById('modal-live-link').href = project.liveLink;
        document.getElementById('modal-code-link').href = project.codeLink;

        modal.style.display = 'block';
    }

    // Обработчики для кнопок "Подробнее"
    projectDetailBtns.forEach((btn, index) => {
        btn.addEventListener('click', function() {
            const projectCard = this.closest('.project-card');
            const projectTitle = projectCard.querySelector('h3').textContent;
            
            // Определяем ID проекта на основе заголовка
            let projectId;
            if (projectTitle.includes('портфолио')) {
                projectId = 'personal-website';
            } else if (projectTitle.includes('Корпоративный')) {
                projectId = 'corporate-site';
            }
            
            if (projectId) {
                openModal(projectId);
            }
        });
    });

    // Закрытие модального окна
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });

    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Закрытие по ESC
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            modal.style.display = 'none';
        }
    });

    // Инициализация - показываем все проекты
    filterProjects('all');
});
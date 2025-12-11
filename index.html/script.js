// Функция для открытия и закрытия мобильного меню
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const menuIcon = document.getElementById('mobileMenuBtn').querySelector('i');
    
    if (mobileMenu.classList.contains('active')) {
        // Закрываем меню
        mobileMenu.classList.remove('active');
        menuIcon.classList.remove('fa-times');
        menuIcon.classList.add('fa-bars');
    } else {
        // Открываем меню
        mobileMenu.classList.add('active');
        menuIcon.classList.remove('fa-bars');
        menuIcon.classList.add('fa-times');
    }
}

// Функция для плавной прокрутки к верху страницы
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Функция для показа/скрытия кнопки "Наверх"
function toggleScrollToTopButton() {
    const scrollToTopBtn = document.getElementById('scrollToTopBtn');
    
    // Если прокрутили больше 300px от верха
    if (window.scrollY > 300) {
        scrollToTopBtn.classList.add('show');
    } else {
        scrollToTopBtn.classList.remove('show');
    }
}

// Функция для плавной прокрутки к элементу
function scrollToElement(elementId) {
    const element = document.querySelector(elementId);
    if (element) {
        window.scrollTo({
            top: element.offsetTop - 80,
            behavior: 'smooth'
        });
    }
}

// Обработка формы обратной связи
function handleFormSubmit(event) {
    event.preventDefault(); // Отменяем отправку формы
    
    // Получаем значения полей
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Проверяем, заполнены ли все поля
    if (name === '' || email === '' || message === '') {
        alert('Пожалуйста, заполните все поля формы!');
        return;
    }
    
    // Проверяем email на наличие @
    if (!email.includes('@')) {
        alert('Пожалуйста, введите корректный email адрес!');
        return;
    }
    
    // Меняем текст кнопки на время "отправки"
    const submitButton = event.target.querySelector('button');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Отправка...';
    submitButton.disabled = true;
    
    // Имитируем отправку формы (через 2 секунды)
    setTimeout(function() {
        // Показываем сообщение об успехе
        alert('Спасибо, ' + name + '! Ваше сообщение отправлено.\nМы ответим вам на email: ' + email);
        
        // Очищаем форму
        event.target.reset();
        
        // Возвращаем кнопку в исходное состояние
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }, 2000);
}

// Функция для анимации карточек при прокрутке
function animateCardsOnScroll() {
    const cards = document.querySelectorAll('.destination-card');
    const windowHeight = window.innerHeight;
    
    cards.forEach(function(card) {
        const cardPosition = card.getBoundingClientRect().top;
        
        // Если карточка видна в окне браузера
        if (cardPosition < windowHeight - 100) {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }
    });
}

// Функция для изменения стиля шапки при прокрутке
function updateHeaderOnScroll() {
    const header = document.querySelector('header');
    
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
    }
}

// Функция для настройки начальных стилей карточек
function setupCardAnimation() {
    const cards = document.querySelectorAll('.destination-card');
    
    cards.forEach(function(card) {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s, transform 0.5s';
    });
}

// Функция для обновления года в подвале
function updateFooterYear() {
    const currentYear = new Date().getFullYear();
    const yearElement = document.querySelector('.footer-bottom p');
    
    if (yearElement) {
        // Заменяем 2023 на текущий год
        yearElement.innerHTML = yearElement.innerHTML.replace('2023', currentYear);
    }
}

// ========== НАСТРОЙКА СОБЫТИЙ ==========

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    console.log('Сайт загружен!');
    
    // Настраиваем анимацию карточек
    setupCardAnimation();
    
    // Проверяем видимость карточек сразу
    animateCardsOnScroll();
    
    // Обновляем год в подвале
    updateFooterYear();
    
    // Проверяем, нужно ли показывать кнопку "Наверх"
    toggleScrollToTopButton();
    
    // Назначаем обработчик для кнопки меню
    document.getElementById('mobileMenuBtn').addEventListener('click', toggleMobileMenu);
    
    // Назначаем обработчик для кнопки "Наверх"
    document.getElementById('scrollToTopBtn').addEventListener('click', scrollToTop);
    
    // Назначаем обработчик для формы
    document.getElementById('feedbackForm').addEventListener('submit', handleFormSubmit);
    
    // Закрываем мобильное меню при клике на ссылку
    const menuLinks = document.querySelectorAll('.mobile-menu a');
    menuLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            const mobileMenu = document.getElementById('mobileMenu');
            const menuIcon = document.getElementById('mobileMenuBtn').querySelector('i');
            
            mobileMenu.classList.remove('active');
            menuIcon.classList.remove('fa-times');
            menuIcon.classList.add('fa-bars');
            
            // Прокручиваем к нужному разделу
            const targetId = this.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                scrollToElement(targetId);
            }
        });
    });
    
    // Назначаем плавную прокрутку для всех ссылок навигации
    const navLinks = document.querySelectorAll('nav a, .footer-links a');
    navLinks.forEach(function(link) {
        link.addEventListener('click', function(event) {
            // Проверяем, ведет ли ссылка на якорь (#)
            if (this.getAttribute('href').startsWith('#')) {
                event.preventDefault(); // Отменяем стандартное поведение
                scrollToElement(this.getAttribute('href'));
            }
        });
    });
});

// Назначаем обработчики прокрутки окна
window.addEventListener('scroll', function() {
    animateCardsOnScroll();
    updateHeaderOnScroll();
    toggleScrollToTopButton();
});

// Назначаем обработчик изменения размера окна
window.addEventListener('resize', animateCardsOnScroll);
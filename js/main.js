document.addEventListener('DOMContentLoaded', () => {
    // ===== 1. БАННЕР COOKIE =====
    const isCookieAccepted = localStorage.getItem('cookieAccepted');
    if (!isCookieAccepted) {
        const bannerHTML = `
            <div class="cookie-banner" id="cookieBanner">
                <div class="cookie-text">
                    <p>Мы используем файлы cookie, чтобы улучшить работу сайта и сделать его удобнее для вас. Продолжая пользоваться сайтом, вы соглашаетесь с <a href="privacy.html" target="_blank">политикой обработки персональных данных</a>.</p>
                </div>
                <div class="cookie-actions">
                    <button class="cta-button" id="acceptCookies">Принять и закрыть</button>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', bannerHTML);
        
        document.getElementById('acceptCookies').addEventListener('click', () => {
            localStorage.setItem('cookieAccepted', 'true');
            const banner = document.getElementById('cookieBanner');
            banner.classList.add('hide');
            setTimeout(() => banner.remove(), 300);
        });
    }

    // ===== 2. МОБИЛЬНОЕ МЕНЮ (БУРГЕР) =====
    const burgerMenu = document.getElementById('burgerMenu');
    const navLinks = document.getElementById('navLinks');

    if (burgerMenu && navLinks) {
        burgerMenu.addEventListener('click', () => {
            // Переключаем класс active у кнопки и у меню
            burgerMenu.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Закрываем меню при клике на любую ссылку
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                burgerMenu.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }
});
document.addEventListener('DOMContentLoaded', () => {
    
    // ===== 1. БАННЕР COOKIE =====
    const isCookieAccepted = localStorage.getItem('cookieAccepted');
    if (!isCookieAccepted) {
        const bannerHTML = `
            <div class="cookie-banner" id="cookieBanner">
                <div class="cookie-text">
                    <p>Мы используем файлы cookie, чтобы улучшить работу сайта. Продолжая пользоваться сайтом, вы соглашаетесь с <a href="privacy.html" target="_blank">политикой обработки персональных данных</a>.</p>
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
            burgerMenu.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                burgerMenu.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // ===== 3. АНИМАЦИЯ ПОЯВЛЕНИЯ ЭЛЕМЕНТОВ =====
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.bento-item, .product-card, .contact-form').forEach(el => {
        el.style.opacity = '0'; 
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
});
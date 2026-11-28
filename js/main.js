// js/main.js
document.addEventListener('DOMContentLoaded', () => {
    // Проверяем, принял ли пользователь куки
    const isCookieAccepted = localStorage.getItem('cookieAccepted');

    if (!isCookieAccepted) {
        // HTML-структура баннера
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

        // Вставляем баннер в конец body
        document.body.insertAdjacentHTML('beforeend', bannerHTML);

        // Обработчик нажатия на кнопку
        document.getElementById('acceptCookies').addEventListener('click', () => {
            // Сохраняем согласие в localStorage
            localStorage.setItem('cookieAccepted', 'true');
            
            // Плавно скрываем баннер
            const banner = document.getElementById('cookieBanner');
            banner.classList.add('hide');
            
            // Удаляем элемент из DOM через 300мс (после анимации)
            setTimeout(() => {
                banner.remove();
            }, 300);
        });
    }
});
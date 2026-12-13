const DARK_CLASS = 'dark';

function applyTheme(isDark) {
    document.body.classList.toggle(DARK_CLASS, isDark);
}

function toggleDarkMode() {
    const isDark = !document.body.classList.contains(DARK_CLASS);
    applyTheme(isDark);
    setCookie('theme', isDark ? 'dark' : 'light', 365);
}

function getCookie(name) {
    const v = document.cookie.match('(^|;) ?' + name + '=([^;]*)(;|$)');
    return v ? v[2] : null;
}

function setCookie(name, value, days) {
    const d = new Date();
    d.setTime(d.getTime() + 24 * 60 * 60 * 1000 * days);
    document.cookie = name + '=' + value + ';path=/;SameSite=Lax;expires=' + d.toUTCString();
}

const theme = getCookie('theme');
const userPrefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

if (theme === 'dark' || (theme === null && userPrefersDark)) {
    document.querySelector('#dark-mode-toggle').checked = true;
    applyTheme(true);
}
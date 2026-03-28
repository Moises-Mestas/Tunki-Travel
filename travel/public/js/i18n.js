function applyTranslations(lang) {
  const t = translations[lang];
  
document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) el.textContent = t[key];
  });

  document.querySelectorAll('[data-fancy-text]').forEach(el => {
    try {
      const config = JSON.parse(el.getAttribute('data-fancy-text'));

      if (t['fancy_mountain'] && t['fancy_nature'] && t['fancy_independent']) {
        config.string = [t['fancy_mountain'], t['fancy_nature'], t['fancy_independent']];
        el.setAttribute('data-fancy-text', JSON.stringify(config));

      }
    } catch (e) { console.error("Error parseando fancy-text", e); }
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (t[key]) el.placeholder = t[key];
  });

  document.querySelectorAll('[data-i18n-alt]').forEach(el => {
    const key = el.getAttribute('data-i18n-alt');
    if (t[key]) el.alt = t[key];
  });
}

function initI18n() {
  const lang = localStorage.getItem('lang') || 'es';
  applyTranslations(lang);
  updateLangButton(lang);
}

function switchLang() {
  const current = localStorage.getItem('lang') || 'es';
  const next = current === 'es' ? 'en' : 'es';
  localStorage.setItem('lang', next);
  applyTranslations(next);
  updateLangButton(next);
}

function updateLangButton(lang) {
  const btn = document.getElementById('lang-toggle');
  if (btn) btn.textContent = lang === 'es' ? 'EN' : 'ES';
}

document.addEventListener('DOMContentLoaded', initI18n);

window.switchLang = switchLang;
window.applyTranslations = applyTranslations;
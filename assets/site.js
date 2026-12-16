// Only the copyright follows the current year. Policy dates are fixed.
const berlinYear = new Intl.DateTimeFormat('en', { timeZone: 'Europe/Berlin', year: 'numeric' });
function updateYear() {
  document.getElementById('copyright-year').textContent = berlinYear.format(new Date());
}

// All translations stay readable without JavaScript. Existing section links
// such as panel-privacy.html#deletion-en select their article as well.
function showTranslation() {
  const target = document.getElementById(location.hash.slice(1));
  const selected = target?.closest('article') || document.getElementById('en');
  const lang = selected.lang;
  document.documentElement.lang = lang;
  for (const article of document.querySelectorAll('article')) article.hidden = article !== selected;
  for (const link of document.querySelectorAll('.languages a')) {
    if (link.lang === lang) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
  for (const link of document.querySelectorAll('.services a, .logo')) link.hash = lang;
  const heading = selected.querySelector('h1').textContent;
  const product = selected.querySelector('.kicker').textContent;
  const name = product.split(' · ')[0];
  document.title = heading.includes(name) ? heading : heading + ' · ' + product;
  if (target && target !== selected) target.scrollIntoView();
  else if (target) window.scrollTo(0, 0);
}

showTranslation();
updateYear();
window.addEventListener('hashchange', showTranslation);
window.addEventListener('pageshow', updateYear);
document.addEventListener('visibilitychange', updateYear);

// Refresh an open tab on the hour, including midnight in Berlin.
const hour = 3600000;
setTimeout(() => {
  updateYear();
  setInterval(updateYear, hour);
}, hour - Date.now() % hour);

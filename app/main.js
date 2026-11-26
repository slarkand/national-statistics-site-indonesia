// Indonesia by the Numbers — router (hash routing, no framework).
import { viewHome, viewPopulation, viewEconomy, viewProvinces, viewProvince, viewAbout } from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('[data-nav]')];

function setActiveNav(section) {
  navLinks.forEach((a) => a.classList.toggle('active', a.dataset.nav === section));
}

function route() {
  const raw = (location.hash || '#/').replace(/^#/, '');
  const parts = raw.split('/').filter(Boolean);
  const section = parts[0] || '';
  let view;
  let nav = 'home';
  if (section === '') { view = viewHome(); nav = 'home'; }
  else if (section === 'population') { view = viewPopulation(); nav = 'population'; }
  else if (section === 'economy') { view = viewEconomy(); nav = 'economy'; }
  else if (section === 'provinces') { view = viewProvinces(); nav = 'provinces'; }
  else if (section === 'province') { view = viewProvince(parts[1] || ''); nav = 'provinces'; }
  else if (section === 'about') { view = viewAbout(); nav = 'about'; }
  else {
    view = {
      html: `<div class="page-head"><h2>Page not found</h2><p>That address does not exist here. <a href="#/">Back to the home dashboard</a>.</p></div>`,
      mount() {},
    };
  }
  app.innerHTML = view.html;
  setActiveNav(nav);
  // Charts need the DOM in place and a layout pass before measuring widths.
  requestAnimationFrame(() => {
    try { view.mount(); } catch (err) { console.error('chart error', err); }
  });
  window.scrollTo(0, 0);
  document.title = 'Indonesia by the Numbers — National Statistics';
}

window.addEventListener('hashchange', route);
route();

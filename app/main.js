// Router hash + bootstrap "Ruang Anggaran".
// Rute: #/dashboard (awal), #/pelacak, #/perencana, #/tujuan.

import { renderDashboard, renderGoals, renderPlanner, renderTracker } from './views.js';

const ROUTES = {
  '/dashboard': { render: renderDashboard, label: 'Dasbor' },
  '/pelacak': { render: renderTracker, label: 'Pelacak' },
  '/perencana': { render: renderPlanner, label: 'Perencana' },
  '/tujuan': { render: renderGoals, label: 'Tujuan' },
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, '') || '/dashboard';
  return ROUTES[hash] ? hash : '/dashboard';
}

function render() {
  const route = currentRoute();
  const root = document.getElementById('view');
  ROUTES[route].render(root);
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + route);
    if (a.getAttribute('href') === '#' + route) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
document.addEventListener('DOMContentLoaded', render);

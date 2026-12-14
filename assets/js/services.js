import { MENU_ITEMS, SERVICES } from './config.js';
import { dishCard, serviceCard } from './cards.js';

/* Services & Menu page: service cards + featured menu */
const svcGrid = document.getElementById('services-grid');
if (svcGrid) svcGrid.innerHTML = SERVICES.map((s, i) => serviceCard(s, i)).join('');

const menuGrid = document.getElementById('menu-grid');
if (menuGrid) menuGrid.innerHTML = MENU_ITEMS.map(dishCard).join('');

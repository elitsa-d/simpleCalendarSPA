import { showView } from './utils.js';
import { showMonthsView } from './months.js'

const section = document.getElementById('years');

export function showYearsView() {
    showView(section);
    activateView();
}

function activateView() {
    const yearsBtnCollection = section.querySelectorAll('.day');
    yearsBtnCollection.forEach(btn => btn.addEventListener('click', showMonthsView));
}
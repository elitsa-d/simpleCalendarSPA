import { showView, navigate } from './utils.js';
import { showDaysView } from './days.js'

export function showMonthsView() {
    const year = this.querySelector('.date').innerText;
    const id = `year-${year}`;
    const section = document.getElementById(id);
    showView(section);
    activateView(section, year);
}

function activateView(section, year) {
    const monthsBtnCollection = section.querySelectorAll('.day');
    monthsBtnCollection.forEach(month => month.addEventListener('click', e => navigate(e, showDaysView.bind(month, year))));
}
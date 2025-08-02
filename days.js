import { showView } from './utils.js';

const months = {
    'Jan': 1,
    'Feb': 2,
    'Mar': 3,
    'Apr': 4,
    'May': 5,
    'Jun': 6,
    'Jul': 7,
    'Aug': 8,
    'Sept': 9,
    'Oct': 10,
    'Nov': 11,
    'Dec': 12
}

export function showDaysView(year) {
    const month = this.querySelector('.date').innerText;
    const id = `month-${year}-${months[month]}`;
    const section = document.getElementById(id);
    showView(section);
}
const main = document.querySelector('main');

export function showView(view) {
    main.replaceChildren(view);
}

export function navigate(event, callback) {
    event.preventDefault();
    callback();
}
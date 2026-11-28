const views = new Map(
    Array.from(document.querySelectorAll('.preview-view'), (view) => [view.id, view])
);
const siteTitle = document.title;
const menu = document.querySelector('#main-navigation');
const menuButton = document.querySelector('#mobile-menu-toggle');
const menuLinks = menu.querySelectorAll('a');
const mobileViewport = window.matchMedia('(max-width: 768px)');
const category = document.querySelector('#filter-category');
const articleCards = document.querySelectorAll('.manset-articles [data-category]');

function setMenuOpen(open) {
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.classList.toggle('active', open);
    menu.classList.toggle('mobile-menu-open', open);
    document.body.classList.toggle('menu-open', open);
    menu.inert = mobileViewport.matches && !open;
}

function showView(moveFocus) {
    const requestedId = window.location.hash.slice(1);
    const current = views.get(requestedId) ?? views.get('basyazi');

    for (const view of views.values()) {
        view.hidden = view !== current;
    }

    for (const link of menuLinks) {
        const active = link.hash === '#' + (current.dataset.parent ?? current.id);
        link.toggleAttribute('aria-current', active);
        if (active) link.setAttribute('aria-current', current.dataset.parent ? 'location' : 'page');
        link.parentElement.classList.toggle('current-menu-item', active);
    }

    const title = current.querySelector('.post-title')?.textContent ?? current.getAttribute('aria-label');
    document.title = current.id === 'basyazi' ? siteTitle : title + ' | ' + siteTitle;
    setMenuOpen(false);
    if (moveFocus) current.focus({ preventScroll: true });
    window.scrollTo(0, 0);
}

document.body.classList.add('preview-enhanced');
menuButton.hidden = false;
document.querySelector('#article-filters').hidden = false;
showView(false);

window.addEventListener('hashchange', () => showView(true));
mobileViewport.addEventListener('change', () => setMenuOpen(false));
menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    setMenuOpen(open);
    if (open) menuLinks[0].focus();
});
menu.addEventListener('click', (event) => {
    if (event.target.closest('a')?.hash === window.location.hash && mobileViewport.matches) {
        setMenuOpen(false);
        menuButton.focus();
    }
});
document.addEventListener('click', (event) => {
    if (menuButton.getAttribute('aria-expanded') === 'true' && !menu.contains(event.target) && !menuButton.contains(event.target)) {
        setMenuOpen(false);
    }
});
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        menuButton.focus();
    }
});

category.addEventListener('change', () => {
    for (const article of articleCards) {
        article.hidden = category.value !== '' && article.dataset.category !== category.value;
    }
});

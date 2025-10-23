const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.panel');
const btn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');
const logo = document.getElementById('logo');

// adding event listener on hamburger button
btn.addEventListener('click', navToggle);

tabs.forEach((tab) => tab.addEventListener('click', onTabClick));

function onTabClick(e) {
    // Remove all active tabs make them deactivate (simply removing borders)
    tabs.forEach(tab => {
        tab.children[0].classList.remove('border-b-4', 'border-softRed',)
    })

    // Hide all tabs content
    panels.forEach(panel => panel.classList.add('hidden'));

    // Activate a new tab and panel associated with it
    e.target.classList.add('border-b-4', 'border-softRed');
    const classString = e.target.getAttribute('data-target');
    document.getElementById('panels')
        .getElementsByClassName(classString)[0].classList.remove('hidden')

}

function navToggle() {
    btn.classList.toggle('open');
    menu.classList.toggle('flex');
    menu.classList.toggle('hidden');

    if (menu.classList.contains('flex')) {
        logo.setAttribute('src', './images/logo-bookmark-footer.svg')
    } else {
        logo.setAttribute('src', './images/logo-bookmark.svg')
    }
}
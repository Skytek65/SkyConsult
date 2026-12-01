const tour = document.querySelector('.feature-tour');
const links = Array.from(tour.querySelectorAll('.tour-nav a'));
const panels = links.map(link => document.getElementById(link.hash.slice(1)));
const tabList = tour.querySelector('.tour-nav');
tabList.setAttribute('role', 'tablist');
tabList.setAttribute('aria-label', 'App tour');

links.forEach((link, index) => {
  link.id = 'tour-tab-' + panels[index].id;
  link.setAttribute('role', 'tab');
  link.setAttribute('aria-controls', panels[index].id);
  panels[index].setAttribute('role', 'tabpanel');
  panels[index].setAttribute('aria-labelledby', link.id);
  panels[index].tabIndex = 0;

  link.addEventListener('click', event => {
    event.preventDefault();
    selectScreen(index);
  });
  link.addEventListener('keydown', event => {
    if (event.key === ' ') {
      event.preventDefault();
      selectScreen(index);
      return;
    }
    const destinations = {
      ArrowLeft: (index + links.length - 1) % links.length,
      ArrowRight: (index + 1) % links.length,
      Home: 0,
      End: links.length - 1
    };
    const next = destinations[event.key];
    if (typeof next !== 'number') return;
    event.preventDefault();
    selectScreen(next);
    links[next].focus();
  });
});

function selectScreen(selected) {
  links.forEach((link, index) => {
    const active = index === selected;
    link.setAttribute('aria-selected', String(active));
    link.tabIndex = active ? 0 : -1;
    panels[index].hidden = !active;
  });
}

function selectLinkedScreen() {
  const index = links.findIndex(link => link.hash === location.hash);
  if (index >= 0) selectScreen(index);
}

selectScreen(0);
selectLinkedScreen();
window.addEventListener('hashchange', selectLinkedScreen);

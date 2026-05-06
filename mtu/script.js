document.addEventListener('click', function (event) {
  const toggle = event.target.closest('[data-toggle]');
  if (toggle) {
    event.preventDefault();
    const id = toggle.getAttribute('data-toggle');
    const menu = document.getElementById(id);
    if (menu) {
      menu.classList.toggle('show');
    }
  }
  const closeTour = event.target.closest('[data-action="close-tour"]');
  if (closeTour) {
    const tourCard = document.getElementById('tourCard');
    if (tourCard) tourCard.style.display = 'none';
  }
});

window.addEventListener('click', function (event) {
  if (!event.target.closest('.dropdown')) {
    document.querySelectorAll('.dropdown-menu').forEach(function (menu) {
      menu.classList.remove('show');
    });
  }
});

const searchInput = document.getElementById('courseSearch');
if (searchInput) {
  searchInput.addEventListener('input', function () {
    const query = searchInput.value.toLowerCase();
    document.querySelectorAll('.course-card').forEach(function (card) {
      const title = card.getAttribute('data-title').toLowerCase();
      card.style.display = title.includes(query) ? 'grid' : 'none';
    });
  });
}

const viewMenu = document.getElementById('view-dropdown');
if (viewMenu) {
  viewMenu.addEventListener('click', function (event) {
    const item = event.target.closest('[data-view]');
    if (!item) return;
    const view = item.getAttribute('data-view');
    const cards = document.getElementById('courseGrid');
    if (!cards) return;
    cards.classList.toggle('list-view', view === 'list');
    cards.classList.toggle('summary-view', view === 'summary');
  });
}

// DH Tech Iluminação — interações do site

document.addEventListener('DOMContentLoaded', function () {
  // Menu mobile
  var toggle = document.querySelector('.menu-toggle');
  var navMobile = document.querySelector('.nav-mobile');
  if (toggle && navMobile) {
    toggle.addEventListener('click', function () {
      var isOpen = navMobile.classList.toggle('open');
      toggle.innerHTML = isOpen ? ICON_CLOSE : ICON_MENU;
      toggle.setAttribute('aria-expanded', isOpen);
    });
    navMobile.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        navMobile.classList.remove('open');
        toggle.innerHTML = ICON_MENU;
      });
    });
  }

  // Ano dinâmico no rodapé
  document.querySelectorAll('.current-year').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Filtro de categorias no catálogo
  var filterBtns = document.querySelectorAll('.filter-btn');
  var productCards = document.querySelectorAll('[data-categoria]');
  var resultsCount = document.querySelector('.results-count');

  function applyFilter(cat) {
    var visible = 0;
    productCards.forEach(function (card) {
      var show = cat === 'Todos' || card.getAttribute('data-categoria') === cat;
      card.style.display = show ? '' : 'none';
      if (show) visible++;
    });
    if (resultsCount) {
      resultsCount.textContent = visible + (visible === 1 ? ' produto' : ' produtos');
    }
  }

  if (filterBtns.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        applyFilter(btn.getAttribute('data-filter'));
      });
    });
  }
});

var ICON_MENU = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
var ICON_CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';

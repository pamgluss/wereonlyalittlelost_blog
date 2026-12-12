// Trips page sort control: reorders the cards rendered by _default/section.html.
// The choice is kept in the URL (?sort=most) so it survives back/forward and can be shared.
(function () {
  var control = document.querySelector('[data-section-sort]');
  var list = document.querySelector('[data-section-list]');
  if (!control || !list) return;

  var select = control.querySelector('select');
  var cards = Array.prototype.slice.call(list.children);

  var compare = {
    az: function (a, b) { return a.dataset.title.localeCompare(b.dataset.title); },
    za: function (a, b) { return b.dataset.title.localeCompare(a.dataset.title); },
    most: function (a, b) { return b.dataset.count - a.dataset.count || compare.az(a, b); },
    fewest: function (a, b) { return a.dataset.count - b.dataset.count || compare.az(a, b); }
  };

  function apply(order) {
    if (!compare[order]) order = 'az';
    select.value = order;
    cards.slice().sort(compare[order]).forEach(function (card) {
      list.appendChild(card);
    });
  }

  select.addEventListener('change', function () {
    var url = new URL(window.location.href);
    if (select.value === 'az') url.searchParams.delete('sort');
    else url.searchParams.set('sort', select.value);
    history.replaceState(null, '', url);
    apply(select.value);
  });

  apply(new URLSearchParams(window.location.search).get('sort'));
  // Shown only once the script runs, so it never appears as a dead control.
  control.hidden = false;
})();

// App switcher for the shipped-work window.
// Each tab swaps the screenshot, the live URL and the outbound link.
(function () {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tabs button'));
  var img = document.querySelector('#shot img');
  var link = document.querySelector('#shot');
  var cap = document.querySelector('#cap-url');
  if (!tabs.length || !img || !link || !cap) return;

  var alt = {
    hub: 'The Hub app: a search bar above a set of saved bookmark tiles.',
    rally: 'The Rally app: a focus timer with a goal broken into small steps.',
    readover: 'The Readover app: a note shown as a full-screen card.',
    reflex: 'The Reflex app: a flashcard drill with a typed answer.'
  };

  function swap(tab) {
    var app = tab.dataset.app;
    var url = tab.dataset.url;
    img.classList.add('is-switching');
    var done = function () {
      img.src = 'assets/plates/window-' + app + '.png';
      img.alt = alt[app] || '';
      img.classList.remove('is-switching');
      img.removeEventListener('load', done);
      img.removeEventListener('error', done);
    };
    img.addEventListener('load', done);
    img.addEventListener('error', done);
    link.href = 'https://' + url;
    cap.textContent = url;
  }

  function select(tab) {
    tabs.forEach(function (t) { t.setAttribute('aria-selected', t === tab ? 'true' : 'false'); });
    swap(tab);
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { select(tab); });
    tab.addEventListener('keydown', function (e) {
      var next = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : -1;
      if (next < 0) return;
      e.preventDefault();
      var target = tabs[(next + tabs.length) % tabs.length];
      target.focus();
      select(target);
    });
  });
})();

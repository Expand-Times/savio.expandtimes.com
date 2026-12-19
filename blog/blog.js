// Shared by the blog list and every post. No build step.
(function () {
  var toc = document.querySelector('.toc');
  if (toc) {
    toc.innerHTML = '<strong>On this page</strong><ul></ul>';
    document.querySelectorAll('article h2').forEach(function (h, i) {
      if (h.closest('.cta')) return;
      if (!h.id) h.id = 'section-' + (i + 1);
      var li = document.createElement('li'), a = document.createElement('a');
      a.href = '#' + h.id;
      a.textContent = h.textContent;
      li.appendChild(a);
      toc.querySelector('ul').appendChild(li);
    });
    // highlight the section being read
    var links = toc.querySelectorAll('a');
    var heads = Array.prototype.map.call(links, function (a) { return document.getElementById(a.hash.slice(1)); });
    function spy() {
      var current = 0, d = document.documentElement;
      heads.forEach(function (h, i) { if (h.getBoundingClientRect().top <= 120) current = i; });
      if (scrollY > 0 && innerHeight + scrollY >= d.scrollHeight - 2) current = heads.length - 1;
      links.forEach(function (a, i) {
        if (i === current) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
    }
    addEventListener('scroll', spy, { passive: true });
    addEventListener('resize', spy);
    addEventListener('load', spy);
    spy();
    var bar = document.createElement('div');
    bar.id = 'progress';
    document.body.prepend(bar);
    addEventListener('scroll', function () {
      var d = document.documentElement;
      bar.style.width = (d.scrollTop / (d.scrollHeight - d.clientHeight) * 100) + '%';
    }, { passive: true });
  }

  var chips = document.querySelector('.chips');
  if (chips) {
    var cards = document.querySelectorAll('.card');
    var topics = ['All'];
    cards.forEach(function (c) {
      if (topics.indexOf(c.dataset.topic) < 0) topics.push(c.dataset.topic);
    });
    topics.forEach(function (t, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = t;
      b.setAttribute('aria-pressed', i === 0);
      b.onclick = function () {
        chips.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        cards.forEach(function (c) { c.hidden = t !== 'All' && c.dataset.topic !== t; });
      };
      chips.appendChild(b);
    });
  }
})();

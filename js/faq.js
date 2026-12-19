// Smooth open and close for every <details> FAQ. Shared by the home page and the blog.
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !Element.prototype.animate) return;

  document.querySelectorAll('details').forEach(function (box) {
    var summary = box.querySelector('summary'), running = null, opening = false;

    summary.addEventListener('click', function (event) {
      event.preventDefault();
      opening = running ? !opening : !box.open;
      var from = box.offsetHeight;
      if (running) running.cancel();

      // measure the height we are heading to
      box.open = opening;
      var to = box.offsetHeight;
      box.open = true; // keep the answer visible while it moves
      box.classList.toggle('closing', !opening);
      box.style.overflow = 'hidden';

      running = box.animate({ height: [from + 'px', to + 'px'] }, { duration: 300, easing: 'cubic-bezier(.4,0,.2,1)' });
      running.onfinish = function () {
        box.open = opening;
        box.classList.remove('closing');
        box.style.overflow = '';
        running = null;
      };
    });
  });
})();

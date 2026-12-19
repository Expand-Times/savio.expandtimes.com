// Header, footer and download prompts shared by every blog page. Edit them here once.
(function () {
  var blog = new URL('.', document.currentScript.src);
  var site = new URL('..', blog);
  var page = function (path) { return new URL(path, site).href; };

  // The referrer lets Google Play Console count installs that came from the blog.
  // Each prompt passes its own name, so you can see which one works best.
  var post = location.pathname.split('/').filter(Boolean).slice(-2, -1)[0] || 'blog';
  var play = function (place) {
    var ref = 'utm_source=savio_blog&utm_medium=' + place + '&utm_campaign=' + post;
    return 'https://play.google.com/store/apps/details?id=com.expandtimes.controlplus&referrer=' + encodeURIComponent(ref);
  };
  var icon = page('blog/icon.svg');

  // iOS LAUNCH DAY: paste the App Store link between the quotes, e.g.
  // 'https://apps.apple.com/app/id1234567890'. While it is empty, every page stays Android-only.
  // Once it is set, the download box shows both stores, and iPhone/iPad visitors get the
  // App Store everywhere (header, bar, and the Google Play links inside the posts).
  var APP_STORE = '';
  var apple = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1); // iPadOS reports itself as a Mac
  var toApple = APP_STORE !== '' && apple;
  // the button that suits this visitor's phone
  var get = function (place) { return toApple ? APP_STORE : play(place); };
  var storeName = toApple ? 'the App Store' : 'Google Play';
  var platforms = APP_STORE
    ? 'On Android and iPhone, with optional Pro.'
    : 'Free on Android, with optional Pro. iOS coming soon.';
  var boxButtons = APP_STORE
    ? '<div class="stores"><a class="btn btn-play" href="' + play('end_box') + '">Get it on Google Play</a>' +
      '<a class="btn btn-play" href="' + APP_STORE + '">Download on the App Store</a></div>'
    : '<a class="btn btn-play" href="' + play('end_box') + '">Get Savio on Google Play</a>';

  var parts = {
    header: `
<header class="top"><div class="wrap">
  <a class="brand" href="${page('')}"><img src="${icon}" alt="" width="30" height="30">Savio</a>
  <nav aria-label="Main">
    <a class="opt" href="${page('#features')}">Features</a>
    <a href="${page('blog/')}">Blog</a>
    <a class="btn" href="${get('header')}">Get the app</a>
  </nav>
</div></header>`,

    'app-box': `
<aside class="cta" aria-label="Get Savio">
  <img src="${icon}" alt="" width="56" height="56">
  <div>
    <h2>Block Reels and Shorts, keep the apps</h2>
    <ul>
      <li>Blocks short videos in TikTok, YouTube, Instagram, Facebook and Snapchat</li>
      <li>Focus sessions, Pomodoro and a no-phone mode</li>
      <li>${platforms}</li>
    </ul>
    ${boxButtons}
  </div>
</aside>`,

    // shown once in the middle of every post, before its third section
    'app-inline': `
<aside class="inline-app" aria-label="Get Savio">
  <img src="${icon}" alt="" width="40" height="40">
  <p><strong>Savio blocks the feed, not the app.</strong> ${APP_STORE ? 'On Android and iPhone.' : 'Free on Android.'}</p>
  <a href="${get('inline')}">Get it on ${storeName}</a>
</aside>`,

    footer: `
<footer><div class="wrap">
  <span>&copy; ${new Date().getFullYear()} Savio by <a href="https://expandtimes.com/">Expand Times</a></span>
  <a href="${page('')}">Home</a>
  <a href="${page('blog/')}">Blog</a>
  <a href="${page('privacy-policy.html')}">Privacy Policy</a>
  <a href="${page('terms-conditions.html')}">Terms of Use</a>
  <a href="mailto:info@expandtimes.com">Support</a>
</div></footer>`,

    // phone-only bar that appears once the reader is into the post
    bar: `
<div class="get-bar" hidden>
  <span>Stop the scroll with Savio</span>
  <a class="btn btn-play" href="${get('mobile_bar')}">Get the app</a>
  <button type="button" aria-label="Close">&times;</button>
</div>`
  };

  // each <div data-part="name">...</div> is replaced by the part above;
  // anything written inside the div is only what shows if scripts are off
  document.querySelectorAll('[data-part]').forEach(function (slot) {
    slot.outerHTML = parts[slot.dataset.part];
  });

  // iPhone/iPad visitors, once APP_STORE is set: Google Play links written inside the posts
  // and the blog list go to the App Store instead. The download box keeps both buttons.
  if (toApple) {
    document.querySelectorAll('a[href^="https://play.google.com/store/apps/details?id=com.expandtimes.controlplus"]').forEach(function (a) {
      if (a.closest('.stores')) return;
      a.href = APP_STORE;
      a.textContent = a.textContent.replace('Google Play', 'the App Store');
    });
  }

  var article = document.querySelector('article');
  if (!article) return;

  var sections = article.querySelectorAll(':scope > h2');
  if (sections.length > 3) sections[2].insertAdjacentHTML('beforebegin', parts['app-inline']);

  document.body.insertAdjacentHTML('beforeend', parts.bar);
  var bar = document.querySelector('.get-bar');
  var closed = false;
  try { closed = sessionStorage.getItem('savio-bar') === 'closed'; } catch (e) { /* storage blocked: show the bar */ }
  bar.querySelector('button').onclick = function () {
    bar.hidden = true;
    closed = true;
    try { sessionStorage.setItem('savio-bar', 'closed'); } catch (e) { /* nothing to remember */ }
  };
  addEventListener('scroll', function () {
    if (!closed) bar.hidden = scrollY < 700;
  }, { passive: true });
})();

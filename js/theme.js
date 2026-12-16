/* Sets the color theme before the first paint: saved choice first, then the system setting. */
(function () {
  'use strict';
  var t = null;
  try { t = window.localStorage.getItem('vg-theme'); } catch (e) {}
  if (t !== 'light' && t !== 'dark') {
    t = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  window.VGTheme = {
    get: function () { return document.documentElement.getAttribute('data-theme'); },
    apply: function (v) {
      document.documentElement.setAttribute('data-theme', v);
      var m = document.querySelector('meta[name="theme-color"]');
      if (m) m.setAttribute('content', v === 'dark' ? '#050818' : '#F7F8FF');
    },
    save: function (v) { this.apply(v); try { window.localStorage.setItem('vg-theme', v); } catch (e) {} }
  };
  window.VGTheme.apply(t);
})();

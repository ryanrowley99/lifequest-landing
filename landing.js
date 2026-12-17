// Questree landing.
(function () {
  'use strict';
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (root, sel) { return root.querySelector(sel); };
  var $$ = function (root, sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); };
  var fmt = function (n) { return n.toLocaleString('en-GB'); };

  // ---- App Store links: one constant, applied to every download button.
  // Ryan supplies the real Apple ID before release. ----
  var APP_STORE_URL = 'https://apps.apple.com/app/id__APPLE_ID__';
  $$(document, '[data-appstore]').forEach(function (a) { a.href = APP_STORE_URL; });

  // ---- Watch it grow: skills light from the trunk up, a row at a time,
  // as the section scrolls past. Still (all forty lit) under Reduce Motion. ----
  (function () {
    var tree = $(document, '[data-tree]');
    if (!tree || calm) return;
    var count = $(document, '[data-tree-count]');
    var nodes = [];
    $$(tree, '.tladder').forEach(function (lad, a) {
      $$(lad, '[data-lv]').forEach(function (li) { nodes.push({ el: li, order: (+li.getAttribute('data-lv') - 1) * 4 + a }); });
    });
    var shown = -1, queued = false;
    function draw() {
      queued = false;
      var r = tree.getBoundingClientRect(), vh = window.innerHeight;
      var t = Math.max(0, Math.min(1, (vh * 0.96 - r.bottom) / (vh * 0.5))); // starts as the trunk comes into view
      var n = Math.round(t * nodes.length);
      if (n === shown) return;
      shown = n;
      nodes.forEach(function (nd) { nd.el.classList.toggle('lit', nd.order < n); });
      count.textContent = n;
    }
    function ask() { if (!queued) { queued = true; requestAnimationFrame(draw); } }
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    draw();
  })();


})();

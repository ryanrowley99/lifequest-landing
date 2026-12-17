// Questree landing.
(function () {
  'use strict';
  var $$ = function (root, sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); };

  // ---- App Store links: one constant, applied to every download button.
  // Ryan supplies the real Apple ID before release. ----
  var APP_STORE_URL = 'https://apps.apple.com/app/id__APPLE_ID__';
  $$(document, '[data-appstore]').forEach(function (a) { a.href = APP_STORE_URL; });

})();

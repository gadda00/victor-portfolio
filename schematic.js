/* Portfolio evidence board enhancement.
 * Facts remain visible in HTML; this only surfaces the focused row's own
 * project-specific note for keyboard and assistive-technology users.
 * No synthetic traffic, blended pipelines, or invented failure rates.
 */
(function () {
  'use strict';

  var board = document.getElementById('plFrame');
  var readout = document.getElementById('plReadout');
  if (!board || !readout) return;

  var defaultText = readout.textContent;

  board.addEventListener('focusin', function (event) {
    var item = event.target.closest('[data-proof-item][data-proof-note]');
    if (item && board.contains(item)) {
      readout.textContent = item.getAttribute('data-proof-note');
    }
  });

  board.addEventListener('focusout', function () {
    window.requestAnimationFrame(function () {
      if (!board.contains(document.activeElement)) readout.textContent = defaultText;
    });
  });
})();

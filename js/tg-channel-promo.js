/* Telegram channel promo disabled */
(function () {
  'use strict';
  window.showTgChannelPromo = function() {};
  window.renderTgChannelHomeCard = function() {
    var root = document.getElementById('home-tg-channel-promo');
    if (root) root.style.display = 'none';
  };
  window.buildTgChannelArticleCTA = function() { return ''; };
  document.addEventListener('DOMContentLoaded', function() {
    var root = document.getElementById('home-tg-channel-promo');
    if (root) root.style.display = 'none';
  });
})();

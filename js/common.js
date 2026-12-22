/* 公共脚本：生成星空背景 */
(function () {
  'use strict';

  var STAR_COUNT = 110;

  function createStarfield() {
    var layer = document.createElement('div');
    layer.className = 'starfield';
    layer.setAttribute('aria-hidden', 'true');

    var frag = document.createDocumentFragment();

    for (var i = 0; i < STAR_COUNT; i++) {
      var star = document.createElement('span');
      star.className = 'star';

      // 大部分是小星点，少量大星点做点缀
      var size = Math.random() < 0.86
        ? 1 + Math.random() * 1.2
        : 2.2 + Math.random() * 1.6;

      star.style.left = (Math.random() * 100).toFixed(2) + '%';
      star.style.top = (Math.random() * 100).toFixed(2) + '%';
      star.style.width = size.toFixed(1) + 'px';
      star.style.height = size.toFixed(1) + 'px';
      star.style.animationDelay = (Math.random() * 4).toFixed(2) + 's';
      star.style.animationDuration = (2.4 + Math.random() * 3).toFixed(2) + 's';

      frag.appendChild(star);
    }

    layer.appendChild(frag);
    document.body.insertBefore(layer, document.body.firstChild);
  }

  createStarfield();
})();

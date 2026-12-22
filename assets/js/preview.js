(function () {
  var box = document.getElementById('lightbox');
  if (!box || typeof box.showModal !== 'function') return;
  var target = box.querySelector('img');
  var links = document.querySelectorAll('[data-preview]');
  Array.prototype.forEach.call(links, function (link) {
    link.addEventListener('click', function (event) {
      var img = link.querySelector('img');
      if (!img) return;
      event.preventDefault();
      target.src = img.currentSrc || img.src;
      target.alt = img.alt;
      box.showModal();
    });
  });
  box.addEventListener('click', function (event) {
    if (event.target === box) box.close();
  });
})();

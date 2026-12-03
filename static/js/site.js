(function () {
  var world = document.documentElement.classList.contains('lore') ? 'lore' : 'real', portal = document.querySelector('.portal');
  try {
    sessionStorage.setItem('nubi-' + world, location.pathname);
    var back = sessionStorage.getItem('nubi-' + (world === 'lore' ? 'real' : 'lore'));
    if (portal && back && back[0] === '/' && back[1] !== '/') portal.href = back;
  } catch (e) {}
  var body = document.querySelector('.body'), toc = document.querySelector('.toc');
  if (!body || !toc) return;
  var real = document.documentElement.classList.contains('real');
  var heads = Array.prototype.filter.call(body.querySelectorAll('h2'), function (h) { return h.parentNode === body; });
  if (heads.length < 2) return;
  var list = document.createElement('ul');
  heads.forEach(function (h, i) {
    if (!h.id) h.id = 'part-' + i;
    var words = 0, n = h.nextElementSibling, box = [];
    while (n && n.tagName !== 'H2') { words += n.textContent.trim().split(/ +/).length; box.push(n); n = n.nextElementSibling; }
    var li = document.createElement('li'), a = document.createElement('a'), c = document.createElement('span');
    a.href = '#' + h.id; a.textContent = h.textContent; c.textContent = words; c.title = words + ' words';
    li.append(a, c); list.append(li);
    if (real) {
      var d = document.createElement('details'), s = document.createElement('summary');
      d.open = true; h.before(d); s.append(h); d.append(s); box.forEach(function (b) { d.append(b); });
      a.addEventListener('click', function () { d.open = true; });
    }
  });
  toc.append(list); toc.hidden = false;
})();

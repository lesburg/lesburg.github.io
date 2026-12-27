/* Search for the home page and the recipes page.
   Recipes come from recipes/recipes.js. The recipes page always lists them;
   the home page shows them only when they match a search. */
(function () {
  const $ = id => document.getElementById(id), list = $('list'), base = list.dataset.recipes, always = 'always' in list.dataset;

  const items = [...list.children].map(li => ({li, shown: true, name: li.innerText, lines: [li.dataset.about || '']}));
  for (const r of window.RECIPES || []) {
    const li = document.createElement('li'), a = document.createElement('a'), img = document.createElement('img'), words = document.createElement('span'), about = document.createElement('small');
    li.className = 'recipe'; a.href = base + r.folder + '/'; img.src = a.href + 'thumb.jpg'; img.alt = ''; img.width = img.height = 60;
    about.textContent = r.about; words.append(r.name, about); a.append(img, words); li.append(a); list.append(li);
    items.push({li, shown: always, name: r.name + ' ' + r.about, lines: r.text});
  }
  for (const it of items) { // the line that shows why something matched
    it.why = document.createElement('small'); it.why.hidden = true;
    it.li.querySelector('span').append(it.why);
  }

  /* Same rules as the Address Reader: every word typed must appear, in any order, and no
     word that starts with ! or - may. Case and accents don't matter. */
  const plain = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘]/g, "'").toLowerCase();
  for (const it of items) { it.pname = plain(it.name); it.plines = it.lines.map(plain); it.all = [it.pname, ...it.plines].join('\n'); }

  function filter() {
    const typed = $('find').value.trim();
    const words = plain(typed).split(/\s+/).filter(w => w && !/^[!\-–—]$/.test(w)).map(w => /^[!\-–—]/.test(w) ? {not: true, w: w.slice(1)} : {w});
    let any = false;
    for (const it of items) {
      const hit = words.length ? words.every(({w, not}) => it.all.includes(w) !== !!not) : it.shown;
      it.li.hidden = !hit; any = any || hit;
      const deep = words.filter(({w, not}) => !not && !it.pname.includes(w)); // words found only in the text
      let best = -1, most = 0;
      if (hit) it.plines.forEach((l, i) => { const n = deep.filter(({w}) => l.includes(w)).length; if (n > most || (n && n === most && l.length < it.plines[best].length)) { most = n; best = i; } });
      it.why.hidden = best < 0; it.why.textContent = best < 0 ? '' : it.lines[best];
    }
    $('findx').hidden = !$('find').value;
    $('nomatch').textContent = any ? '' : `Nothing matches “${typed}”.`;
  }
  const clear = () => { $('find').value = ''; filter(); };
  $('find').oninput = filter;
  $('find').onkeydown = e => { if (e.key === 'Enter') e.target.blur(); else if (e.key === 'Escape' && e.target.value) { e.preventDefault(); clear(); } };
  $('findx').onmousedown = e => e.preventDefault(); // leaves the keyboard as it was
  $('findx').onclick = () => { clear(); if (matchMedia('(hover: hover)').matches) $('find').focus(); };
  filter();
})();

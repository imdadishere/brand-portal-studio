/* Brand Portal Studio: what every portal does. Finding your way, copying, saving files, and a small toolbox for the tools.
   Plain scripts, no packages, no requests to other servers. It also runs when someone double-clicks index.html. */
(function () {
  'use strict';
  var root = document.documentElement, brand = window.BRAND || {}, tools = {};
  var W = Object.assign({ find: 'Find', findHint: 'A color, a rule, a file', nothing: 'Nothing by that name. Try a color, or a word like “logo”.', fold: 'Collapse', open: 'Open the menu', close: 'Close the menu', copied: 'Copied', notCopied: 'Not copied',
    copy: 'Copy', copyLink: 'Copy a link to', parts: 'Parts of', chapter: 'Chapter', file: 'Download', color: 'Color' }, brand.words);
  function t(text) { return W[text] || text; }                      // the words of the tools: write the English one as the key in brand.json, words: { "Color": "Colour" }
  function $(q, r) { return (r || document).querySelector(q); }
  function $$(q, r) { return [].slice.call((r || document).querySelectorAll(q)); }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function icon(n) { return '<svg class="ic" viewBox="0 0 20 20" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; }
  function add(html, to) { var d = document.createElement('div'); d.innerHTML = html; var n = d.firstElementChild; (to || document.body).appendChild(n); return n; }

  /* ── Colors ── */
  function rgb(hex) { hex = hex.replace('#', ''); if (hex.length === 3) hex = hex.replace(/./g, '$&$&'); return [0, 2, 4].map(function (i) { return parseInt(hex.substr(i, 2), 16); }); }
  function lum(hex) { var v = rgb(hex).map(function (c) { c /= 255; return c <= .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4); }); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; }
  function ratio(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); }
  function hsl(hex) {
    var c = rgb(hex).map(function (v) { return v / 255; }), max = Math.max.apply(0, c), min = Math.min.apply(0, c), d = max - min, l = (max + min) / 2, h = 0;
    if (d) h = max === c[0] ? ((c[1] - c[2]) / d + 6) % 6 : max === c[1] ? (c[2] - c[0]) / d + 2 : (c[0] - c[1]) / d + 4;
    return 'hsl(' + Math.round(h * 60) + ' ' + Math.round(d ? d / (1 - Math.abs(2 * l - 1)) * 100 : 0) + '% ' + Math.round(l * 100) + '%)';
  }
  function hue(hex) {                                              // the everyday word for a color, so "red" finds it whatever its name is
    var m = hsl(hex).match(/[\d.]+/g).map(Number), h = m[0], s = m[1], l = m[2]; if (l > 96) return 'white'; if (l < 9) return 'black'; if (s < 12) return 'gray grey';
    var n = h < 14 || h >= 346 ? 'red' : h < 40 ? (l < 40 ? 'brown' : 'orange') : h < 68 ? 'yellow' : h < 165 ? 'green' : h < 195 ? 'teal turquoise' : h < 250 ? 'blue' : h < 292 ? 'purple violet' : 'pink magenta purple'; return n + (l > 82 ? ' light' : l < 22 ? ' dark' : '');
  }
  var colors = []; (brand.colors || []).forEach(function (g) { g.colors.forEach(function (c) { colors.push(c); }); });
  function color(id) { return colors.find(function (c) { return c.id === id; }) || { id: id, name: id, hex: /^#/.test(id) ? id : '#000000' }; }
  function inkOn(hex) { var T = brand.theme || {}, a = T.ink || '#000000', b = T.page || '#ffffff'; var c = ratio(hex, a) >= ratio(hex, b) ? a : b; return ratio(hex, c) >= 4.5 ? c : ratio(hex, '#ffffff') >= ratio(hex, '#000000') ? '#ffffff' : '#000000'; }   // the brand's own dark and light first, plain black or white when those are too faint

  /* ── Copying and saving ── */
  function copyOld(text) { var t = document.createElement('textarea'); t.value = text; t.style.cssText = 'position:fixed;opacity:0;font-size:16px'; document.body.appendChild(t); t.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) { /* not allowed here */ } t.remove(); return ok ? Promise.resolve() : Promise.reject(new Error('not copied')); }
  function copy(text) { return navigator.clipboard && window.isSecureContext ? navigator.clipboard.writeText(text).catch(function () { return copyOld(text); }) : copyOld(text); }
  var live = add('<p class="vh" role="status"></p>');
  function say(b, word) {                                          // the button itself says what happened, for a moment
    var l = $('[data-label]', b) || $('span', b) || (b.children.length ? null : b);
    if (l) { if (!b._t) b._was = l.textContent; l.textContent = word; }
    clearTimeout(b._t); b.classList.add('is-done'); live.textContent = word;
    b._t = setTimeout(function () { if (l) l.textContent = b._was; b.classList.remove('is-done'); b._t = 0; }, 1400);
  }
  function copyFrom(b, text) { return copy(text).then(function () { say(b, W.copied); }, function () { say(b, W.notCopied); }); }
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-copy]'); if (b && b.dataset.copy) copyFrom(b, b.dataset.copy); });
  function save(name, data, type) {
    var blob = data instanceof Blob ? data : new Blob([data], { type: type || 'image/svg+xml' }), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  }
  function box(svg) { var m = svg.match(/viewBox="([^"]+)"/); if (m) { var v = m[1].trim().split(/[\s,]+/).map(Number); return { x: v[0], y: v[1], w: v[2], h: v[3] }; } var w = svg.match(/<svg[^>]*\swidth="([\d.]+)/), h = svg.match(/<svg[^>]*\sheight="([\d.]+)/); return { x: 0, y: 0, w: w ? +w[1] : 100, h: h ? +h[1] : 100 }; }
  function sized(svg, w, h) { return svg.replace(/<svg([^>]*)>/, function (m, a) { return '<svg' + a.replace(/\s(width|height)="[^"]*"/g, '') + ' width="' + w + '" height="' + h + '">'; }); }
  function png(svg, width, ground) {                               // an SVG string to a PNG blob, drawn at full size
    var v = box(svg), w = Math.round(width), h = Math.round(width * v.h / v.w), im = new Image();
    return new Promise(function (ok, no) {
      im.onload = function () { var c = document.createElement('canvas'); c.width = w; c.height = h; var x = c.getContext('2d'); if (ground) { x.fillStyle = ground; x.fillRect(0, 0, w, h); } x.drawImage(im, 0, 0, w, h); c.toBlob(function (b) { if (b) ok(b); else no(new Error('png')); }, 'image/png'); };
      im.onerror = no; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(sized(svg.indexOf('xmlns=') < 0 ? svg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"') : svg, w, h));
    });
  }

  /* For tools that make pictures with words in them: draw on a canvas, then the preview and the saved file are the same thing and the brand font comes along. */
  function picture(svg, ink) { return new Promise(function (ok, no) { var im = new Image(), v = box(svg); im.onload = function () { ok(im); }; im.onerror = no; if (ink) svg = svg.replace(/currentColor/g, ink); if (svg.indexOf('xmlns=') < 0) svg = svg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"'); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(sized(svg, v.w * 8, v.h * 8)); }); }
  function saveCanvas(c, name) { c.toBlob(function (b) { save(name, b); }, 'image/png'); }

  /* ── Building blocks for tools. A control with data-set="key" and a value writes into the tool's state, then the tool draws itself again. ── */
  var U = {
    row: function (name, html, out) { return '<div class="row"><p class="row__name"><span>' + esc(t(name)) + '</span>' + (out ? '<output data-out="' + out + '"></output>' : '') + '</p>' + html + '</div>'; },
    seg: function (key, list, name) { return '<div class="seg" role="group" aria-label="' + esc(t(name || key)) + '">' + list.map(function (o) { o = Array.isArray(o) ? o : [o, o]; return '<button type="button" data-set="' + key + '" value="' + esc(o[0]) + '">' + esc(t(o[1])) + '</button>'; }).join('') + '</div>'; },
    swatches: function (key, list, name) { return '<div class="swatches" role="group" aria-label="' + esc(t(name || key)) + '">' + list.map(function (c) { return '<button type="button" class="swatch" data-set="' + key + '" value="' + esc(c.id) + '" aria-label="' + esc(c.name) + '" title="' + esc(c.name) + '" style="background:' + c.hex + '"></button>'; }).join('') + '</div>'; },
    choices: function (key, list, name) { return '<div class="choices" role="group" aria-label="' + esc(t(name || key)) + '">' + list.map(function (o) { return '<button type="button" data-set="' + key + '" value="' + esc(o.id) + '">' + (o.hex ? '<i style="background:' + o.hex + '"></i>' : '') + '<span>' + esc(o.name) + '</span>' + (o.note != null ? '<span>' + esc(o.note) + '</span>' : '') + '</button>'; }).join('') + '</div>'; },
    slider: function (key, name, min, max, step) { return U.row(name, '<input class="range" type="range" data-set="' + key + '" min="' + min + '" max="' + max + '" step="' + step + '" aria-label="' + esc(t(name)) + '">', key); },
    toggle: function (key, name) { return '<div class="row"><button type="button" class="toggle" data-toggle="' + key + '"><span>' + esc(t(name)) + '</span><i></i></button></div>'; },
    text: function (key, name, long) { return U.row(name, long ? '<textarea class="input" rows="2" data-set="' + key + '" aria-label="' + esc(t(name)) + '"></textarea>' : '<input class="input" data-set="' + key + '" aria-label="' + esc(t(name)) + '">'); },
    btn: function (act, name, quiet) { return '<button type="button" class="btn' + (quiet ? ' btn--quiet' : '') + '" data-do="' + act + '">' + esc(t(name)) + '</button>'; },
    frame: function (el, stage, panel, end) { el.innerHTML = '<div class="tool"><div class="tool__stage">' + stage + '</div><div class="tool__panel">' + panel + (end ? '<div class="tool__end">' + end + '</div>' : '') + '</div></div>'; return $('.tool__stage', el); }
  };
  function run(el, state, draw, acts) {
    function show() {
      $$('[data-set]', el).forEach(function (n) {
        var v = state[n.dataset.set];
        if (n.tagName === 'BUTTON') n.setAttribute('aria-pressed', String(v) === n.value);
        else { if (n !== document.activeElement || n.type === 'range') n.value = v; if (n.type === 'range') n.style.setProperty('--fill', (n.value - n.min) / ((n.max - n.min) || 1) * 100 + '%'); }
      });
      $$('[data-toggle]', el).forEach(function (n) { n.setAttribute('aria-pressed', !!state[n.dataset.toggle]); });
    }
    function out(key, text) { $$('[data-out="' + key + '"]', el).forEach(function (n) { n.textContent = text; }); }
    function go(key) { draw(state, out, key); show(); }
    var on = { signal: el._off && el._off.signal };
    el.addEventListener('click', function (e) {
      var s = e.target.closest('button[data-set]'), t = e.target.closest('[data-toggle]'), a = e.target.closest('[data-do]');
      if (s) { state[s.dataset.set] = s.value; go(s.dataset.set); } else if (t) { state[t.dataset.toggle] = !state[t.dataset.toggle]; go(t.dataset.toggle); } else if (a && acts && acts[a.dataset.do]) acts[a.dataset.do](a, state);
    }, on);
    el.addEventListener('input', function (e) { var n = e.target.closest('input[data-set], textarea[data-set], select[data-set]'); if (n) { state[n.dataset.set] = n.type === 'range' || n.type === 'number' ? +n.value : n.value; go(n.dataset.set); } }, on);
    go(); return go;
  }
  function tool(name, mount) { tools[name] = mount; if (ready) start(name); }
  function start(name) { $$('[data-tool="' + name + '"]').forEach(function (el) { if (el._on) return; el._on = 1; if (el._html == null) el._html = el.innerHTML; el._off = new AbortController(); try { tools[name](el, U); } catch (err) { console.error('Tool "' + name + '" did not start:', err); } }); }
  /* The facts changed while the page is open (a second brand, a theme, a live demo): change window.BRAND and the CSS values, then call this. Without names every tool starts again. */
  function again(names) { Object.keys(tools).forEach(function (n) { if (names && names.indexOf(n) < 0) return; $$('[data-tool="' + n + '"]').forEach(function (el) { if (!el._on) return; el._off.abort(); el.innerHTML = el._html; el._on = 0; }); start(n); }); document.dispatchEvent(new Event('portal:again')); }
  var ready = false;

  window.Portal = { brand: brand, words: W, t: t, colors: colors, color: color, rgb: rgb, hsl: hsl, ratio: ratio, inkOn: inkOn, copy: copy, copyFrom: copyFrom, say: say, save: save, png: png, box: box, sized: sized, picture: picture, saveCanvas: saveCanvas, esc: esc, icon: icon, tool: tool, run: run, again: again, ui: U, $: $, $$: $$ };

  /* ── Finding your way ── */
  function page() {
    var nav = $('#nav'), chapters = $$('.chapter'), first = $('.page > section'), spots = first && chapters.indexOf(first) < 0 ? [first].concat(chapters) : chapters, parts = [];
    function name(n) { return n.dataset.name || ($('h2, h3', n) || n).textContent.trim(); }
    function here(id) { return location.href.split('#')[0] + '#' + id; }

    chapters.forEach(function (c) {                                // every chapter lists its parts. They come from the page, so the menu is never out of date
      var li = $('li a[href="#' + c.id + '"]', nav), list = $$('[id]', c).filter(function (n) { return n.dataset.name || (n.classList.contains('block') && $('h3', n)); });
      list.forEach(function (n) { if (!n.dataset.name) n.dataset.name = $('h3', n).textContent.trim(); parts.push(n);
        var h = $('h3', n); if (h && n.classList.contains('block')) { var b = document.createElement('button'); b.type = 'button'; b.className = 'link'; b.dataset.copy = here(n.id); b.title = W.copyLink + ' ' + name(n); b.setAttribute('aria-label', b.title); b.innerHTML = icon('link'); h.appendChild(b); } });
      if (!li || !list.length) return; li = li.closest('li');
      add('<button type="button" class="nav__more" aria-expanded="false" aria-label="' + esc(W.parts + ' ' + name(c)) + '">' + icon('more') + '</button>', li);
      add('<div class="nav__parts"><ul>' + list.map(function (n) { return '<li><a href="#' + n.id + '">' + esc(name(n)) + '</a></li>'; }).join('') + '</ul></div>', li);
    });
    if (!nav) return;
    var list = $('.nav__list', nav), items = $$('.nav__item[href]', nav), scrim = add('<div class="scrim"></div>'), tip = add('<div class="tip" aria-hidden="true"></div>');
    add('<button type="button" class="nav__close" aria-label="' + esc(W.close) + '">' + icon('close') + '</button>', nav);
    var dock = add('<div class="dock"><button type="button" class="dock__now" aria-label="' + esc(W.open) + '">' + icon('menu') + '<span><b></b><small></small></span></button><button type="button" data-find aria-label="' + esc(W.find) + '">' + icon('find') + '</button></div>'), now = $('.dock__now', dock);
    var small = matchMedia('(max-width: 899px)'), cur = null, part = null, from = null;

    function at(l, line) { var hit = null; l.forEach(function (n) { if (n.getBoundingClientRect().top <= line) hit = n; }); return hit; }
    function spread(li, on) { li.classList.toggle('is-open', on); var m = $('.nav__more', li); if (m) m.setAttribute('aria-expanded', on); }
    function mark() {
      var line = innerHeight * .4, end = innerHeight + scrollY > root.scrollHeight - 4, c = at(spots, line) || spots[0], mine = parts.filter(function (p) { return c && c.contains(p); }), p = end && mine.length ? mine[mine.length - 1] : at(mine, line);
      if (c !== cur) {
        cur = c; items.forEach(function (a) { var on = !!c && a.hash === '#' + c.id, li = a.closest('li'); if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); if (li && !li._held) spread(li, on); });
        $('b', now).textContent = c ? name(c) : '';
      }
      if (p === part) return; part = p; $('small', now).textContent = p ? name(p) : '';
      $$('.nav__parts a', nav).forEach(function (a) { if (p && a.hash === '#' + p.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      var a = $('.nav__parts [aria-current], .nav__item[aria-current]', list); if (a && !small.matches) { var r = a.getBoundingClientRect(), n = list.getBoundingClientRect(); if (r.bottom > n.bottom - 16) list.scrollTop += r.bottom - n.bottom + 56; else if (r.top < n.top) list.scrollTop -= n.top - r.top + 40; }
    }
    var tick = false; addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(function () { tick = false; mark(); }); } }, { passive: true });

    function inert() { nav.toggleAttribute('inert', small.matches && !root.classList.contains('is-menu')); }
    function menu(on) {
      if (!small.matches || on === root.classList.contains('is-menu')) return;
      root.classList.toggle('is-menu', on); inert();
      if (on) { from = document.activeElement; $('.nav__close', nav).focus(); } else if (from) from.focus({ preventScroll: true });
    }
    now.addEventListener('click', function () { menu(true); }); $('.nav__close', nav).addEventListener('click', function () { menu(false); }); scrim.addEventListener('click', function () { menu(false); });
    small.addEventListener('change', function () { root.classList.remove('is-menu'); inert(); mark(); }); inert();
    nav.addEventListener('click', function (e) { var m = e.target.closest('.nav__more'); if (m) { var li = m.closest('li'), on = !li.classList.contains('is-open'); li._held = on; spread(li, on); } else if (e.target.closest('a')) menu(false); });
    nav.addEventListener('keydown', function (e) { var d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!d) return; var l = $$('a, .nav__find', nav).filter(function (n) { return n.offsetParent && getComputedStyle(n).visibility !== 'hidden'; }), i = l.indexOf(document.activeElement); if (i < 0) return; e.preventDefault(); l[(i + d + l.length) % l.length].focus(); });

    var fold = $('[data-fold]', nav), KEY = 'portal-menu';
    function folded(on, keep) { var stay = part || cur, y = stay && stay.getBoundingClientRect().top; root.classList.toggle('is-folded', on); if (fold) fold.setAttribute('aria-expanded', !on); if (keep) { try { localStorage.setItem(KEY, on ? '1' : '0'); } catch (e) { /* private window */ } if (stay && scrollY > 10) scrollBy(0, stay.getBoundingClientRect().top - y); } }   // the part you read stays where it is
    if (fold) { var was = null; try { was = localStorage.getItem(KEY); } catch (e) { /* private window */ } folded(was ? was === '1' : innerWidth < 1280); fold.addEventListener('click', function () { folded(!root.classList.contains('is-folded'), true); }); }
    nav.addEventListener('pointerover', function (e) { var t = e.target.closest('.nav__item'); if (!t || e.pointerType === 'touch' || !root.classList.contains('is-folded') || small.matches) return; var r = t.getBoundingClientRect(); tip.textContent = $('span', t).textContent; tip.style.top = r.top + r.height / 2 + 'px'; tip.style.translate = '0 -50%'; if (root.dir === 'rtl') tip.style.right = innerWidth - r.left + 12 + 'px'; else tip.style.left = r.right + 12 + 'px'; tip.classList.add('is-on'); });
    nav.addEventListener('pointerout', function () { tip.classList.remove('is-on'); });

    /* Find: chapters, parts, colors, files, and anything with data-find="words". Enter goes there, a color is copied. */
    var box = add('<dialog class="find" aria-label="' + esc(W.find) + '"><label>' + icon('find') + '<input type="search" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="true" aria-controls="find-list" aria-label="' + esc(W.find) + '" placeholder="' + esc(W.findHint) + '"></label><ul id="find-list" role="listbox"></ul></dialog>'), input = $('input', box), out = $('ul', box), index = null, hits = [], sel = 0;
    document.addEventListener('portal:again', function () { index = null; });
    function build() {
      index = []; spots.forEach(function (c) { index.push({ n: name(c), k: c.dataset.find || '', go: c.id, top: 1 }); }); parts.forEach(function (p) { index.push({ n: name(p), in: name(p.closest('.chapter')), k: p.dataset.find || '', go: p.id }); });
      colors.forEach(function (c) { index.push({ n: c.name, in: c.hex, hex: c.hex, k: 'color colour hex ' + hue(c.hex) + ' ' + (c.role || '') }); });
      $$('a[download]').forEach(function (a) { var f = a.closest('.file'), h = f && $('h3', f); index.push({ n: a.dataset.name || (h ? h.textContent.trim() + ', ' : '') + a.textContent.trim(), in: W.file, k: 'file save ' + a.getAttribute('href').slice(0, 80), file: a }); });
    }
    function score(it, q) { var n = it.n.toLowerCase(), all = n + ' ' + (it.k + ' ' + (it.in || '')).toLowerCase(); return n === q ? 100 : !n.indexOf(q) ? 80 : n.indexOf(' ' + q) >= 0 ? 60 : n.indexOf(q) >= 0 ? 40 : q.split(/\s+/).every(function (w) { return all.indexOf(w) >= 0; }) ? 20 : 0; }
    function fill() {
      var q = input.value.trim().toLowerCase(); sel = 0;
      hits = q ? index.map(function (it, i) { return { it: it, s: score(it, q), i: i }; }).filter(function (h) { return h.s; }).sort(function (a, b) { return b.s - a.s || a.i - b.i; }).slice(0, 12).map(function (h) { return h.it; }) : index.filter(function (it) { return it.top; });
      out.innerHTML = hits.map(function (it, i) { return '<li role="option" id="find-' + i + '" data-i="' + i + '" aria-selected="' + !i + '">' + (it.hex ? '<i style="background:' + it.hex + '"></i>' : '') + '<span>' + esc(it.n) + '</span>' + (it.in ? '<small>' + esc(it.hex ? W.copy + ' ' + it.in : it.in) + '</small>' : '') + '</li>'; }).join('') || '<li class="find__none" role="option" aria-disabled="true">' + esc(W.nothing) + '</li>';
      input.setAttribute('aria-activedescendant', hits.length ? 'find-0' : '');
    }
    function pick(i) { sel = (i + hits.length) % hits.length; $$('li', out).forEach(function (l, n) { l.setAttribute('aria-selected', n === sel); if (n === sel) l.scrollIntoView({ block: 'nearest' }); }); input.setAttribute('aria-activedescendant', 'find-' + sel); }
    function go(it) { if (!it) return; if (it.hex) { var s = $('li[data-i="' + sel + '"] small', out); copy(it.hex).then(function () { s.textContent = W.copied; setTimeout(function () { box.close(); }, 500); }, function () { s.textContent = W.notCopied; }); return; } box.close(); if (it.file) it.file.click(); else if (location.hash === '#' + it.go) keep(document.getElementById(it.go)); else location.hash = it.go; }
    function find() { if (box.open) return; if (!index) build(); menu(false); input.value = ''; fill(); box.showModal(); input.focus(); }
    document.addEventListener('click', function (e) { if (e.target.closest('button[data-find], a[data-find]')) { e.preventDefault(); find(); } });
    input.addEventListener('input', fill);
    box.addEventListener('keydown', function (e) { var d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (d && hits.length) { e.preventDefault(); pick(sel + d); } if (e.key === 'Enter') { e.preventDefault(); go(hits[sel]); } });
    out.addEventListener('pointermove', function (e) { var l = e.target.closest('[data-i]'); if (l && +l.dataset.i !== sel) pick(+l.dataset.i); });
    box.addEventListener('click', function (e) { var l = e.target.closest('[data-i]'); if (l) { sel = +l.dataset.i; go(hits[sel]); } else if (e.target === box) box.close(); });
    document.addEventListener('keydown', function (e) {
      var t = e.target, typing = t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) { e.preventDefault(); find(); } else if (e.key === '[' && !typing && fold && !small.matches) folded(!root.classList.contains('is-folded'), true); else if (e.key === 'Escape') menu(false);
    });

    /* A link to a rule has to land on that rule. Pictures and tools above it arrive late and push it away, so it is held in place until they are in, or until the reader moves. */
    var hold = null, stop = 0, back = false;
    function target() { try { return document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) { return null; } }
    function keep(el) { hold = el; clearTimeout(stop); stop = setTimeout(function () { hold = null; }, 4000); el.scrollIntoView(); }
    if ('ResizeObserver' in window) new ResizeObserver(function () { if (hold) hold.scrollIntoView(); part = undefined; mark(); }).observe(document.body);
    ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(function (t) { addEventListener(t, function () { hold = null; }, { passive: true }); });
    if (window.navigation) navigation.addEventListener('navigate', function (e) { back = e.navigationType === 'traverse'; });
    addEventListener('hashchange', function () { var el = target(); if (el && !back) keep(el); });
    mark(); var how = (performance.getEntriesByType('navigation')[0] || {}).type; if (location.hash && target() && how !== 'reload' && how !== 'back_forward') keep(target());
  }

  /* Anything with data-play gets .is-in while it is on screen. Clips play only then. */
  function plays() {
    var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!('IntersectionObserver' in window)) { $$('[data-play]').forEach(function (n) { n.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { var n = e.target; n.classList.toggle('is-in', e.isIntersecting); if (n.tagName === 'VIDEO' && !calm) { if (e.isIntersecting) { var p = n.play(); if (p) p.catch(function () {}); } else n.pause(); } }); }, { threshold: .15 });
    $$('[data-play], video[muted]').forEach(function (n) { if (n.tagName === 'VIDEO' && calm) n.controls = true; io.observe(n); });
  }
  function boot() { page(); plays(); ready = true; requestAnimationFrame(function () { setTimeout(function () { Object.keys(tools).forEach(start); root.dataset.ready = ''; }); }); }   // the page shows first, then the tools build themselves
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

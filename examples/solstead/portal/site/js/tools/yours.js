/* Only in this demo: dresses the whole portal in somebody's name, logo, color, typeface, corners and page.
   Everything happens inside this page. No file and no word leaves the computer. */
Portal.tool('yours', function (el, U) {
  var P = Portal, B = P.brand, $ = P.$, $$ = P.$$, root = document.documentElement, REPO = 'https://github.com/imdadishere/brand-portal-studio';
  var LOOKS = [
    { id: 'red', name: 'Red', main: '#D4351C', dark: '#241310', pale: '#F8EEEB', spark: '#A9CDEE' },
    { id: 'green', name: 'Green', main: '#0C6650', dark: '#0A231C', pale: '#EAF3EE', spark: '#F3CE5E' },
    { id: 'blue', name: 'Blue', main: '#1D45D8', dark: '#0D1633', pale: '#ECF0FB', spark: '#FFA27F' },
    { id: 'plum', name: 'Plum', main: '#75285E', dark: '#280F21', pale: '#F5EBF1', spark: '#F2B67E' },
    { id: 'yellow', name: 'Yellow', main: '#F6B900', dark: '#231B08', pale: '#FAF4E3', spark: '#2F7A86' },
    { id: 'black', name: 'Black', main: '#1C1C1B', dark: '#1C1C1B', pale: '#F1F1EF', spark: '#F0633F' }];
  var FACES = [{ id: 'plain', name: 'Plain', css: '"Inter Display"', real: 'Inter Display', says: 'a plain, strong sans', line: 1, track: -.032, fit: 1 }, { id: 'wide', name: 'Wide', css: '"Archivo Wide"', real: 'Archivo Expanded', says: 'a wide, solid sans', line: 1, track: -.025, fit: .8 },
    { id: 'book', name: 'Book', css: 'Fraunces', real: 'Fraunces', says: 'a warm serif', line: 1.02, track: -.02, fit: 1.02 }, { id: 'round', name: 'Round', css: 'Nunito', real: 'Nunito', says: 'a round, friendly sans', line: 1.02, track: -.025, fit: .97 }];
  var EDGES = { sharp: { name: 'Sharp', control: 0, card: 0, icon: 0, join: 'miter', cap: 'butt', app: 0 }, soft: { name: 'Soft', control: 8, card: 14, icon: 2, join: 'round', cap: 'butt', app: 22 }, round: { name: 'Round', control: 22, card: 28, icon: 4.5, join: 'round', cap: 'round', app: 50 } };
  var s = { name: B.name, look: 'red', own: '#8A5CF6', face: 'plain', edge: 'soft', page: 'white' }, logo = null, blank = B.name;

  /* ── Color ── */
  function lin(c) { c /= 255; return c <= .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4); }
  function lch(hex) { var v = P.rgb(hex).map(lin), l = Math.cbrt(.4122214708 * v[0] + .5363325363 * v[1] + .0514459929 * v[2]), m = Math.cbrt(.2119034982 * v[0] + .6806995451 * v[1] + .1073969566 * v[2]), q = Math.cbrt(.0883024619 * v[0] + .2817188376 * v[1] + .6299787005 * v[2]), a = 1.9779984951 * l - 2.428592205 * m + .4505937099 * q, b = .0259040371 * l + .7827717662 * m - .808675766 * q; return { l: .2104542553 * l + .793617785 * m - .0040720468 * q, c: Math.hypot(a, b), h: Math.atan2(b, a) }; }
  function hexOf(L, C, h) {                                         // the strongest color of this hue that a screen can show
    for (; ; C -= .004) { var c = Math.max(0, C), a = c * Math.cos(h), b = c * Math.sin(h), l = Math.pow(L + .3963377774 * a + .2158037573 * b, 3), m = Math.pow(L - .1055613458 * a - .0638541728 * b, 3), q = Math.pow(L - .0894841775 * a - 1.291485548 * b, 3), v = [4.0767416621 * l - 3.3077115913 * m + .2309699292 * q, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * q, -.0041960863 * l - .7034186147 * m + 1.707614701 * q];
      if (c === 0 || v.every(function (x) { return x > -.001 && x < 1.001; })) return '#' + v.map(function (x) { x = Math.min(1, Math.max(0, x)); return ('0' + Math.round(255 * (x <= .0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - .055)).toString(16)).slice(-2); }).join('').toUpperCase(); }
  }
  function mix(a, b, k) { a = P.rgb(a); b = P.rgb(b); return '#' + a.map(function (v, i) { return ('0' + Math.round(v * k + b[i] * (1 - k)).toString(16)).slice(-2); }).join('').toUpperCase(); }
  function set() {                                                  // five colors from one: the dark, the pale and the spark are suggestions around it
    var ready = LOOKS.find(function (l) { return l.id === s.look; }); if (ready) return ready;
    var m = lch(s.own), gray = m.c < .03; return { id: 'own', name: 'Your color', main: s.own.toUpperCase(), dark: hexOf(.2, Math.min(m.c, .035), m.h), pale: hexOf(.957, Math.min(m.c, .012), m.h), spark: gray ? '#F0633F' : hexOf(.87, .072, m.h + 2.7) };
  }
  function theme(c) {
    var T = { page: s.page === 'dark' ? c.dark : s.page === 'tint' ? mix(c.pale, '#FFFFFF', .6) : '#FFFFFF' }; T.ink = s.page === 'dark' ? '#FFFFFF' : c.dark; T.surface = s.page === 'dark' ? mix(T.ink, T.page, .06) : '#FFFFFF';
    T.quiet = T.ink; for (var k = .6; k <= 1; k += .02) { var h = mix(T.ink, T.page, k); if (P.ratio(h, T.page) >= 4.8 && P.ratio(h, T.surface) >= 4.8 && P.ratio(h, mix(T.ink, T.page, .06)) >= 4.5) { T.quiet = h; break; } }
    T.line = mix(T.ink, T.page, .15); T.accent = P.ratio(c.main, T.page) >= 3 && P.ratio(c.main, T.surface) >= 3 ? c.main : T.ink; T.onAccent = [T.page, '#FFFFFF', c.dark, '#000000'].find(function (h) { return P.ratio(h, T.accent) >= 4.5; }) || '#000000'; T.focus = T.accent; return T;
  }

  /* ── The logo: a stand-in with a symbol and a wordmark in tight Inter Display, or the visitor's own file ── */
  var bench = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); bench.setAttribute('style', 'position:absolute;width:0;height:0;visibility:hidden'); bench.setAttribute('aria-hidden', 'true'); document.body.appendChild(bench);
  function face() { return FACES.find(function (f) { return f.id === s.face; }); }
  var known = {};                                                  // measuring makes the browser lay out the page, so every word is measured once
  function words(text) {                                            // [box, paths]. The browser knows the kerning, the outlines come from js/letters.js
    var L = window.LETTERS, x = document.createElement('canvas').getContext('2d'), out = '', at = 0, prev = ''; x.font = '700 1000px "Inter Display", Arial';
    var ok = document.fonts.check('700 20px "Inter Display"'), t = [].filter.call(text, function (c) { return L[c]; }).join('') || blank, key = ok + t; if (known[key]) return known[key];
    for (var i = 0; i < t.length; i++) { var g = L[t[i]], all = prev + t[i], end = ok ? x.measureText(all).width : at + g[0]; at = end - g[0]; if (g[1]) out += '<path transform="translate(' + Math.round(at - i * 46) + ' 0)" d="' + g[1] + '"/>'; prev = all; at = end; }
    bench.innerHTML = '<g>' + out + '</g>'; var b = bench.firstChild.getBBox(); return (known[key] = [b.x, b.y, b.width, b.height].map(Math.round).concat(out));
  }
  function wordmark(hex) {                                          // the symbol stands on the middle of the capitals, a little taller than they are
    var w = words(s.name), k = 9.7, h = 86 * k, top = -364 - h / 2, left = w[0] - 104 * k - 235, y = Math.min(top, w[1]), end = Math.max(top + h, w[1] + w[3]);
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + [left, y, w[0] + w[2] - left, end - y].map(Math.round).join(' ') + '"><g fill="' + hex + '"><g transform="translate(' + Math.round(left) + ' ' + Math.round(top) + ') scale(' + k + ')">' + window.SYMBOL + '</g>' + w[4] + '</g></svg>';
  }
  function symbol(hex) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 104 86"><g fill="' + hex + '">' + window.SYMBOL + '</g></svg>'; }
  function letter(ch) { var w = words(ch); return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + w.slice(0, 4).join(' ') + '"><g fill="currentColor">' + w[4] + '</g></svg>'; }
  function inked(hex, ground) {                                     // the own logo in one color. What was white in it becomes the ground
    if (!logo) return wordmark(hex);
    if (logo.canvas) { var c = document.createElement('canvas'), x = c.getContext('2d'); c.width = logo.canvas.width; c.height = logo.canvas.height; x.drawImage(logo.canvas, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = hex; x.fillRect(0, 0, c.width, c.height); return pixels(c); }
    return logo.svg.replace(/\b(fill|stroke)="(#[0-9A-F]{6}|url\([^"]*\))"/g, function (m, k, v) { return k + '="' + (v[0] === '#' && logo.mixed && P.ratio(v, '#FFFFFF') < 1.25 ? ground : hex) + '"'; });
  }
  function pixels(c) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + c.width + ' ' + c.height + '" data-pixels><image width="' + c.width + '" height="' + c.height + '" href="' + c.toDataURL('image/png') + '"/></svg>'; }
  function files(c) {
    function on(hex, list, min) { return list.filter(function (g) { return P.ratio(hex, g === 'white' ? '#FFFFFF' : c[g]) >= min; }); }
    var F = [], first = logo && !logo.pale ? { id: 'main', name: 'Original', svg: logo.svg, grounds: ['white', 'pale'] } : { id: 'main', name: 'Main', svg: inked(c.main, '#FFFFFF'), grounds: c.main === c.dark ? [] : on(c.main, ['white', 'pale'], 3) };
    F.push(first, { id: 'dark', name: 'Dark', svg: inked(c.dark, '#FFFFFF'), grounds: on(c.dark, ['white', 'pale', 'spark', 'main'], 4.5) }, { id: 'white', name: 'White', svg: inked('#FFFFFF', c.main), grounds: on('#FFFFFF', c.main === c.dark ? ['main'] : ['main', 'dark'], 3) });
    F.forEach(function (f) { f.src = 'downloads/logos/' + B.id + '-' + f.id + '.svg'; }); return F.filter(function (f) { return f.grounds.length; });
  }

  /* ── Pattern and icons follow the corners ── */
  function tile() {
    var turn = [0, 1, 2, 3, 2, 3, 1, 0, 1, 0, 3, 2, 3, 2, 0, 1], ink = 'bcbdbbcbcbbdbdbc', cut = s.edge === 'sharp' ? 'M0 0H100L0 100Z' : s.edge === 'soft' ? 'M0 0H100A100 100 0 0 1 0 100Z' : 'M50 0A50 50 0 0 1 50 100A50 50 0 0 1 50 0Z', out = '<path fill="var(--a)" d="M0 0h400v400H0z"/>';
    for (var i = 0; i < 16; i++) out += '<g transform="translate(' + i % 4 * 100 + ' ' + (i >> 2) * 100 + ')"><path fill="var(--' + ink[i] + ')" transform="rotate(' + turn[i] * 90 + ' 50 50)" d="' + (s.edge === 'round' && i % 5 === 2 ? 'M50 0H100V100H50A50 50 0 0 1 50 0Z' : cut) + '"/></g>'; return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">' + out + '</svg>';
  }
  function edge(svg) { var e = EDGES[s.edge]; return svg.replace(/rx="[^"]*"/g, 'rx="' + e.icon + '"').replace(/stroke-linejoin="\w+"/, 'stroke-linejoin="' + e.join + '"').replace(/stroke-linecap="\w+"/, 'stroke-linecap="' + e.cap + '"'); }

  /* ── Dress everything ── */
  var now = null, stage = $('#stage'), wait = 0;
  function show(svg, n) { var b = P.box(svg), m = svg.match(/<svg[^>]*>([\s\S]*)<\/svg>/); n.setAttribute('viewBox', [b.x, b.y, b.w, b.h].join(' ')); n.innerHTML = m[1]; n.style.setProperty('--r', (b.w / b.h).toFixed(3)); }
  function best(F, ground, c) { return (ground === 'main' && F.find(function (f) { return f.id === 'white' && f.grounds.indexOf('main') >= 0; })) || F.find(function (f) { return f.grounds.indexOf(ground) >= 0; }) || (P.ratio('#FFFFFF', c[ground] || '#FFFFFF') >= 3 ? { svg: inked('#FFFFFF', c.main) } : { svg: inked(c.dark, '#FFFFFF') }); }
  function dress(key) {
    var c = set(), T = theme(c), e = EDGES[s.edge], f = face(), st = root.style, hex = { main: c.main, dark: c.dark, white: '#FFFFFF', pale: c.pale, spark: c.spark }, old = now; now = c;
    B.name = s.name.trim() || blank; B.id = B.name.toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/[\s_]+/g, '-') || 'logo';
    P.colors.forEach(function (x) { x.hex = hex[x.id]; st.setProperty('--' + x.id, x.hex); }); B.theme = T; B.radius = { control: e.control, card: e.card };
    st.setProperty('--page', T.page); st.setProperty('--ink', T.ink); st.setProperty('--surface', T.surface); st.setProperty('--quiet', T.quiet); st.setProperty('--line', T.line); st.setProperty('--accent', T.accent); st.setProperty('--on-accent', T.onAccent); st.setProperty('--focus', T.focus);
    st.setProperty('--on-main', P.ratio('#FFFFFF', c.main) >= 3 ? '#FFFFFF' : c.dark); st.setProperty('--on-main-text', P.ratio('#FFFFFF', c.main) >= 4.5 ? '#FFFFFF' : P.ratio(c.dark, c.main) >= 4.5 ? c.dark : '#FFFFFF'); st.setProperty('--tone', s.page === 'dark' ? mix('#FFFFFF', c.dark, .1) : c.dark); st.setProperty('--on-spark', P.ratio(c.dark, c.spark) >= 4.5 ? c.dark : '#FFFFFF');
    st.setProperty('--r-control', e.control + 'px'); st.setProperty('--r-card', e.card + 'px'); st.setProperty('--app', e.app + '%'); st.setProperty('--fit', f.fit);
    var stack = f.css + ', Arial, sans-serif'; st.setProperty('--font-head', stack); st.setProperty('--head-font', '700 1em/' + f.line + ' ' + stack); st.setProperty('--sub-font', '700 1em/1.15 ' + stack); st.setProperty('--head-track', f.track + 'em'); st.setProperty('--sub-track', f.track / 2 + 'em');
    B.type.styles.forEach(function (x) { if (x.id === 'text') return; x.family = s.face; if (x.id === 'headline') { x.tracking = f.track; x.line = f.line; } });
    var F = files(c); B.logos = [Object.assign({}, B.logos[0], { files: F })]; if (!logo) B.logos.push({ name: 'Symbol', id: 'symbol', clear: .5, min: '16 px high', files: F.map(function (x) { return { name: x.name, id: x.id, grounds: x.grounds, src: 'downloads/logos/' + B.id + '-symbol-' + x.id + '.svg', svg: symbol({ main: c.main, dark: c.dark, white: '#FFFFFF' }[x.id]) }; }) }); B.patterns[0].svg = tile(); B.icons.list.forEach(function (i) { i.svg = edge(i.svg); });
    B.pairs = [['dark', 'white'], ['main', 'white'], ['white', 'main'], ['dark', 'main'], ['dark', 'pale'], ['white', 'dark'], ['dark', 'spark'], ['white', 'spark']].filter(function (p) { return P.ratio(hex[p[0]], hex[p[1]]) >= 4.5 && hex[p[0]] !== hex[p[1]]; }).map(function (p) { return { text: p[0], on: p[1] }; });

    $$('[data-on]').forEach(function (n) { var g = n.dataset.on; show(g === 'page' ? (s.page === 'dark' ? inked('#FFFFFF', c.dark) : best(F, 'white', c).svg) : best(F, g, c).svg, n); });
    $$('[data-mark]').forEach(function (n) { show(!logo ? symbol('currentColor') : logo.wide < 1.7 ? best(F, 'main', c).svg : letter(Array.from(B.name)[0]), n); });
    $$('[data-name-here]').forEach(function (n) { n.textContent = B.name; }); $$('[data-tile]').forEach(function (n) { n.style.backgroundImage = 'url("data:image/svg+xml,' + encodeURIComponent(['a', 'b', 'c', 'd'].reduce(function (t, k, i) { return t.split('var(--' + k + ')').join(hex[n.dataset.tile.split(' ')[i]]); }, tile())) + '")'; });
    $$('[data-edge] svg').forEach(function (n) { n.setAttribute('stroke-linejoin', e.join); n.setAttribute('stroke-linecap', e.cap); $$('rect', n).forEach(function (r) { r.setAttribute('rx', e.icon); }); });
    $$('[data-hex]').forEach(function (n) { n.textContent = hex[n.dataset.hex]; }); $$('[data-face]').forEach(function (n) { n.textContent = f.real; }); var ask = $('#ask'); if (ask) ask.textContent = prompt(c, f); document.title = B.name === blank ? blank + ', a brand portal to try on' : B.name + ', brand portal';
    coat(c, F, !old || (old.main !== c.main && key !== 'drag'));
    if (old) { clearTimeout(wait); wait = setTimeout(function () { P.again(key === 'font' ? ['logo'] : ['logo', 'palette', 'contrast', 'type', 'icons', 'pattern']); }, key === 'drag' || key === 'name' ? 180 : 30); }
  }

  /* ── The opening: an empty outline that gets a color, from the spot that was pressed ── */
  var line = stage && $('.stage__say', stage), from = [.08, 1.02], still = matchMedia('(prefers-reduced-motion: reduce)');
  function coat(c, F, pour) {
    if (!stage) return; var last = $$('.stage__coat', stage), top = last[last.length - 1], svg = best(F, 'main', c).svg;
    show(wordmarkOrLogo('currentColor'), $('.stage__blank', stage));
    if (pour) { top = document.createElement('div'); top.className = 'stage__coat'; top.innerHTML = '<svg class="stage__logo" aria-hidden="true"></svg>'; top.appendChild(line.cloneNode(true)); stage.appendChild(top); if (last.length > 2) last[0].remove(); }
    top.style.background = c.main; show(svg, top.firstElementChild);
    if (!pour) return; var x = from[0] * stage.clientWidth, y = from[1] * stage.clientHeight, r = Math.hypot(Math.max(x, stage.clientWidth - x), Math.max(y, Math.abs(stage.clientHeight - y), y)), first = !last.length;
    if (still.matches || !top.animate) { last.forEach(function (n) { n.remove(); }); return; }
    var go = top.animate([{ clipPath: 'circle(0px at ' + x + 'px ' + y + 'px)' }, { clipPath: 'circle(' + r + 'px at ' + x + 'px ' + y + 'px)' }], { duration: first ? 1100 : 700, delay: first ? 450 : 0, easing: 'cubic-bezier(.5, 0, .15, 1)', fill: 'backwards' });
    go.onfinish = function () { $$('.stage__coat', stage).forEach(function (n) { if (n !== top && n.compareDocumentPosition(top) & 4) n.remove(); }); };
  }
  function wordmarkOrLogo(ink) { return logo ? inked(ink, 'none') : wordmark(ink); }

  /* ── An own file ── */
  function say(text) { $('[data-say]', el).textContent = text; }
  function lead(im) {                                               // the color a logo is known for: the hue that covers most, weighted by how strong it is
    var c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true }), k = 90 / Math.max(im.width, im.height), bins = {}; c.width = Math.max(1, im.width * k); c.height = Math.max(1, im.height * k); x.drawImage(im, 0, 0, c.width, c.height); var d = x.getImageData(0, 0, c.width, c.height).data;
    for (var i = 0; i < d.length; i += 4) { if (d[i + 3] < 200) continue; var a = Math.max(d[i], d[i + 1], d[i + 2]), z = Math.min(d[i], d[i + 1], d[i + 2]); if (a - z < 34) continue; var h = Math.round(lch('#' + [d[i], d[i + 1], d[i + 2]].map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join('')).h * 4), b = bins[h] || (bins[h] = [0, {}]); b[0] += a - z; var q = [d[i], d[i + 1], d[i + 2]].map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join('').toUpperCase(); b[1][q] = (b[1][q] || 0) + 1; }
    var top = Object.keys(bins).map(function (k) { return bins[k]; }).sort(function (a, b) { return b[0] - a[0]; })[0]; if (!top) return ''; return '#' + Object.keys(top[1]).sort(function (a, b) { return top[1][b] - top[1][a]; })[0];
  }
  function wear(next, im, file) {
    logo = next; logo.file = file; var hex = lead(im); if (hex) { s.own = hex; s.look = 'own'; } if (s.name === blank) { var n = file.replace(/\.\w+$/, '').replace(/[-_]+/g, ' ').replace(/\b(logo|final|copy|rgb|cmyk|white|black|dark|light|icon|wordmark|v?\d+)\b/gi, '').replace(/\s+/g, ' ').trim(); if (n.length > 1 && n.length < 26) s.name = n[0].toUpperCase() + n.slice(1); }
    from = [.5, .5]; $('[data-drop-it]', el).hidden = false; go('logo'); say(hex ? hex + ' comes from your logo. The other colors are suggestions around it.' : 'No strong color in this logo, so pick one below.');
  }
  function vector(text, file) {
    var r = new DOMParser().parseFromString(text, 'image/svg+xml').documentElement; if (r.nodeName !== 'svg' || r.querySelector('parsererror')) return say('This SVG could not be read. Try a PNG.');
    $$('script,foreignObject,iframe,object,embed,audio,video,animate,set,animateTransform,animateMotion,metadata,title,desc', r).forEach(function (n) { n.remove(); });
    [r].concat($$('*', r)).forEach(function (n) { [].slice.call(n.attributes).forEach(function (a) { if (/^on/i.test(a.name) || (/href$/i.test(a.name) && !/^(#|data:image\/)/.test(a.value)) || (/url\(\s*["']?(?!#)/i.test(a.value))) n.removeAttribute(a.name); }); }); $$('style', r).forEach(function (n) { n.textContent = n.textContent.replace(/@import[^;]+;?/g, '').replace(/url\(\s*["']?(?!#)[^)]*\)/g, 'none'); });
    var host = document.createElement('div'); host.style.cssText = 'position:absolute;left:-9999px;top:0;width:1000px;height:1000px;overflow:hidden'; document.body.appendChild(host); var n = document.importNode(r, true), white = 0, all = 0; host.attachShadow({ mode: 'open' }).appendChild(n); if (!n.getAttribute('width')) n.setAttribute('width', 1000);
    var id = 'y' + Date.now().toString(36); $$('path,rect,circle,ellipse,polygon,polyline,line,text,tspan', n).forEach(function (p) {       // write the colors that count onto every shape, so no style sheet is needed any more
      var g = getComputedStyle(p); ['fill', 'stroke'].forEach(function (k) { var v = g[k], m = v.match(/[\d.]+/g); if (/^rgb/.test(v) && !(m.length > 3 && !+m[3])) { v = '#' + m.slice(0, 3).map(function (q) { return ('0' + (+q).toString(16)).slice(-2); }).join('').toUpperCase(); if (!p.closest('defs,clipPath,mask')) { all++; if (P.ratio(v, '#FFFFFF') < 1.25) white++; } p.setAttribute(k, v); } else p.setAttribute(k, /^url/.test(v) ? v.replace(/["']/g, '') : 'none'); }); if (g.stroke !== 'none') p.setAttribute('stroke-width', parseFloat(g.strokeWidth)); if (g.fillRule !== 'nonzero') p.setAttribute('fill-rule', g.fillRule); if (+g.opacity < 1) p.setAttribute('opacity', g.opacity); if (g.display === 'none' || g.visibility === 'hidden') p.setAttribute('visibility', 'hidden'); p.removeAttribute('style'); });
    var b; try { b = n.getBBox(); } catch (err) { b = null; } $$('style', n).forEach(function (q) { q.remove(); }); n.removeAttribute('style'); n.removeAttribute('width'); n.removeAttribute('height'); host.remove(); if (!b || !b.width || !b.height || !all) return say('There is nothing to see in this SVG. Try another file.');
    n.setAttribute('viewBox', [b.x, b.y, b.width, b.height].map(function (v) { return Math.round(v * 100) / 100; }).join(' ')); var svg = new XMLSerializer().serializeToString(n).replace(/\sid="([^"]+)"/g, ' id="' + id + '$1"').replace(/url\(#([^)]+)\)/g, 'url(#' + id + '$1)').replace(/href="#([^"]+)"/g, 'href="#' + id + '$1"');
    P.picture(svg).then(function (im) { wear({ svg: svg, wide: b.width / b.height, mixed: white > 0 && white < all, pale: white === all }, im, file); }, function () { say('This SVG could not be drawn. Try a PNG.'); });
  }
  function photo(f) {
    var im = new Image(), url = URL.createObjectURL(f); im.onerror = function () { say('This picture could not be read. Try an SVG or a PNG.'); };
    im.onload = function () {
      URL.revokeObjectURL(url); var k = Math.min(1, 1400 / Math.max(im.width, im.height)), c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true }), w = c.width = Math.round(im.width * k), h = c.height = Math.round(im.height * k); x.drawImage(im, 0, 0, w, h); var I = x.getImageData(0, 0, w, h), d = I.data, open = false, i; for (i = 3; i < d.length; i += 4) if (d[i] < 250) { open = true; break; }
      if (!open) { var g = [d[0], d[1], d[2]], ends = [(w - 1) * 4, (h - 1) * w * 4, (h * w - 1) * 4]; if (!ends.every(function (q) { return Math.abs(d[q] - g[0]) + Math.abs(d[q + 1] - g[1]) + Math.abs(d[q + 2] - g[2]) < 40; })) return say('This looks like a photo. A logo on a plain or empty background works best.'); for (i = 0; i < d.length; i += 4) { var far = Math.abs(d[i] - g[0]) + Math.abs(d[i + 1] - g[1]) + Math.abs(d[i + 2] - g[2]); d[i + 3] = Math.min(255, Math.max(0, (far - 24) * 3)); } x.putImageData(I, 0, 0); }
      var l = w, t = h, r = 0, b = 0, light = 0, n = 0; for (i = 0; i < d.length; i += 4) if (d[i + 3] > 24) { var px = i / 4 % w, py = Math.floor(i / 4 / w); if (px < l) l = px; if (px > r) r = px; if (py < t) t = py; if (py > b) b = py; n++; if (d[i] + d[i + 1] + d[i + 2] > 700) light++; } if (!n) return say('There is nothing to see in this picture. Try another file.');
      var o = document.createElement('canvas'); o.width = r - l + 1; o.height = b - t + 1; o.getContext('2d').drawImage(c, -l, -t); wear({ canvas: o, svg: pixels(o), wide: o.width / o.height, pale: light / n > .9 }, o, f.name);
    }; im.src = url;
  }
  function take(f) { if (!f) return; if (/svg/.test(f.type) || /\.svg$/i.test(f.name)) f.text().then(function (t) { vector(t, f.name); }); else if (/^image\//.test(f.type)) photo(f); else say('This is not a picture. Drop an SVG or a PNG.'); }

  /* ── The words for the agent, and files made from the choices ── */
  function prompt(c, f) {
    return 'Install the skill from ' + REPO + ' and make a brand portal for me.\n\nMy first wishes, from the demo:\n' + (B.name === blank ? '' : '- Name: ' + B.name + '\n') + '- Main color ' + c.main + ', text in ' + c.dark + ', panels in ' + c.pale + ', a little ' + c.spark + '\n- Headlines in ' + f.says + ', like ' + f.real + '\n- ' + EDGES[s.edge].name + ' corners, on a ' + { white: 'white', tint: 'lightly tinted', dark: 'dark' }[s.page] + ' page\n' + (logo ? '- Logo: I will give you the file, ' + logo.file + '\n' : '') + '\nThese are wishes, not rules. Ask me what else you need.';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-get]'); if (!b) return; var c = now, k = b.dataset.get, f = face(), F = B.logos[0].files;
    if (k === 'file') pick.click(); else if (k === 'ask') P.copyFrom(b, prompt(c, f));
    else if (k === 'logo') { if (logo && logo.canvas) logo.canvas.toBlob(function (x) { P.save(B.id + '.png', x); }); else P.save(B.id + '.svg', F[0].svg); }
    else if (k === 'css') P.save(B.id + '.css', ':root {\n' + P.colors.map(function (x) { return '  --' + x.id + ': ' + x.hex + ';'; }).join('\n') + '\n  --radius: ' + EDGES[s.edge].card + 'px;\n}\n', 'text/css');
    else if (k === 'ai') P.save('DESIGN.md', '# ' + B.name + '\n\nMade in a demo. Every value is a suggestion until somebody says yes.\n\n## Colors\n\n| Color | HEX | What for |\n|---|---|---|\n' + P.colors.map(function (x) { return '| ' + x.name + ' | ' + x.hex + ' | ' + x.role + ' |'; }).join('\n') + '\n\nText on color, only these pairs:\n' + B.pairs.map(function (p) { return '- ' + P.color(p.text).name + ' on ' + P.color(p.on).name; }).join('\n') + '\n\n## Typography\n\nHeadlines in ' + f.real + ', bold. Text in Inter.\n\n## Shapes\n\nCorners: ' + EDGES[s.edge].card + ' px on cards, ' + EDGES[s.edge].control + ' px on buttons.\n', 'text/markdown');
  });

  /* ── The controls ── */
  function group(name, html) { return '<div class="y"><p class="y__name">' + name + '</p>' + html + '</div>'; }
  el.innerHTML = group('Name', '<input class="input" data-set="name" maxlength="24" aria-label="Your name" autocomplete="off" spellcheck="false">') +
    group('Logo', '<div class="y__file"><button type="button" class="btn btn--quiet" data-get="file"><span>Use my logo</span></button><button type="button" class="btn btn--quiet" data-drop-it hidden aria-label="Take my logo out again">' + P.icon('close') + '</button></div>') +
    group('Color', '<div class="swatches" role="group" aria-label="Color">' + LOOKS.map(function (l) { return '<button type="button" class="swatch" data-set="look" value="' + l.id + '" aria-label="' + l.name + '" title="' + l.name + '" style="background:' + l.main + '"></button>'; }).join('') + '<label class="swatch y__own" title="Your own color"><span class="vh">Your own color</span><input type="color" value="' + s.own + '"></label></div>') +
    group('Headlines', '<div class="seg" role="group" aria-label="Headlines">' + FACES.map(function (f) { return '<button type="button" data-set="face" value="' + f.id + '" aria-label="' + f.name + '" title="' + f.name + '" style="font:700 1.1875rem/1 ' + f.css.replace(/"/g, "'") + '">Ag</button>'; }).join('') + '</div>') +
    group('Corners', U.seg('edge', Object.keys(EDGES).map(function (k) { return [k, EDGES[k].name]; }), 'Corners')) + group('Page', U.seg('page', [['white', 'White'], ['tint', 'Tint'], ['dark', 'Dark']], 'Page')) + '<p class="y__say" role="status" data-say></p>';
  var pick = document.createElement('input'); pick.type = 'file'; pick.accept = '.svg,.png,.jpg,.jpeg,.webp,image/*'; pick.hidden = true; document.body.appendChild(pick); pick.addEventListener('change', function () { take(pick.files[0]); pick.value = ''; });
  el.addEventListener('pointerdown', function (e) { var b = e.target.closest('.swatch'); if (b && stage) { var r = b.getBoundingClientRect(), q = stage.getBoundingClientRect(); from = [(r.left + r.width / 2 - q.left) / q.width, (r.top + r.height / 2 - q.top) / q.height]; } }, true);
  var own = $('[type=color]', el), first = true;
  var go = P.run(el, s, function (st, out, key) { dress(first ? '' : key); first = false; own.parentNode.setAttribute('aria-pressed', s.look === 'own'); own.parentNode.style.setProperty('--own', s.own); if (key === 'look' || key === 'name') say(''); });
  own.addEventListener('input', function () { s.own = own.value.toUpperCase(); s.look = 'own'; go('drag'); }); own.addEventListener('change', function () { say('One color is yours. The other four are suggestions around it.'); });
  $('[data-drop-it]', el).addEventListener('click', function () { logo = null; s.name = blank; if (s.look === 'own') s.look = 'red'; this.hidden = true; go('logo'); say(''); });
  var over = 0; addEventListener('dragenter', function (e) { e.preventDefault(); over++; root.classList.add('is-drop'); }); addEventListener('dragover', function (e) { e.preventDefault(); }); addEventListener('dragleave', function () { if (--over <= 0) { over = 0; root.classList.remove('is-drop'); } });
  addEventListener('drop', function (e) { e.preventDefault(); over = 0; root.classList.remove('is-drop'); take(e.dataTransfer.files[0]); if (scrollY > innerHeight) scrollTo({ top: 0 }); });
  document.fonts.load('700 20px "Inter Display"').then(function () { go('font'); });
});

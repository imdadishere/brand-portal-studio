/* Tool: the pattern, cut to any format. Only in the color pairs and sizes the guideline allows. Saves SVG and PNG.
   Reads brand.patterns: [{ "id", "name", "svg": one tile, colors written as var(--a), var(--b)…, "pairs": [{ "name", "a": "color-id", "b": "color-id" }], "scale": [min, max, start] }]
   "scale" is how many tiles fit across the short side. "repeat": false is for one large drawing that is cropped instead of tiled.
   Does the pattern follow a rule (it turns, grows, reacts)? Then write a tool of its own for this brand, see references/tools.md. */
Portal.tool('pattern', function (el, U) {
  var P = Portal, L = P.brand.patterns || []; if (!L.length) return;
  var FMT = { wide: ['Wide', 1920, 1080], square: ['Square', 1080, 1080], story: ['Story', 1080, 1920], banner: ['Banner', 1500, 500] };
  var s = { pattern: L[0].id, pair: '0', scale: 0, format: 'wide' }, was = '';
  var stage = U.frame(el, '<div class="pt" style="line-height:0;box-shadow:0 0 0 1px var(--line);overflow:hidden"></div>', (L.length > 1 ? U.row('Pattern', U.seg('pattern', L.map(function (p) { return [p.id, p.name]; }))) : '') + '<div class="row"><p class="row__name"><span>' + P.t('Colors') + '</span><output data-out="pair"></output></p><div data-pairs class="swatches" role="group" aria-label="Colors"></div></div><div data-scale></div>' + U.row('Format', U.seg('format', Object.keys(FMT).map(function (k) { return [k, FMT[k][0]]; }), 'Format')), U.btn('svg', 'Save SVG') + U.btn('png', 'Save PNG', 1) + U.btn('copy', 'Copy SVG', 1));
  var art = P.$('.pt', el), n = 0;
  function cur() { return L.find(function (p) { return p.id === s.pattern; }); }
  function paint(svg, pair) { return Object.keys(pair).reduce(function (t, k) { return k === 'name' ? t : t.split('var(--' + k + ')').join(P.color(pair[k]).hex); }, svg); }
  function make() {
    var p = cur(), f = FMT[s.format], b = P.box(p.svg), inner = paint(p.svg, p.pairs[+s.pair]).replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, ''), t = Math.min(f[1], f[2]) / s.scale, k = t / b.w, id = 'pt' + (++n), W = f[1], H = f[2];
    if (p.repeat === false) { k = Math.max(W / b.w, H / b.h) * s.scale; return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '"><g transform="translate(' + (W - b.w * k) / 2 + ' ' + (H - b.h * k) / 2 + ') scale(' + k + ')">' + inner + '</g></svg>'; }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '"><defs><pattern id="' + id + '" width="' + b.w + '" height="' + b.h + '" patternUnits="userSpaceOnUse" patternTransform="scale(' + k.toFixed(5) + ')">' + inner + '</pattern></defs><rect width="' + W + '" height="' + H + '" fill="url(#' + id + ')"/></svg>';
  }
  function name() { return [P.brand.id, cur().id, s.format].join('-'); }
  P.run(el, s, function (st, out) {
    var p = cur(), sc = p.scale || [2, 12, 5];
    if (was !== s.pattern) { was = s.pattern; s.pair = '0'; s.scale = sc[2] || sc[0]; P.$('[data-scale]', el).innerHTML = sc[0] === sc[1] ? '' : U.slider('scale', p.repeat === false ? 'Crop' : 'Tiles across', sc[0], sc[1], p.repeat === false ? .05 : 1);
      P.$('[data-pairs]', el).innerHTML = p.pairs.map(function (x, i) { var c = Object.keys(x).filter(function (k) { return k !== 'name'; }).map(function (k) { return P.color(x[k]).hex; }), t = x.name || Object.keys(x).map(function (k) { return P.color(x[k]).name; }).join(', '); return '<button type="button" class="swatch" data-set="pair" value="' + i + '" aria-label="' + P.esc(t) + '" title="' + P.esc(t) + '" style="background:linear-gradient(135deg,' + c.map(function (h, j) { return h + ' ' + j * 100 / c.length + '% ' + (j + 1) * 100 / c.length + '%'; }).join(',') + ')"></button>'; }).join(''); }
    var f = FMT[s.format], k = Math.min((stage.clientWidth - 48) / f[1], (stage.clientHeight - 48) / f[2]), x = p.pairs[+s.pair];
    out('scale', s.scale); out('pair', x.name || ''); art.style.width = f[1] * k + 'px'; art.innerHTML = P.sized(make(), '100%', '100%');
  }, {
    svg: function () { P.save(name() + '.svg', make()); }, copy: function (b) { P.copyFrom(b, make()); },
    png: function (b) { P.png(make(), FMT[s.format][1] * (FMT[s.format][1] < 1600 ? 2 : 1)).then(function (x) { P.save(name() + '.png', x); }, function () { P.say(b, P.t('Not saved')); }); }
  });
});

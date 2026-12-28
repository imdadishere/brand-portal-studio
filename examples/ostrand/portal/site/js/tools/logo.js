/* Tool: the right logo for the background. Only offers what the guideline allows, and saves the file that belongs there.
   Reads brand.logos. Use: <div data-tool="logo" id="logo-picker" data-name="Get the logo"></div>   Options: data-zone="no" hides the clear space switch. */
Portal.tool('logo', function (el, U) {
  var P = Portal, L = P.brand.logos || []; if (!L.length) return;
  var s = { version: L[0].id, ground: '', color: '', zone: false }, grounds = [], size = 2400;
  L.forEach(function (v) { v.files.forEach(function (f) { f.grounds.forEach(function (g) { if (grounds.indexOf(g) < 0) grounds.push(g); }); }); });
  var stage = U.frame(el, '<div class="lg"></div>',
    (L.length > 1 ? U.row('Version', U.seg('version', L.map(function (v) { return [v.id, v.name]; }), 'Version')) : '') + U.row('Background', U.swatches('ground', grounds.map(P.color), 'Background'), 'ground') +
    '<div class="row" data-colors><p class="row__name"><span>' + P.t('Color') + '</span></p><div></div></div>' + (el.dataset.zone === 'no' || !L.some(function (v) { return v.clear; }) ? '' : U.toggle('zone', 'Show the clear space')) + '<div class="row note" data-min></div>',
    U.btn('svg', 'Save SVG') + U.btn('png', 'Save PNG', 1) + U.btn('copy', 'Copy SVG', 1));
  var art = P.$('.lg', stage), colorRow = P.$('[data-colors]', el), min = P.$('[data-min]', el);
  function version() { return L.find(function (v) { return v.id === s.version; }); }
  function file() { return version().files.find(function (f) { return f.id === s.color; }); }
  P.run(el, s, function (st, out) {
    var v = version(), ok = v.files.filter(function (f) { return f.grounds.indexOf(s.ground) >= 0; });
    if (!ok.length) { s.ground = v.files[0].grounds[0]; ok = v.files.filter(function (f) { return f.grounds.indexOf(s.ground) >= 0; }); }
    if (ok.indexOf(file()) < 0) s.color = ok[0].id;
    P.$$('.swatch', el).forEach(function (b) { b.disabled = !v.files.some(function (f) { return f.grounds.indexOf(b.value) >= 0; }); b.style.opacity = b.disabled ? .25 : 1; });
    colorRow.hidden = ok.length < 2; colorRow.lastElementChild.innerHTML = ok.length < 2 ? '' : U.seg('color', ok.map(function (f) { return [f.id, f.name]; }), 'Color');
    var g = P.color(s.ground), f = file(), b = P.box(f.svg), wide = b.w / b.h, c = v.clear || 0;           // clear: share of the logo's height that stays empty around it
    stage.style.backgroundColor = g.hex; out('ground', g.name);
    art.style.cssText = 'position:relative;color:' + P.inkOn(g.hex) + ';width:min(' + (wide > 2.2 ? 62 : 40) + 'cqw,' + (46 * wide) + 'cqh,' + Math.round(760 * Math.min(1, wide / 2.6)) + 'px)';
    art.innerHTML = '<div role="img" aria-label="' + P.esc(P.brand.name + ', ' + v.name + ', ' + f.name) + '">' + P.sized(f.svg, '100%', '100%') + '</div>' +
      (c ? '<i style="position:absolute;inset:' + (-c * wide * 100 / wide) + '% ' + (-c / wide * 100) + '%;border:1px dashed currentColor;transition:opacity .2s;opacity:' + (s.zone ? .75 : 0) + '"></i>' : '');
    var pixels = f.svg.indexOf('data-pixels') > 0; P.$$('[data-do=svg], [data-do=copy]', el).forEach(function (b) { b.hidden = pixels; });      // a logo that only exists as PNG is saved as it is
    min.hidden = !(v.min || v.note); min.textContent = [v.min ? P.t('Never smaller than') + ' ' + v.min + '.' : '', v.note || ''].join(' ').trim();
  }, {
    svg: function () { var f = file(); P.save(name(f) + '.svg', f.svg); },
    png: function (b) { var f = file(); if (f.svg.indexOf('data-pixels') > 0) { var raw = atob(f.svg.match(/base64,([^"]+)/)[1]), by = new Uint8Array(raw.length); for (var i = 0; i < raw.length; i++) by[i] = raw.charCodeAt(i); P.save(name(f).replace(/\.png$/, '') + '.png', new Blob([by], { type: 'image/png' })); return; } P.png(f.svg, Math.max(size * Math.min(1, P.box(f.svg).w / P.box(f.svg).h), 1200)).then(function (x) { P.save(name(f) + '.png', x); }, function () { P.say(b, P.t('Not saved')); }); },
    copy: function (b) { P.copyFrom(b, file().svg); }
  });
  function name(f) { return (f.src || [P.brand.id, s.version, f.id].join('-')).split('/').pop().replace(/\.svg$/, ''); }
});

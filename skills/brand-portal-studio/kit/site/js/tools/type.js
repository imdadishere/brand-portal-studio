/* Tool: set a line in the brand's type. The sliders end where the guideline ends, so nothing off-brand comes out.
   Reads brand.type.styles. A style's "range" sets the ends: { "size": [32, 160], "line": [0.95, 1.1], "tracking": [-0.03, -0.01] }. No range, no slider.
   Use: <div data-tool="type" data-say="Write something here"></div>   Options: data-start="style-id" is the style it opens with */
Portal.tool('type', function (el, U) {
  var P = Portal, S = (P.brand.type || {}).styles || []; if (!S.length) return;
  var s = { style: (S.find(function (t) { return t.id === el.dataset.start; }) || S[0]).id, say: el.dataset.say || P.brand.name, size: 0, line: 0, track: 0, align: 'start' }, was = '';
  var stage = U.frame(el, '<p class="ty" contenteditable="plaintext-only" spellcheck="false" role="textbox" aria-multiline="true" aria-label="Your text"></p>', U.row('Style', '<div class="long">' + U.choices('style', S.map(function (t) { return { id: t.id, name: t.name, note: t.size }; }), 'Style') + '</div>') + '<div data-sliders></div>' + '<div class="row note" data-use></div>', U.btn('css', 'Copy as CSS') + U.btn('spec', 'Copy as text', 1));
  var p = P.$('.ty', el), rows = P.$('[data-sliders]', el), use = P.$('[data-use]', el); p.textContent = s.say;
  p.style.cssText = 'position:absolute;inset:0;display:flex;flex-direction:column;justify-content:safe center;padding:clamp(1.25rem,6cqw,4rem);overflow:hidden auto;outline-offset:-4px;white-space:pre-wrap;overflow-wrap:break-word';
  function cur() { return S.find(function (t) { return t.id === s.style; }); }
  function pct(n) { return (Math.round(n * 1000) / 10) + '%'; }
  function fit(n, r) { return r ? Math.min(r[1], Math.max(r[0], n)) : n; }
  function stack(t) { var f = P.brand.type.families.find(function (x) { return x.id === t.family; }); return f ? f.stack : 'inherit'; }
  P.run(el, s, function (st, out, key) {
    var t = cur(), r = t.range || {};
    if (was !== s.style) { was = s.style; s.size = t.size; s.line = t.line * 100; s.track = (t.tracking || 0) * 100;
      rows.innerHTML = (r.size ? U.slider('size', 'Size', r.size[0], r.size[1], 1) : '') + (r.line ? U.slider('line', 'Line height', r.line[0] * 100, r.line[1] * 100, 1) : '') + (r.tracking ? U.slider('track', 'Tracking', r.tracking[0] * 100, r.tracking[1] * 100, .1) : ''); }
    if (key === 'size' && r.tracking && t.size) { /* small type needs more air: tracking follows the size inside its range */ var k = (s.size - r.size[0]) / ((r.size[1] - r.size[0]) || 1); s.track = Math.round((r.tracking[1] + (r.tracking[0] - r.tracking[1]) * k) * 1000) / 10; }
    out('size', s.size + ' px'); out('line', Math.round(s.line) + '%'); out('track', (Math.round(s.track * 10) / 10) + '%');
    var room = stage.clientWidth / 900, px = Math.min(s.size, s.size * Math.max(.32, room));                // shown smaller on a small stage, the numbers stay true
    p.style.fontFamily = stack(t); p.style.fontWeight = t.weight; p.style.fontStyle = t.style || 'normal'; p.style.textTransform = t.case || 'none'; p.style.fontSize = px + 'px'; p.style.lineHeight = s.line / 100; p.style.letterSpacing = s.track / 100 + 'em'; if (t.stretch) p.style.fontStretch = t.stretch;
    use.hidden = !t.use; use.textContent = t.use || '';
  }, {
    css: function (b) { var t = cur(); P.copyFrom(b, 'font-family: ' + stack(t) + ';\nfont-size: ' + s.size + 'px;\nfont-weight: ' + t.weight + (t.style ? ';\nfont-style: ' + t.style : '') + ';\nline-height: ' + Math.round(s.line) / 100 + ';\nletter-spacing: ' + Math.round(s.track * 10) / 1000 + 'em;' + (t.stretch ? '\nfont-stretch: ' + t.stretch + ';' : '') + (t.case ? '\ntext-transform: ' + t.case + ';' : '')); },
    spec: function (b) { var t = cur(), f = P.brand.type.families.find(function (x) { return x.id === t.family; }); P.copyFrom(b, (f ? f.name : '') + ' ' + (t.weightName || t.weight) + (t.style === 'italic' && !/italic/i.test(t.weightName || '') ? ' Italic' : '') + ', ' + s.size + ' px, line height ' + Math.round(s.line) + '%, tracking ' + Math.round(s.track * 10) / 10 + '%'); }
  });
  if (p.contentEditable !== 'plaintext-only') p.contentEditable = 'true';
  p.addEventListener('paste', function (e) { if (p.contentEditable === 'true') { e.preventDefault(); document.execCommand('insertText', false, (e.clipboardData || window.clipboardData).getData('text')); } });
});

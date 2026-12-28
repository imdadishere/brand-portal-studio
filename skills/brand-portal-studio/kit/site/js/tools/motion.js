/* Tool: how things move here. Plays the brand's own curves and times on the brand's own thing, never on a gray ball.
   Reads brand.motion: { "moves": [{ "id", "name", "ease": "cubic-bezier(...)", "ms": 320, "use": "Things that arrive", "from": "translate(-60%, 0)", "to": "none", "fade": true }], "svg": the thing that moves (default: the first logo file) } */
Portal.tool('motion', function (el, U) {
  var P = Portal, M = P.brand.motion || {}, L = M.moves || []; if (!L.length) return;
  var logo = ((P.brand.logos || [])[0] || { files: [] }).files[0], svg = M.svg || (logo && logo.svg) || '', s = { move: L[0].id, slow: false }, an = null;
  U.frame(el, '<div class="mo" style="width:min(34cqw,46cqh)"></div>', U.row('Move', U.choices('move', L.map(function (m) { return { id: m.id, name: m.name, note: m.ms + ' ms' }; }), 'Move')) + '<div class="row note" data-use></div>' + U.toggle('slow', 'Five times slower'), U.btn('play', 'Play it again') + U.btn('css', 'Copy as CSS', 1));
  var art = P.$('.mo', el); art.innerHTML = P.sized(svg, '100%', '100%');
  function cur() { return L.find(function (m) { return m.id === s.move; }); }
  function play() { var m = cur(), a = { transform: m.from || 'translate(-90%, 0)' }, b = { transform: m.to || 'none' }; if (m.fade) { a.opacity = 0; b.opacity = 1; } if (an) an.cancel(); if (art.animate) an = art.animate([a, b], { duration: m.ms * (s.slow ? 5 : 1), easing: m.ease, delay: 120, fill: 'backwards' }); }
  P.run(el, s, function (st, out, key) { var u = P.$('[data-use]', el), m = cur(); u.hidden = !m.use; u.textContent = m.use || ''; if (key) play(); }, { play: play, css: function (b) { var m = cur(); P.copyFrom(b, 'transition: transform ' + m.ms + 'ms ' + m.ease + ';'); } });
});

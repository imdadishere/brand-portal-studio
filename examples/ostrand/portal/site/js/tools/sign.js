/* Ostrand only: a sign for any quay. Follows page 10 of the guideline: line number on its color, one destination up to 14 letters, up to three icons, the arrow on the side it points to, always ferry green.
   Drawn on a canvas, so the preview and the saved file are the same picture. */
Portal.tool('sign', function (el, U) {
  var P = Portal, lines = P.brand.colors.find(function (g) { return g.name === 'Lines'; }).colors, to = ['Norhavn', 'Lille Eik', 'Sandvar', 'Tolm', 'Ytre Holm'], I = P.brand.icons.list, W = 2400, H = 520;
  var s = { line: lines[1].id, dest: 'Lille Eik', arrow: 'none', icons: ['bike', 'pets'] };
  var stage = U.frame(el, '<canvas width="' + W + '" height="' + H + '" role="img"></canvas>',
    U.row('Line', U.swatches('line', lines, 'Line'), 'line') + U.text('dest', 'Destination') + U.row('Arrow', U.seg('arrow', [['left', 'Left'], ['none', 'None'], ['right', 'Right']], 'Arrow')) +
    '<div class="row"><p class="row__name"><span>Icons, up to three</span><output data-out="n"></output></p><div class="sg" role="group" aria-label="Icons">' + I.map(function (i) { return '<button type="button" data-icon="' + i.id + '" title="' + i.name + '" aria-label="' + i.name + '">' + P.sized(i.svg, 24, 24) + '</button>'; }).join('') + '</div></div>', U.btn('png', 'Save PNG'));
  var c = P.$('canvas', el), x = c.getContext('2d'), input = P.$('[data-set=dest]', el), art = {}; input.maxLength = 14; stage.classList.add('sg-stage');
  Promise.all(I.map(function (i) { return P.picture(i.svg, '#FFFFFF').then(function (im) { art[i.id] = im; }); }).concat(document.fonts.load('700 expanded 100px Archivo'))).then(function () { go(); });
  function draw(st, out, key) {
    var l = P.color(s.line), i = lines.indexOf(l), left = s.arrow === 'left', pad = 110, box = H, at = left ? 360 : 0;
    if (key === 'line') { s.dest = to[i]; if (input === document.activeElement) input.blur(); }
    x.fillStyle = P.color('green').hex; x.fillRect(0, 0, W, H); x.fillStyle = '#FFFFFF'; x.strokeStyle = '#FFFFFF'; x.textBaseline = 'alphabetic';
    if (s.arrow !== 'none') { x.save(); x.translate(left ? 190 : W - 190, H / 2); if (left) x.scale(-1, 1); x.lineWidth = 44; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.moveTo(-90, 0); x.lineTo(90, 0); x.moveTo(20, -80); x.lineTo(100, 0); x.lineTo(20, 80); x.stroke(); x.restore(); }
    x.fillStyle = l.hex; x.fillRect(at, 0, box, H); x.fillStyle = '#FFFFFF'; x.textAlign = 'center'; x.font = '700 expanded 360px Archivo, Arial'; x.fillText(String(i + 1), at + box / 2, H / 2 + 128);
    var end = W - pad - (s.arrow === 'right' ? 270 : 0), size = 200, iw = s.icons.length * (size + 44); s.icons.forEach(function (id, n) { if (art[id]) x.drawImage(art[id], end - iw + 44 + n * (size + 44), (H - size) / 2, size, size); });
    var room = end - iw - (at + box + pad) - 30, px = 260; x.textAlign = 'left'; do { x.font = '700 expanded ' + px + 'px Archivo, Arial'; if ('letterSpacing' in x) x.letterSpacing = -.02 * px + 'px'; px -= 4; } while (x.measureText(s.dest).width > room && px > 90); x.fillText(s.dest, at + box + pad, H / 2 + px * .36); if ('letterSpacing' in x) x.letterSpacing = '0px';
    c.setAttribute('aria-label', 'Sign: line ' + (i + 1) + ', ' + s.dest + (s.icons.length ? ', with ' + s.icons.join(', ') : '') + (s.arrow === 'none' ? '' : ', arrow ' + s.arrow));
    out('n', s.icons.length); out('line', (i + 1) + ', ' + l.name); P.$$('[data-icon]', el).forEach(function (b) { var on = s.icons.indexOf(b.dataset.icon) >= 0; b.setAttribute('aria-pressed', on); b.disabled = !on && s.icons.length > 2; });
  }
  var go = P.run(el, s, draw, { png: function () { P.saveCanvas(c, 'ostrand-sign-' + (lines.indexOf(P.color(s.line)) + 1) + '-' + s.dest.toLowerCase().trim().replace(/\s+/g, '-') + '.png'); } });
  el.addEventListener('click', function (e) { var b = e.target.closest('[data-icon]'); if (!b) return; var n = s.icons.indexOf(b.dataset.icon); if (n >= 0) s.icons.splice(n, 1); else if (s.icons.length < 3) s.icons.push(b.dataset.icon); go(); });
});

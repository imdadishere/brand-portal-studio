/* Tool: which color can carry text on which. The brand's own pairs come first, the measured contrast decides the rest.
   Reads brand.colors and brand.pairs. Use: <div data-tool="contrast"></div>   Options: data-start="color-id", data-say="Your own sample sentence" */
Portal.tool('contrast', function (el, U) {
  var P = Portal, C = P.colors, pairs = P.brand.pairs || []; if (C.length < 2) return;
  var s = { ground: el.dataset.start || (pairs[0] && pairs[0].on) || C[0].id, text: '' }, was = '';
  var stage = U.frame(el, '<div class="ct"><p class="ct__big"></p><p class="ct__say"></p><p class="ct__read"><b></b><span></span></p></div>', U.row('Background', U.swatches('ground', C, 'Background'), 'ground') + '<div class="row"><p class="row__name"><span>' + P.t('Text people can read') + '</span></p><div data-ok></div></div><div class="row" data-norow><p class="row__name"><span>' + P.t('Only for large type and shapes') + '</span></p><div data-large></div></div>');
  var big = P.$('.ct__big', el), line = P.$('.ct__say', el), num = P.$('.ct__read b', el), why = P.$('.ct__read span', el);
  stage.style.containerType = 'inline-size'; P.$('.ct', el).style.cssText = 'place-self:stretch;display:flex;flex-direction:column;padding:clamp(1.25rem,5cqw,3rem)';
  big.style.cssText = 'font:var(--head-font);font-stretch:var(--head-stretch);font-size:clamp(2.25rem,9cqw,calc(96*var(--u)));line-height:1.02;letter-spacing:var(--head-track);text-wrap:balance'; line.style.cssText = 'margin-top:1.25rem;max-width:30em;font-size:1.125rem';
  P.$('.ct__read', el).style.cssText = 'margin-top:auto;padding-top:2rem;display:flex;align-items:flex-end;justify-content:space-between;gap:1.5rem'; num.style.cssText = 'font:var(--head-font);font-stretch:var(--head-stretch);font-size:clamp(2.25rem,11cqw,calc(112*var(--u)));line-height:.86;font-variant-numeric:tabular-nums'; why.style.cssText = 'max-width:17em;text-align:end;line-height:1.35';
  function down(n) { return (Math.floor(n * 10) / 10).toFixed(1); }                                      // a fail is never rounded up to a pass
  P.run(el, s, function (st, out) {
    if (was !== s.ground) { s.text = ''; was = s.ground; }
    var g = P.color(s.ground), mine = pairs.filter(function (p) { return p.on === g.id; }), all = C.filter(function (c) { return c.id !== g.id; }).map(function (c) { return { id: c.id, name: c.name, hex: c.hex, r: P.ratio(c.hex, g.hex), first: mine.findIndex(function (p) { return p.text === c.id; }) }; });
    all.sort(function (a, b) { return (a.first < 0 ? 99 : a.first) - (b.first < 0 ? 99 : b.first) || b.r - a.r; }); all.forEach(function (c) { c.note = down(c.r); });
    var ok = all.filter(function (c) { return c.r >= 4.5; }), large = all.filter(function (c) { return c.r < 4.5 && c.r >= 3; }), pick = all.find(function (c) { return c.id === s.text; }) || ok[0] || all[0], ink = P.inkOn(g.hex); s.text = pick.id;
    stage.style.backgroundColor = g.hex; big.style.color = line.style.color = pick.hex; num.style.color = why.style.color = ink; out('ground', g.name);
    big.textContent = pick.name + ' ' + P.t('on') + ' ' + g.name; line.textContent = el.dataset.say || P.t('Text this size has to be easy to read for everyone, on a good screen and on a bad one.'); num.textContent = down(pick.r);
    why.textContent = pick.first >= 0 ? (pick.r >= 4.5 ? P.t('One of our set pairs.') : P.t('One of our set pairs, for large type only.')) : pick.r >= 4.5 ? P.t('Easy to read at any size.') : pick.r >= 3 ? P.t('Large type only: from 24 px, or 19 px bold.') : P.t('Too faint for text.');
    P.$('[data-ok]', el).innerHTML = ok.length ? U.choices('text', ok) : '<p class="note">' + P.t('None of our colors. Use this one without text.') + '</p>'; P.$('[data-norow]', el).hidden = !large.length; P.$('[data-large]', el).innerHTML = U.choices('text', large);
  });
});

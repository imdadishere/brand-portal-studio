/* Tool: a real thing, taken apart. Pick a part and see where it sits. For emails, packaging, signs, ads, letterheads, screens.
   Use:
   <div data-tool="parts" data-label="Parts of an email">
     <img src="img/email.webp" width="1200" height="2400" alt="...">            (or an inline <svg>)
     <ol><li data-box="0 0 100 8" data-note="24 px high, 40 px from the edge">Logo</li> ... </ol>      data-box: left, top, width, height in percent of the picture
   </div> */
Portal.tool('parts', function (el, U) {
  var P = Portal, pic = P.$('img, svg', el), parts = P.$$('li', el).map(function (l, i) { return { id: String(i), name: l.textContent.trim(), note: l.dataset.note || '', box: (l.dataset.box || '0 0 100 100').split(/\s+/).map(Number) }; }); if (!pic || !parts.length) return;
  U.frame(el, '<div class="pa" tabindex="0" role="region" aria-label="' + P.esc(el.dataset.label || 'Picture') + '" style="position:absolute;inset:0;overflow:auto;overscroll-behavior:contain;display:flex;padding:clamp(1rem,4cqw,2.5rem)"><div style="position:relative;margin:auto;width:min(100%,' + (el.dataset.width || '34rem') + ')"><i style="position:absolute;z-index:1;pointer-events:none;border-radius:calc(var(--r-control)/2);box-shadow:0 0 0 2px var(--accent),0 0 0 200rem color-mix(in srgb,var(--softer) 72%,transparent);transition:left .4s var(--ease),top .4s var(--ease),width .4s var(--ease),height .4s var(--ease),opacity .25s"></i></div></div>', U.row(el.dataset.label || 'Parts', U.choices('i', parts, 'Part')) + '<div class="row note" data-note aria-live="polite"></div>');
  P.$$('.choices button span:nth-child(2)', el).forEach(function (n) { n.remove(); });
  var room = P.$('.pa', el), hold = room.firstElementChild, ring = P.$('i', hold); hold.style.overflow = 'clip'; hold.insertBefore(pic, ring); pic.style.width = '100%'; pic.style.height = 'auto'; pic.removeAttribute('loading'); var first = true;
  ring.style.opacity = 0; P.run(el, { i: el.dataset.start || '' }, function (s) {                                  // starts with the whole picture, nothing covered
    if (s.i === '') { P.$('[data-note]', el).textContent = 'Pick a part to see where it sits.'; first = false; return; }
    var p = parts[+s.i], b = p.box, n = P.$('[data-note]', el); ring.style.opacity = 1; ring.style.left = b[0] + '%'; ring.style.top = b[1] + '%'; ring.style.width = b[2] + '%'; ring.style.height = b[3] + '%'; n.hidden = !p.note; n.textContent = p.note;
    if (!first) { var h = hold.offsetHeight, y = hold.offsetTop + h * (b[1] + b[3] / 2) / 100 - room.clientHeight / 2; room.scrollTo({ top: y, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); } first = false;
  });
});

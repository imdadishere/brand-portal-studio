/* Icons for the menu and the buttons. Drawn for Brand Portal Studio, 20 by 20, one line weight. MIT, like the rest of the kit.
   Does the brand have its own icon set? Use that here instead: keep the names on the left, change the drawings. */
(function () {
  var I = {
    start: '<rect x="3" y="3" width="6" height="8" rx="1"/><rect x="11" y="3" width="6" height="5" rx="1"/><rect x="3" y="13" width="6" height="4" rx="1"/><rect x="11" y="10" width="6" height="7" rx="1"/>',
    logo: '<path d="M10 2.5 17 6.3v7.4l-7 3.8-7-3.8V6.3z"/><circle cx="10" cy="10" r="2.6"/>',
    color: '<path d="M10 2.6c3 3.3 5.2 6 5.2 8.8a5.2 5.2 0 0 1-10.4 0c0-2.8 2.2-5.5 5.2-8.8z"/><path d="M7.6 11.6A2.5 2.5 0 0 0 10 14"/>',
    type: '<path d="M4 6V4h12v2M10 4v12M7.5 16h5"/>',
    layout: '<rect x="3" y="3" width="14" height="14" rx="1.5"/><path d="M3 7.5h14M8 7.5V17"/>',
    icons: '<circle cx="6" cy="6" r="3"/><rect x="11.5" y="3" width="6" height="6" rx="1"/><path d="M6 11.5 9 17H3z"/><path d="M14.5 11.2v6M11.5 14.2h6"/>',
    illustration: '<path d="m12.6 4.2 3.2 3.2-8.4 8.4-4 .8.8-4z"/><path d="m10.8 6 3.2 3.2"/>',
    photo: '<rect x="2.5" y="4" width="15" height="12" rx="1.5"/><circle cx="7" cy="8" r="1.4"/><path d="m3 14.5 4.2-3.6 3 2.6 3.2-3.3 4.1 3.7"/>',
    pattern: '<path d="M3 3h4.7v4.7H3zM12.3 3H17v4.7h-4.7zM7.7 7.7h4.6v4.6H7.7zM3 12.3h4.7V17H3zM12.3 12.3H17V17h-4.7z"/>',
    motion: '<path d="M3 14C6 14 6.5 6 10 6s4 8 7 8"/><circle cx="10" cy="6" r="1.9"/>',
    sound: '<path d="M4 8v4M7 5.5v9M10 3v14M13 6.5v7M16 8.5v3"/>',
    voice: '<path d="M4.5 3.5h11a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5H9.6L6 16.8v-3.3H4.5A1.5 1.5 0 0 1 3 12V5a1.5 1.5 0 0 1 1.5-1.5z"/>',
    strategy: '<circle cx="10" cy="10" r="7.2"/><path d="m13.2 6.8-1.7 4.7-4.7 1.7 1.7-4.7z"/>',
    data: '<path d="M3 17h14M5.5 14v-4M10 14V4M14.5 14V7.5"/>',
    use: '<rect x="2.5" y="4" width="11" height="8.5" rx="1.2"/><rect x="11.5" y="7.5" width="6" height="9.5" rx="1.2" fill="var(--page, #fff)"/><path d="M5 16h4"/>',
    print: '<path d="M5 2.8h6.6L15 6.2v11H5z"/><path d="M11.4 3v3.4H15M7.5 10h5M7.5 13h5"/>',
    signs: '<path d="M10 2.5V17.5M4 4.5h10l2.5 2.5L14 9.5H4z"/>',
    product: '<rect x="2.5" y="3.5" width="15" height="13" rx="1.5"/><path d="M2.5 7h15M5 5.3h.01M7 5.3h.01"/>',
    people: '<circle cx="7.5" cy="7" r="2.8"/><path d="M2.5 16.5c.4-3 2.3-4.6 5-4.6s4.600 1.600 5 4.600M12.600 4.500a2.800 2.800 0 0 1 0 5M14.500 12.400c1.700.6 2.700 2 3 4.100"/>',
    ai: '<path d="M9 3.500 10.700 8.300 15.500 10l-4.800 1.700L9 16.500l-1.700-4.800L2.500 10l4.800-1.700zM15.800 2.800v3.600M14 4.600h3.600"/>',
    downloads: '<path d="M10 3v9.500M6.200 8.900 10 12.700l3.800-3.800M3.500 13v3.500h13V13"/>',
    find: '<circle cx="9" cy="9" r="5.500"/><path d="m13 13 4 4"/>',
    link: '<path d="M8.300 11.700a3 3 0 0 0 4.300 0l3-3a3 3 0 0 0-4.300-4.300l-1 1"/><path d="M11.700 8.300a3 3 0 0 0-4.300 0l-3 3a3 3 0 0 0 4.300 4.300l1-1"/>',
    fold: '<rect x="2.500" y="3.500" width="15" height="13" rx="1.500"/><path d="M7.500 3.500v13"/>',
    menu: '<path d="M3 6h14M3 10h14M3 14h14"/>',
    close: '<path d="m5 5 10 10M15 5 5 15"/>',
    more: '<path d="m7.500 4.500 5.500 5.500-5.500 5.500"/>',
    copy: '<rect x="7" y="7" width="10" height="10" rx="1.500"/><path d="M13 7V4.500A1.500 1.500 0 0 0 11.500 3h-7A1.500 1.500 0 0 0 3 4.500v7A1.500 1.500 0 0 0 4.500 13H7"/>',
    check: '<path d="m4 10.500 4 4 8-9"/>',
    play: '<path d="M6 3.800v12.400l10-6.200z"/>',
    info: '<circle cx="10" cy="10" r="7.200"/><path d="M10 9v4.500M10 6.500h.01"/>'
  };
  document.body.insertAdjacentHTML('afterbegin', '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' + Object.keys(I).map(function (k) {
    return '<symbol id="i-' + k + '" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + I[k] + '</symbol>'; }).join('') + '</defs></svg>');
})();

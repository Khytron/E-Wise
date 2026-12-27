/* ==========================================================================
   UM E-WISE — Inline SVG Icon Library
   All icons inherit color via currentColor so CSS controls styling.
   ========================================================================== */
(function () {
  'use strict';

  window.EWISE = window.EWISE || {};

  function svg(body, opts) {
    opts = opts || {};
    var viewBox = opts.viewBox || '0 0 24 24';
    var cls = opts.className ? ' class="' + opts.className + '"' : '';
    var size = opts.size ? ' width="' + opts.size + '" height="' + opts.size + '"' : '';
    var fill = opts.fill || 'none';
    var stroke = opts.stroke || 'currentColor';
    var sw = opts.strokeWidth || '2';
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + viewBox + '"' +
      size + cls +
      ' fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '"' +
      ' stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      body +
      '</svg>'
    );
  }

  window.EWISE.icons = {
    /* Brand mark: matches PDF "e-wise" logo (swooshing lowercase 'e' + leaf + plug + wordmark) */
    logo: function (opts) {
      return svg(
        /* Swooshing lowercase 'e' body in forest green */
        '<path d="M23.5 14.2c-0.8-2.2-3.2-3.9-6.6-3.9-4.5 0-8.1 3.2-8.1 7.6 0 4.3 3.4 7.3 8.1 7.3 3 0 5.4-1.2 6.8-3.1" fill="none" stroke="#1e5128" stroke-width="3.2" stroke-linecap="round"/>' +
        '<path d="M9.6 18.1c3.8-0.2 8.9-1.2 13.7-3.6" fill="none" stroke="#1e5128" stroke-width="2.6" stroke-linecap="round"/>' +
        /* Green leaf sprouting from top-right of the 'e' */
        '<path d="M22.2 11.4c1.2-3.9 4.8-6.4 8.6-6.2-0.1 3.8-2.5 7.4-6.4 8.2-0.9 0.2-1.7 0.1-2.2-0.2" fill="#3a9d3f" stroke="#1e5128" stroke-width="1.3" stroke-linejoin="round"/>' +
        '<path d="M22.7 11.8c1.9-1.8 4.2-3.5 6.8-5" fill="none" stroke="#d3f9d8" stroke-width="1.2" stroke-linecap="round"/>' +
        /* Tiny electric plug prong on upper right of the 'e' loop */
        '<path d="M27.4 13.9l2.4-2.1 2.2 2.4-2.4 2.1a2.4 2.4 0 0 1-2.2-2.4z" fill="#1e5128" stroke="none"/>' +
        '<path d="M29.6 11.9l1.3-1.2M31.3 13.6l1.3-1.2" fill="none" stroke="#1e5128" stroke-width="1.3" stroke-linecap="round"/>' +
        '<path d="M24.2 18.4c1.8 0.4 3.2-0.6 3.7-2.2" fill="none" stroke="#1e5128" stroke-width="1.6" stroke-linecap="round"/>' +
        /* Wordmark underneath */
        '<text x="20" y="34.5" text-anchor="middle" font-family="Plus Jakarta Sans, Inter, system-ui, sans-serif" font-size="7.6" font-weight="800" letter-spacing="-0.2" fill="#1e5128" stroke="none">e-wise</text>',
        opts || { viewBox: '0 0 40 38', stroke: 'none' }
      );
    },

    arrowRight: function (opts) {
      return svg('<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>', opts);
    },

    arrowLeft: function (opts) {
      return svg('<path d="M19 12H5"/><path d="m11 6-6 6 6 6"/>', opts);
    },

    back: function (opts) {
      return svg('<path d="m15 18-6-6 6-6"/>', opts);
    },

    recycle: function (opts) {
      return svg(
        '<path d="M7 19H4.8a1.8 1.8 0 0 1-1.56-2.7L6 11.5"/>' +
        '<path d="M11 19h8.2a1.8 1.8 0 0 0 1.55-2.72L19 13.2"/>' +
        '<path d="m14 16-3 3 3 3"/>' +
        '<path d="M8.3 8.5 10.4 4.8a1.8 1.8 0 0 1 3.12 0L16.5 10"/>' +
        '<path d="m13.5 10.2 3.1-.1-.9-3"/>' +
        '<path d="m3 12 3-1 1.2 3"/>',
        opts
      );
    },

    cart: function (opts) {
      return svg(
        '<circle cx="9" cy="20" r="1.5"/>' +
        '<circle cx="18" cy="20" r="1.5"/>' +
        '<path d="M2.5 3h3l2.2 11a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 1.95-1.55L22 7H6.4"/>',
        opts
      );
    },

    search: function (opts) {
      return svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/>', opts);
    },

    filter: function (opts) {
      return svg('<path d="M3 5h18l-7 8.2V19l-4 2v-7.8L3 5z"/>', opts);
    },

    pin: function (opts) {
      return svg(
        '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11z"/>' +
        '<circle cx="12" cy="10" r="2.4"/>',
        opts
      );
    },

    truck: function (opts) {
      return svg(
        '<path d="M2 6h12v10H2z"/>' +
        '<path d="M14 9h4l3 3.5V16h-7V9z"/>' +
        '<circle cx="6.5" cy="17.5" r="2"/>' +
        '<circle cx="17.5" cy="17.5" r="2"/>',
        opts
      );
    },

    checkCircle: function (opts) {
      return svg('<circle cx="12" cy="12" r="9.5"/><path d="m8 12.4 2.7 2.8 5.6-5.8"/>', opts);
    },

    docX: function (opts) {
      return svg(
        '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z"/>' +
        '<path d="M14 3v5h5"/>' +
        '<path d="m9.5 12.5 5 5"/>' +
        '<path d="m14.5 12.5-5 5"/>',
        opts
      );
    },

    eye: function (opts) {
      return svg(
        '<path d="M2.2 12S5.8 5.5 12 5.5 21.8 12 21.8 12 18.2 18.5 12 18.5 2.2 12 2.2 12z"/>' +
        '<circle cx="12" cy="12" r="2.8"/>',
        opts
      );
    },

    reportNew: function (opts) {
      return svg(
        '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z"/>' +
        '<path d="M14 3v5h5"/>' +
        '<path d="M12 11v6"/>' +
        '<path d="M9 14h6"/>',
        opts
      );
    },

    reportList: function (opts) {
      return svg(
        '<path d="M9 4h6a1 1 0 0 1 1 1v1H8V5a1 1 0 0 1 1-1z"/>' +
        '<path d="M8 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>' +
        '<path d="M8.5 11h7"/>' +
        '<path d="M8.5 15h5"/>',
        opts
      );
    },

    book: function (opts) {
      return svg(
        '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v17H6.5A2.5 2.5 0 0 0 4 22z"/>' +
        '<path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v17h5.5A2.5 2.5 0 0 1 20 22z"/>',
        opts
      );
    },

    news: function (opts) {
      return svg(
        '<path d="M4 5h13v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5z"/>' +
        '<path d="M17 9h3v9a3 3 0 0 1-3 3"/>' +
        '<path d="M7.5 9h6"/>' +
        '<path d="M7.5 13h6"/>' +
        '<path d="M7.5 17h4"/>',
        opts
      );
    },

    bulb: function (opts) {
      return svg(
        '<path d="M9 18h6"/>' +
        '<path d="M10 21h4"/>' +
        '<path d="M12 3a6.5 6.5 0 0 0-4 11.6c.7.6 1 1.3 1 2.1V18h6v-1.3c0-.8.4-1.5 1-2.1A6.5 6.5 0 0 0 12 3z"/>',
        opts
      );
    },

    folderUpload: function (opts) {
      return svg(
        '<path d="M3 7a2 2 0 0 1 2-2h4.2l2 2H19a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"/>' +
        '<path d="M12 16v-5"/>' +
        '<path d="m9.5 13.5 2.5-2.5 2.5 2.5"/>',
        opts
      );
    },

    camera: function (opts) {
      return svg(
        '<path d="M4 7h3l2-2.5h6L17 7h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z"/>' +
        '<circle cx="12" cy="13" r="3.5"/>',
        opts
      );
    },

    info: function (opts) {
      return svg(
        '<circle cx="12" cy="12" r="9.5"/>' +
        '<path d="M12 11.5V16"/>' +
        '<circle cx="12" cy="8" r="0.9" fill="currentColor" stroke="none"/>',
        opts
      );
    },

    alert: function (opts) {
      return svg(
        '<path d="M10.3 4.2 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0z"/>' +
        '<path d="M12 9.5v4.5"/>' +
        '<circle cx="12" cy="17.2" r="0.9" fill="currentColor" stroke="none"/>',
        opts
      );
    },

    phone: function (opts) {
      return svg(
        '<path d="M5.4 3.5h3.2l1.6 4.4-2.1 1.6a14.5 14.5 0 0 0 6.4 6.4l1.6-2.1 4.4 1.6v3.2A2 2 0 0 1 18.4 20.6C10.1 20.1 3.9 13.9 3.4 5.6A2 2 0 0 1 5.4 3.5z"/>',
        opts
      );
    },

    gamepad: function (opts) {
      return svg(
        '<path d="M6.5 8h11a4.5 4.5 0 0 1 4.4 5.4l-.8 3.6a2.5 2.5 0 0 1-4.2 1.2l-2-2H9.1l-2 2a2.5 2.5 0 0 1-4.2-1.2l-.8-3.6A4.5 4.5 0 0 1 6.5 8z"/>' +
        '<path d="M8 11v3"/>' +
        '<path d="M6.5 12.5h3"/>' +
        '<circle cx="15.5" cy="11.5" r="0.8" fill="currentColor" stroke="none"/>' +
        '<circle cx="17.6" cy="13.5" r="0.8" fill="currentColor" stroke="none"/>',
        opts
      );
    },

    menu: function (opts) {
      return svg('<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>', opts);
    },

    close: function (opts) {
      return svg('<path d="m6 6 12 12"/><path d="M18 6 6 18"/>', opts);
    },

    more: function (opts) {
      return svg(
        '<circle cx="5.5" cy="12" r="1.7" fill="currentColor" stroke="none"/>' +
        '<circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none"/>' +
        '<circle cx="18.5" cy="12" r="1.7" fill="currentColor" stroke="none"/>',
        opts
      );
    }
  };
})();

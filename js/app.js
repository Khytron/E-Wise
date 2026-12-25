/* ==========================================================================
   UM E-WISE — Hash Router & Application Shell Bootstrap
   ========================================================================== */
(function () {
  'use strict';

  window.EWISE = window.EWISE || {};
  window.EWISE.views = window.EWISE.views || {};

  var ROUTES = [
    { pattern: /^home$/, view: 'home', nav: null, hideChrome: true },
    { pattern: /^guide$/, view: 'guide', nav: 'guide', hideChrome: false },
    { pattern: /^recycle\/([^/]+)$/, view: 'recycle', nav: 'guide', hideChrome: false, keys: ['cat'] },
    { pattern: /^collection-points$/, view: 'collectionPoints', nav: 'guide', hideChrome: false },
    { pattern: /^recycle-complete$/, view: 'recycleComplete', nav: 'guide', hideChrome: false },
    { pattern: /^sell$/, view: 'sell', nav: 'guide', hideChrome: false },
    { pattern: /^post-success$/, view: 'postSuccess', nav: 'guide', hideChrome: false },
    { pattern: /^marketplace$/, view: 'marketplace', nav: 'marketplace', hideChrome: false },
    { pattern: /^marketplace\/([^/]+)$/, view: 'itemDetail', nav: 'marketplace', hideChrome: false, keys: ['id'] },
    { pattern: /^report$/, view: 'reportHub', nav: 'report', hideChrome: false },
    { pattern: /^report\/submit$/, view: 'reportSubmit', nav: 'report', hideChrome: false },
    { pattern: /^report\/success$/, view: 'reportSuccess', nav: 'report', hideChrome: false },
    { pattern: /^report\/list$/, view: 'reportList', nav: 'report', hideChrome: false },
    { pattern: /^report\/detail\/([^/]+)$/, view: 'reportDetail', nav: 'report', hideChrome: false, keys: ['id'] },
    { pattern: /^info$/, view: 'infoHub', nav: 'info', hideChrome: false },
    /* Static info sub-routes MUST stay above dynamic info/:cat */
    { pattern: /^info\/minigame$/, view: 'miniGame', nav: 'info', hideChrome: false },
    { pattern: /^info\/article\/([^/]+)$/, view: 'infoArticle', nav: 'info', hideChrome: false, keys: ['id'] },
    { pattern: /^info\/([^/]+)$/, view: 'infoCategory', nav: 'info', hideChrome: false, keys: ['cat'] }
  ];

  var currentRoute = null;

  function safeDecode(val) {
    try {
      return decodeURIComponent(val);
    } catch (err) {
      return val;
    }
  }

  function parseHash(rawHash) {
    var cleaned = String(rawHash || '').replace(/^#\/?/, '').trim();
    var pathPart = cleaned;
    var queryPart = '';
    var qIndex = cleaned.indexOf('?');
    if (qIndex !== -1) {
      pathPart = cleaned.slice(0, qIndex);
      queryPart = cleaned.slice(qIndex + 1);
    }
    pathPart = pathPart.replace(/\/+$/, '');
    if (!pathPart) pathPart = 'home';

    var query = {};
    if (queryPart) {
      var pairs = queryPart.split('&');
      for (var i = 0; i < pairs.length; i++) {
        var eq = pairs[i].indexOf('=');
        if (eq > 0) {
          query[safeDecode(pairs[i].slice(0, eq))] = safeDecode(pairs[i].slice(eq + 1));
        }
      }
    }

    for (var r = 0; r < ROUTES.length; r++) {
      var def = ROUTES[r];
      var match = def.pattern.exec(pathPart);
      if (match) {
        var params = Object.assign({}, query);
        if (def.keys) {
          for (var k = 0; k < def.keys.length; k++) {
            params[def.keys[k]] = safeDecode(match[k + 1]);
          }
        }
        return {
          path: pathPart,
          view: def.view,
          nav: def.nav,
          hideChrome: def.hideChrome,
          params: params
        };
      }
    }

    return {
      path: pathPart,
      view: null,
      nav: null,
      hideChrome: false,
      params: query
    };
  }

  function setMenuOpen(isOpen) {
    var navLinks = document.getElementById('ew-nav-links');
    var toggle = document.getElementById('ew-menu-toggle');
    var icons = window.EWISE.icons || {};
    if (!navLinks || !toggle) return;
    navLinks.classList.toggle('is-open', isOpen);
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    if (icons.menu && icons.close) {
      toggle.innerHTML = isOpen ? icons.close() : icons.menu();
    }
  }

  function updateChrome(routeInfo) {
    var header = document.getElementById('ew-header');
    var footer = document.getElementById('ew-footer');
    var hide = Boolean(routeInfo.hideChrome);

    if (header) header.hidden = hide;
    if (footer) footer.hidden = hide;
    document.body.classList.toggle('is-home', hide);

    var links = document.querySelectorAll('.ew-nav-link');
    for (var i = 0; i < links.length; i++) {
      var el = links[i];
      var active = Boolean(routeInfo.nav) && el.getAttribute('data-nav') === routeInfo.nav;
      el.classList.toggle('is-active', active);
      if (active) {
        el.setAttribute('aria-current', 'page');
      } else {
        el.removeAttribute('aria-current');
      }
    }

    setMenuOpen(false);
  }

  function renderFallback(appEl, title, message) {
    var esc = window.EWISE.utils ? window.EWISE.utils.escapeHtml : String;
    appEl.innerHTML =
      '<section class="ew-fallback">' +
      '<h1>' + esc(title) + '</h1>' +
      '<p>' + esc(message) + '</p>' +
      '<a href="#home" class="ew-btn ew-btn-orange">Back to Home</a>' +
      '</section>';
  }

  function render() {
    var appEl = document.getElementById('app');
    if (!appEl) return;

    var routeInfo = parseHash(window.location.hash);
    currentRoute = routeInfo;
    updateChrome(routeInfo);

    appEl.innerHTML = '';
    var views = window.EWISE.views || {};
    var viewFn = routeInfo.view ? views[routeInfo.view] : null;

    if (typeof viewFn === 'function') {
      try {
        viewFn(appEl, routeInfo.params);
      } catch (err) {
        console.error('[E-WISE] Error rendering view "' + routeInfo.view + '":', err);
        renderFallback(
          appEl,
          'Something went wrong',
          'We could not render this page right now. Please head back to Home and try again.'
        );
      }
    } else if (!routeInfo.view) {
      renderFallback(
        appEl,
        'Page not found',
        'That section does not exist in UM E-WISE. Use the navigation bar or return to the homepage.'
      );
    } else {
      renderFallback(
        appEl,
        'View loading',
        'The requested view ("' + routeInfo.view + '") is not registered yet.'
      );
    }

    appEl.classList.remove('ew-view-enter');
    void appEl.offsetWidth;
    appEl.classList.add('ew-view-enter');

    window.scrollTo(0, 0);
  }

  function go(target) {
    var clean = String(target || '#home').trim();
    if (!clean) clean = '#home';
    if (clean.charAt(0) !== '#') clean = '#' + clean.replace(/^\/+/, '');
    if (window.location.hash === clean) {
      render();
    } else {
      window.location.hash = clean;
    }
  }

  function initShell() {
    var logoEl = document.getElementById('ew-header-logo');
    var toggle = document.getElementById('ew-menu-toggle');
    var navLinks = document.getElementById('ew-nav-links');
    var icons = window.EWISE.icons || {};

    if (logoEl && icons.logo) {
      logoEl.innerHTML = icons.logo();
    }
    if (toggle && icons.menu) {
      toggle.innerHTML = icons.menu();
      toggle.addEventListener('click', function () {
        var expanded = toggle.getAttribute('aria-expanded') === 'true';
        setMenuOpen(!expanded);
      });
    }
    if (navLinks) {
      navLinks.addEventListener('click', function (ev) {
        if (ev.target && ev.target.closest('a')) {
          setMenuOpen(false);
        }
      });
    }
    document.addEventListener('click', function (ev) {
      if (!toggle || !navLinks) return;
      if (
        navLinks.classList.contains('is-open') &&
        !navLinks.contains(ev.target) &&
        !toggle.contains(ev.target)
      ) {
        setMenuOpen(false);
      }
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') {
        setMenuOpen(false);
      }
    });
  }

  function init() {
    initShell();
    window.addEventListener('hashchange', render);
    if (!window.location.hash) {
      try {
        if (window.history && typeof window.history.replaceState === 'function') {
          window.history.replaceState(null, '', '#home');
        } else {
          window.location.hash = '#home';
        }
      } catch (err) {
        window.location.hash = '#home';
      }
    }
    render();
  }

  window.EWISE.router = {
    go: go,
    render: render,
    current: function () {
      return currentRoute;
    },
    init: init
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

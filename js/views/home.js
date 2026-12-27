/* ==========================================================================
   UM E-WISE — Home, E-Waste Guide, Recycle Wizard, Collection Map & Complete
   Views registered on window.EWISE.views:
     - home(container)
     - guide(container)
     - recycle(container, params)
     - collectionPoints(container)
     - recycleComplete(container)
   ========================================================================== */
(function () {
  'use strict';

  window.EWISE = window.EWISE || {};
  window.EWISE.views = window.EWISE.views || {};

  function app() {
    return window.EWISE;
  }

  function esc(str) {
    var utils = app().utils;
    if (utils && typeof utils.escapeHtml === 'function') {
      return utils.escapeHtml(str == null ? '' : String(str));
    }
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function icon(name) {
    var icons = app().icons || {};
    return typeof icons[name] === 'function' ? icons[name]() : '';
  }

  function toast(msg, type) {
    var utils = app().utils;
    if (utils && typeof utils.showToast === 'function') {
      utils.showToast(msg, type || 'info');
    }
  }

  function go(route) {
    var router = app().router;
    var clean = String(route || 'home').replace(/^#/, '');
    if (router && typeof router.go === 'function') {
      router.go(clean);
    } else {
      window.location.hash = '#' + clean;
    }
  }

  function safeUrl(url) {
    var utils = app().utils;
    if (utils && typeof utils.safeUrl === 'function') {
      return utils.safeUrl(url);
    }
    var trimmed = String(url || '').trim();
    if (/^(https?:|mailto:)/i.test(trimmed)) return trimmed;
    return '#';
  }

  function getCategoryList() {
    var data = app().data || {};
    var cats = Array.isArray(data.CATEGORIES) ? data.CATEGORIES : [];
    return cats.filter(function (c) { return c && c.id !== 'other'; });
  }

  function getCategoryConfig(catId) {
    var data = app().data || {};
    if (typeof data.getCategory === 'function') {
      return data.getCategory(catId);
    }
    var cats = Array.isArray(data.CATEGORIES) ? data.CATEGORIES : [];
    var found = cats.find(function (c) { return c && c.id === catId; });
    if (found) return found;

    if (data.OTHER_CATEGORY) return data.OTHER_CATEGORY;

    return {
      id: 'other',
      label: 'Other Devices',
      fullTitle: 'Other Electronic Devices',
      image: '',
      warning: 'Do not crush, puncture, or dispose of electronic items or batteries in general campus bins. Keep any leaking or swollen batteries separated in a dry non-metal container.',
      steps: [
        {
          id: '1.1',
          title: 'Power off and unplug',
          shortLabel: 'Power off',
          description: 'Switch off the device completely, unplug it from the power outlet, and let it cool down before handling.'
        },
        {
          id: '1.2',
          title: 'Clear personal data (if applicable)',
          shortLabel: 'Clear data',
          description: 'If the device stores photos, documents, or account logins, back up what you need and perform a reset or remove storage media.'
        },
        {
          id: '1.3',
          title: 'Inspect battery & physical condition',
          shortLabel: 'Inspect condition',
          description: 'Check for damaged cables, cracked glass, or swollen batteries. Tape exposed battery terminals and keep damaged batteries separate.'
        },
        {
          id: '1.4',
          title: 'Check collection requirements',
          shortLabel: 'Check drop-off rules',
          description: 'Bundle loose cords together and verify whether the selected collection point accepts the item size and category.'
        }
      ]
    };
  }

  function getSelectedDeviceDisplay(catConfig) {
    var store = app().store;
    var saved = store && typeof store.getSelectedDevice === 'function'
      ? store.getSelectedDevice()
      : null;
    if (
      catConfig.id === 'other' &&
      saved &&
      saved.categoryId === 'other' &&
      saved.customName &&
      String(saved.customName).trim()
    ) {
      return String(saved.customName).trim();
    }
    return catConfig.fullTitle || catConfig.label || 'Electronic Device';
  }

  /* ------------------------------------------------------------------------
     Visual Mockup Builders for Recycle Steps (PDF Pages 3 & 4)
     ------------------------------------------------------------------------ */
  function buildStepVisual(step) {
    var mock = step.mockupType || step.mockup || '';
    if (mock === 'mobile-backup') {
      return (
        '<div class="recycle-mockup recycle-mockup-dark" aria-hidden="true">' +
          '<p class="recycle-mock-heading">Back up your data</p>' +
          '<div class="recycle-mock-rows">' +
            '<div class="recycle-mock-row" style="flex-direction:column;align-items:flex-start;gap:4px;padding:12px;">' +
              '<strong style="font-size:0.9rem;color:#fff;">Temporary cloud backup</strong>' +
              '<span style="font-size:0.74rem;color:#b8c4d4;line-height:1.35;">Back up unlimited data to cloud storage for up to 30 days or restore data you\'ve backed up.</span>' +
            '</div>' +
            '<div class="recycle-mock-row" style="flex-direction:column;align-items:flex-start;gap:4px;padding:12px;">' +
              '<strong style="font-size:0.9rem;color:#fff;">External storage backup</strong>' +
              '<span style="font-size:0.74rem;color:#b8c4d4;line-height:1.35;">Back up data to a USB storage device or computer before resetting.</span>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    if (mock === 'mobile-signout') {
      return (
        '<div class="recycle-mockup recycle-mockup-dark" aria-hidden="true">' +
          '<div class="recycle-mock-rows">' +
            '<div class="recycle-mock-row" style="padding:12px;">' +
              '<div><strong style="display:block;font-size:0.9rem;color:#fff;">Profile info</strong><span style="font-size:0.74rem;color:#b8c4d4;">Account ID &bull; Places &bull; Personal info</span></div>' +
            '</div>' +
            '<div class="recycle-mock-row" style="padding:12px;">' +
              '<div><strong style="display:block;font-size:0.9rem;color:#fff;">Family</strong><span style="font-size:0.74rem;color:#b8c4d4;">Share more with your family.</span></div>' +
            '</div>' +
            '<div class="recycle-mock-row" style="padding:12px;justify-content:center;border:1.5px solid #ef6f6f;background:rgba(239,111,111,0.14);">' +
              '<span style="color:#ff9e9e;font-weight:700;font-size:0.9rem;">&rarr; Sign out</span>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    if (mock === 'mobile-reset') {
      return (
        '<div class="recycle-mockup recycle-mockup-dark" aria-hidden="true">' +
          '<div class="recycle-mock-statusbar" style="border-bottom:1px solid rgba(255,255,255,0.12);padding-bottom:8px;margin-bottom:10px;"><span style="font-weight:700;font-size:0.95rem;color:#fff;">&lsaquo; Reset</span></div>' +
          '<div class="recycle-mock-row" style="flex-direction:column;align-items:flex-start;gap:4px;padding:12px;">' +
            '<strong style="font-size:0.9rem;color:#fff;">Factory data reset</strong>' +
            '<span style="font-size:0.74rem;color:#b8c4d4;line-height:1.35;">Reset your phone to its factory default settings. This will erase all data, including files and downloaded apps.</span>' +
          '</div>' +
        '</div>'
      );
    }

    if (mock === 'pc-backup') {
      return (
        '<div class="recycle-mockup" aria-hidden="true">' +
          '<div class="recycle-mock-win-titlebar">' +
            '<span>Windows Settings &rsaquo; Files backup</span>' +
            '<span class="recycle-mock-win-dots"><span></span><span></span><span></span></span>' +
          '</div>' +
          '<div class="recycle-mock-win-body">' +
            '<div class="recycle-mock-folders">' +
              '<div class="recycle-mock-folder">Desktop<span class="recycle-mock-folder-bar">Synced &#10003;</span></div>' +
              '<div class="recycle-mock-folder">Documents<span class="recycle-mock-folder-bar">Synced &#10003;</span></div>' +
              '<div class="recycle-mock-folder">Pictures<span class="recycle-mock-folder-bar">Synced &#10003;</span></div>' +
            '</div>' +
            '<div class="recycle-mock-progress"><span></span></div>' +
            '<div style="font-size:0.75rem;color:#4a5872;font-weight:600;">Backing up to OneDrive / External Drive (82%)</div>' +
          '</div>' +
        '</div>'
      );
    }

    if (mock === 'pc-accounts') {
      return (
        '<div class="recycle-mockup" aria-hidden="true">' +
          '<div class="recycle-mock-win-titlebar">' +
            '<span>Windows Settings &rsaquo; Accounts</span>' +
            '<span class="recycle-mock-win-dots"><span></span><span></span><span></span></span>' +
          '</div>' +
          '<div class="recycle-mock-win-body">' +
            '<div class="recycle-mock-account">' +
              '<span class="recycle-mock-avatar recycle-mock-avatar-blue">M</span>' +
              '<div class="recycle-mock-acct-meta">' +
                '<div class="recycle-mock-acct-name">Microsoft Account</div>' +
                '<div class="recycle-mock-acct-email">Administrator • Sync active</div>' +
              '</div>' +
              '<span class="recycle-mock-signout-pill">Remove</span>' +
            '</div>' +
            '<div class="recycle-mock-account" style="margin-bottom:0;">' +
              '<span class="recycle-mock-avatar recycle-mock-avatar-amber">B</span>' +
              '<div class="recycle-mock-acct-meta">' +
                '<div class="recycle-mock-acct-name">Browser Profiles &amp; Apps</div>' +
                '<div class="recycle-mock-acct-email">Chrome, Office, Steam, Cloud Drives</div>' +
              '</div>' +
              '<span class="recycle-mock-signout-pill">Sign out</span>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    if (mock === 'pc-reset') {
      return (
        '<div class="recycle-mockup" aria-hidden="true">' +
          '<div class="recycle-mock-win-titlebar">' +
            '<span>Reset this PC</span>' +
            '<span class="recycle-mock-win-dots"><span></span><span></span><span></span></span>' +
          '</div>' +
          '<div class="recycle-mock-win-body">' +
            '<p class="recycle-mock-heading" style="color:#1f2c47;margin-bottom:10px;">Choose an option</p>' +
            '<div class="recycle-mock-reset-options">' +
              '<div class="recycle-mock-option">' +
                '<strong>Keep my files</strong>' +
                '<span>Removes apps and settings, keeps personal files.</span>' +
              '</div>' +
              '<div class="recycle-mock-option is-picked">' +
                '<strong>Remove everything &#10003;</strong>' +
                '<span>Removes all personal files, apps, and settings before recycling.</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    if (step.image) {
      return (
        '<div class="recycle-step-photo">' +
          '<img src="' + esc(step.image) + '" alt="' + esc(step.title) + '" loading="lazy" onerror="this.parentNode.style.display=\'none\'">' +
        '</div>'
      );
    }

    return '';
  }

  /* ------------------------------------------------------------------------
     Stylized Mini Map Preview (for Step 2 Drop-off Card)
     ------------------------------------------------------------------------ */
  function buildMiniMapSvg() {
    return (
      '<svg viewBox="0 0 320 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Preview map of collection points near University of Malaya">' +
        '<rect width="320" height="150" fill="#eef2ed"/>' +
        '<polygon points="18,12 96,10 112,56 70,74 14,52" fill="#c7e4c1"/>' +
        '<polygon points="205,18 292,8 308,68 232,82" fill="#c7e4c1"/>' +
        '<polygon points="44,98 134,88 148,142 36,144" fill="#d5ebd0"/>' +
        '<path d="M-8,118 C62,92 128,128 210,96 C260,76 292,102 328,88" fill="none" stroke="#b5dcf3" stroke-width="14" stroke-linecap="round"/>' +
        '<path d="M-6,46 L328,62" stroke="#ffffff" stroke-width="8"/>' +
        '<path d="M148,-4 L126,156" stroke="#ffffff" stroke-width="8"/>' +
        '<path d="M226,-6 L196,156" stroke="#ffffff" stroke-width="5"/>' +
        '<path d="M0,104 L320,38" stroke="#f6e7b8" stroke-width="5"/>' +
        '<circle cx="136" cy="64" r="12" fill="rgba(47,111,222,0.22)"/>' +
        '<circle cx="136" cy="64" r="6" fill="#2f6fde" stroke="#ffffff" stroke-width="2"/>' +
        '<g transform="translate(86,44)"><path d="M0,-14 C-6,-14 -10,-10 -10,-4 C-10,3 0,12 0,12 C0,12 10,3 10,-4 C10,-10 6,-14 0,-14 Z" fill="#d94343" stroke="#fff" stroke-width="1.5"/><circle cy="-4" r="3" fill="#fff"/></g>' +
        '<g transform="translate(206,52)"><path d="M0,-14 C-6,-14 -10,-10 -10,-4 C-10,3 0,12 0,12 C0,12 10,3 10,-4 C10,-10 6,-14 0,-14 Z" fill="#d94343" stroke="#fff" stroke-width="1.5"/><circle cy="-4" r="3" fill="#fff"/></g>' +
        '<g transform="translate(244,116)"><path d="M0,-14 C-6,-14 -10,-10 -10,-4 C-10,3 0,12 0,12 C0,12 10,3 10,-4 C10,-10 6,-14 0,-14 Z" fill="#d94343" stroke="#fff" stroke-width="1.5"/><circle cy="-4" r="3" fill="#fff"/></g>' +
        '<rect x="10" y="10" width="90" height="22" rx="11" fill="rgba(255,255,255,0.92)"/>' +
        '<text x="55" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#26532b" font-family="system-ui, sans-serif">UM &amp; Klang Valley</text>' +
      '</svg>'
    );
  }

  /* ------------------------------------------------------------------------
     VIEW 1: home(container) — #home
     ------------------------------------------------------------------------ */
  window.EWISE.views.home = function (container) {
    container.innerHTML =
      '<section class="hero-page">' +
        '<div class="hero-layout">' +
          '<div class="hero-left">' +
            '<a class="hero-brand" href="#home" aria-label="UM E-WISE Home">' +
              '<span class="hero-logo-box">' + icon('logo') + '</span>' +
              '<span class="hero-brand-text">' +
                '<span class="hero-brand-title">UM E-WISE</span>' +
                '<span class="hero-brand-sub">UM Electronic Waste Management</span>' +
              '</span>' +
            '</a>' +
            '<span class="hero-eyebrow">University of Malaya</span>' +
            '<h1 class="hero-title">Small Devices, Big Environmental Impacts</h1>' +
            '<p class="hero-subtitle">Not sure what to do with your old electronics? We\'re here to help! Explore simple ways to manage your e-waste and take a small step towards a more sustainable future.</p>' +
            '<div class="hero-cta-group">' +
              '<a class="hero-cta" href="#guide">' +
                '<span>Get Started</span>' +
                icon('arrowRight') +
              '</a>' +
              '<nav class="hero-quick-links" aria-label="Quick links">' +
                '<a href="#marketplace">Marketplace</a>' +
                '<span class="hero-quick-sep" aria-hidden="true">&bull;</span>' +
                '<a href="#report">Report E-Waste</a>' +
                '<span class="hero-quick-sep" aria-hidden="true">&bull;</span>' +
                '<a href="#info">Information</a>' +
              '</nav>' +
            '</div>' +
          '</div>' +
          '<div class="hero-visual" aria-hidden="true">' +
            '<div class="hero-strip hero-strip-left">' +
              '<img class="hero-strip-img" src="assets/hero-pcb.jpg" alt="" onerror="this.style.display=\'none\'">' +
            '</div>' +
            '<div class="hero-strip hero-strip-right">' +
              '<img class="hero-strip-img" src="assets/hero-pcb.jpg" alt="" onerror="this.style.display=\'none\'">' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';
  };

  /* ------------------------------------------------------------------------
     VIEW 2: guide(container) — #guide
     ------------------------------------------------------------------------ */
  window.EWISE.views.guide = function (container) {
    var categories = getCategoryList();
    var store = app().store;
    var savedDevice = store && typeof store.getSelectedDevice === 'function'
      ? store.getSelectedDevice()
      : null;
    var savedAction = store && typeof store.getSelectedAction === 'function'
      ? store.getSelectedAction()
      : null;

    var selectedCat = savedDevice ? (savedDevice.categoryId || '') : '';
    var customName = (savedDevice && savedDevice.categoryId === 'other' && savedDevice.customName)
      ? String(savedDevice.customName)
      : '';

    var cardsHtml = categories.map(function (cat) {
      var active = selectedCat === cat.id;
      return (
        '<button type="button" class="guide-device-card' + (active ? ' is-selected' : '') + '" data-cat-id="' + esc(cat.id) + '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
          '<span class="guide-device-check" aria-hidden="true">' + icon('checkCircle') + '</span>' +
          '<span class="guide-device-thumb">' +
            '<img src="' + esc(cat.image) + '" alt="' + esc(cat.label) + '" onerror="this.style.display=\'none\'">' +
          '</span>' +
          '<span class="guide-device-label">' + esc(cat.label) + '</span>' +
        '</button>'
      );
    }).join('');

    container.innerHTML =
      '<section class="guide-page">' +
        '<header class="guide-header">' +
          '<h1 class="guide-title">Waste Less, Think Wise.</h1>' +
          '<p class="guide-subtitle">Turn unwanted electronics into opportunities for a greener tomorrow. Explore responsible disposal methods and make every device count.</p>' +
        '</header>' +

        '<section class="guide-card" id="guide-step-1" aria-labelledby="guide-step-1-heading">' +
          '<h2 class="guide-step-heading" id="guide-step-1-heading">' +
            '<span>Step 1 : Select your device</span>' +
            '<span class="guide-step-status" id="guide-selected-badge" hidden></span>' +
          '</h2>' +
          '<p class="guide-step-sub">Choose the type of electronic device you wish to manage.</p>' +
          '<div class="guide-device-grid">' + cardsHtml + '</div>' +
          '<div class="guide-other-bar' + (selectedCat === 'other' && customName.trim() ? ' is-selected' : '') + '" id="guide-other-bar">' +
            '<span class="guide-other-icon" aria-hidden="true">' + icon('more') + '</span>' +
            '<label class="guide-other-label" for="guide-other-input">Other Devices :</label>' +
            '<input id="guide-other-input" class="guide-other-input" type="text" maxlength="80" value="' + esc(customName) + '" placeholder="e.g. Router, Printer, Electric Kettle...">' +
            '<button type="button" class="guide-other-clear" id="guide-other-clear" aria-label="Clear custom device"' + (customName ? '' : ' hidden') + '>' + icon('close') + '</button>' +
          '</div>' +
        '</section>' +

        '<section class="guide-card" aria-labelledby="guide-step-2-heading">' +
          '<h2 class="guide-step-heading" id="guide-step-2-heading">' +
            '<span>Step 2 : Choose your preferred action</span>' +
          '</h2>' +
          '<p class="guide-step-sub">What would you like to do with your device?</p>' +
          '<div class="guide-action-list">' +
            '<button type="button" class="guide-action-row' + (savedAction === 'recycle' ? ' is-selected' : '') + '" data-action="recycle">' +
              '<span class="guide-action-icon" aria-hidden="true">' + icon('recycle') + '</span>' +
              '<span class="guide-action-body">' +
                '<span class="guide-action-title">Recycle</span>' +
                '<span class="guide-action-desc">For devices that are no longer useful or cannot be repaired.</span>' +
              '</span>' +
              '<span class="guide-action-arrow" aria-hidden="true">' + icon('arrowRight') + '</span>' +
            '</button>' +
            '<button type="button" class="guide-action-row' + (savedAction === 'resell' ? ' is-selected' : '') + '" data-action="resell">' +
              '<span class="guide-action-icon" aria-hidden="true">' + icon('cart') + '</span>' +
              '<span class="guide-action-body">' +
                '<span class="guide-action-title">Resell</span>' +
                '<span class="guide-action-desc">For working devices that are still in good condition and can be reused by others.</span>' +
              '</span>' +
              '<span class="guide-action-arrow" aria-hidden="true">' + icon('arrowRight') + '</span>' +
            '</button>' +
          '</div>' +
        '</section>' +
      '</section>';

    var step1Card = container.querySelector('#guide-step-1');
    var deviceButtons = container.querySelectorAll('.guide-device-card');
    var otherBar = container.querySelector('#guide-other-bar');
    var otherInput = container.querySelector('#guide-other-input');
    var otherClear = container.querySelector('#guide-other-clear');
    var selectedBadge = container.querySelector('#guide-selected-badge');
    var actionButtons = container.querySelectorAll('.guide-action-row');

    function syncSelectionUI() {
      deviceButtons.forEach(function (btn) {
        var isActive = selectedCat === btn.getAttribute('data-cat-id');
        btn.classList.toggle('is-selected', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });

      var hasOther = selectedCat === 'other' && customName.trim().length > 0;
      otherBar.classList.toggle('is-selected', hasOther);
      otherClear.hidden = otherInput.value.length === 0;

      if (selectedCat && selectedCat !== 'other') {
        var matched = categories.find(function (c) { return c.id === selectedCat; });
        selectedBadge.textContent = 'Selected: ' + (matched ? matched.label : selectedCat);
        selectedBadge.hidden = false;
      } else if (hasOther) {
        selectedBadge.textContent = 'Selected: ' + customName.trim();
        selectedBadge.hidden = false;
      } else {
        selectedBadge.hidden = true;
      }
    }

    function persistDevice() {
      if (store && typeof store.setSelectedDevice === 'function') {
        store.setSelectedDevice(selectedCat, selectedCat === 'other' ? customName.trim() : '');
      }
    }

    function pulseStep1() {
      step1Card.classList.remove('guide-card-attention');
      void step1Card.offsetWidth;
      step1Card.classList.add('guide-card-attention');
      step1Card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(function () {
        step1Card.classList.remove('guide-card-attention');
      }, 1500);
    }

    deviceButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectedCat = btn.getAttribute('data-cat-id') || '';
        customName = '';
        otherInput.value = '';
        persistDevice();
        syncSelectionUI();
      });
    });

    otherInput.addEventListener('input', function () {
      customName = otherInput.value;
      if (customName.trim().length > 0) {
        selectedCat = 'other';
      } else if (selectedCat === 'other') {
        selectedCat = '';
      }
      persistDevice();
      syncSelectionUI();
    });

    otherBar.addEventListener('click', function (e) {
      if (e.target !== otherClear && !otherClear.contains(e.target)) {
        otherInput.focus();
      }
    });

    otherClear.addEventListener('click', function () {
      customName = '';
      otherInput.value = '';
      if (selectedCat === 'other') selectedCat = '';
      persistDevice();
      syncSelectionUI();
      otherInput.focus();
    });

    actionButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var action = btn.getAttribute('data-action');
        var hasValidDevice = (selectedCat && selectedCat !== 'other') ||
          (selectedCat === 'other' && customName.trim().length > 0);

        if (!hasValidDevice) {
          toast('Please select your device in Step 1 first.', 'error');
          pulseStep1();
          return;
        }

        actionButtons.forEach(function (b) { b.classList.remove('is-selected'); });
        btn.classList.add('is-selected');

        persistDevice();
        if (store && typeof store.setSelectedAction === 'function') {
          store.setSelectedAction(action);
        }

        if (action === 'recycle') {
          go('recycle/' + encodeURIComponent(selectedCat));
        } else {
          go('sell');
        }
      });
    });

    syncSelectionUI();
  };

  /* ------------------------------------------------------------------------
     VIEW 3: recycle(container, params) — #recycle/:cat
     Progressive step-by-step unlock matching designer's Malay note!
     ------------------------------------------------------------------------ */
  window.EWISE.views.recycle = function (container, params) {
    var catParam = (params && params.cat) ? decodeURIComponent(String(params.cat)) : 'mobile';
    var catConfig = getCategoryConfig(catParam);
    var deviceLabel = getSelectedDeviceDisplay(catConfig);
    var steps = Array.isArray(catConfig.steps) ? catConfig.steps : [];
    var store = app().store;

    if (store && typeof store.setSelectedAction === 'function') {
      store.setSelectedAction('recycle');
    }

    var state = {
      maxUnlocked: 0,
      expandedIndex: 0,
      completed: {},
      lastRevealed: -1
    };

    var totalNodes = steps.length + 1;

    function getStepThumbHtml() {
      if (catConfig.image && !catConfig.isOther && catConfig.id !== 'other') {
        return '<img src="' + esc(catConfig.image) + '" alt="' + esc(catConfig.label || deviceLabel) + '" onerror="this.style.display=\'none\'">';
      }
      return icon('recycle');
    }

    container.innerHTML =
      '<section class="recycle-page">' +
        '<a class="recycle-back-link" href="#guide">' + icon('arrowLeft') + '<span>Back to E-Waste Guide</span></a>' +
        '<header class="recycle-header">' +
          '<h1 class="recycle-title">Recycle Responsibly.</h1>' +
          '<p class="recycle-subtitle">Follow our simple step-by-step guide to prepare your electronic device for responsible recycling.</p>' +
        '</header>' +

        '<div class="recycle-summary-card">' +
          '<div class="recycle-summary-left">' +
            '<div class="recycle-summary-thumb">' + getStepThumbHtml() + '</div>' +
            '<div>' +
              '<div class="recycle-summary-eyebrow">Your Selected Device</div>' +
              '<p class="recycle-summary-cat">Category : ' + esc(deviceLabel) + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="recycle-summary-right">' +
            '<span class="recycle-action-pill">' + icon('recycle') + '<span>Recycle</span></span>' +
            '<a class="recycle-change-link" href="#guide">Change device</a>' +
          '</div>' +
        '</div>' +

        '<div class="recycle-grid">' +
          '<div class="recycle-steps-col" id="recycle-steps-col"></div>' +
          '<aside class="recycle-sidebar">' +
            '<div class="recycle-progress-card">' +
              '<h2 class="recycle-progress-title">Your Recycling Progress</h2>' +
              '<p class="recycle-progress-meta" id="recycle-progress-meta"></p>' +
              '<ol class="recycle-timeline" id="recycle-timeline"></ol>' +
            '</div>' +
            '<div class="recycle-warning-card" role="note" aria-label="Safety warning">' +
              '<span class="recycle-warning-icon" aria-hidden="true">' + icon('alert') + '</span>' +
              '<div>' +
                '<h3 class="recycle-warning-title">Important Safety Reminder</h3>' +
                '<p class="recycle-warning-text">' + esc(catConfig.warning || 'Handle batteries and sharp components with care. Never dispose of electronics in general waste bins.') + '</p>' +
              '</div>' +
            '</div>' +
          '</aside>' +
        '</div>' +
      '</section>';

    var stepsCol = container.querySelector('#recycle-steps-col');
    var timelineEl = container.querySelector('#recycle-timeline');
    var progressMeta = container.querySelector('#recycle-progress-meta');

    function renderTimeline() {
      var doneCount = Object.keys(state.completed).length;
      if (state.maxUnlocked >= steps.length) {
        progressMeta.textContent = 'Step 2 unlocked — choose collection method';
      } else {
        progressMeta.textContent = 'Step ' + (doneCount + 1) + ' of ' + totalNodes + ' • ' + doneCount + ' completed';
      }

      var itemsHtml = steps.map(function (step, idx) {
        var isCompleted = Boolean(state.completed[idx]);
        var isUnlocked = idx <= state.maxUnlocked;
        var isActive = isUnlocked && !isCompleted && idx === state.maxUnlocked;
        var cls = 'recycle-timeline-item';
        if (isCompleted) cls += ' is-completed';
        if (isActive) cls += ' is-active';
        if (isUnlocked) cls += ' is-unlocked';

        return (
          '<li class="' + cls + '">' +
            '<button type="button" class="recycle-timeline-btn" data-jump-idx="' + idx + '"' + (isUnlocked ? '' : ' disabled') + '>' +
              '<span class="recycle-timeline-node">' + (isCompleted ? icon('checkCircle') : esc(step.id)) + '</span>' +
              '<span class="recycle-timeline-text">' +
                '<span class="recycle-timeline-code">Step ' + esc(step.id) + '</span>' +
                '<span class="recycle-timeline-label">' + esc(step.shortLabel || step.title) + '</span>' +
              '</span>' +
            '</button>' +
          '</li>'
        );
      }).join('');

      var methodUnlocked = state.maxUnlocked >= steps.length;
      itemsHtml +=
        '<li class="recycle-timeline-item' + (methodUnlocked ? ' is-active is-unlocked' : '') + '">' +
          '<button type="button" class="recycle-timeline-btn" data-jump-idx="' + steps.length + '"' + (methodUnlocked ? '' : ' disabled') + '>' +
            '<span class="recycle-timeline-node">2.0</span>' +
            '<span class="recycle-timeline-text">' +
              '<span class="recycle-timeline-code">Step 2.0</span>' +
              '<span class="recycle-timeline-label">Collection point</span>' +
            '</span>' +
          '</button>' +
        '</li>';

      timelineEl.innerHTML = itemsHtml;

      timelineEl.querySelectorAll('.recycle-timeline-btn:not(:disabled)').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var targetIdx = parseInt(btn.getAttribute('data-jump-idx'), 10);
          if (targetIdx === steps.length) {
            var methodEl = stepsCol.querySelector('#recycle-method-card');
            if (methodEl) methodEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            state.expandedIndex = targetIdx;
            renderSteps();
            var targetCard = stepsCol.querySelector('[data-step-idx="' + targetIdx + '"]');
            if (targetCard) targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        });
      });
    }

    function renderSteps(scrollToIdx) {
      var html = '<h2 class="recycle-section-label">Step 1 : Prepare Your Device</h2>' +
        '<p class="guide-step-sub" style="margin-top:-6px;">Before sending your device for recycling, complete these preparation steps.</p>';

      for (var i = 0; i <= Math.min(state.maxUnlocked, steps.length - 1); i++) {
        var step = steps[i];
        var isCompleted = Boolean(state.completed[i]);
        var isExpanded = state.expandedIndex === i;
        var isNew = state.lastRevealed === i;
        var isLastPrep = i === steps.length - 1;
        var nextLabel = isLastPrep ? 'Choose Collection Method' : 'Next Step';

        var cardCls = 'recycle-step-card';
        if (isCompleted) cardCls += ' is-completed';
        if (isExpanded && !isCompleted) cardCls += ' is-active';
        if (isNew) cardCls += ' is-reveal';

        html +=
          '<article class="' + cardCls + '" data-step-idx="' + i + '">' +
            '<button type="button" class="recycle-step-header" data-toggle-idx="' + i + '" aria-expanded="' + (isExpanded ? 'true' : 'false') + '">' +
              '<span class="recycle-step-header-left">' +
                '<span class="recycle-step-badge">' + (isCompleted ? icon('checkCircle') : esc(step.id)) + '</span>' +
                '<h3 class="recycle-step-title">Step ' + esc(step.id) + ' : ' + esc(step.title) + '</h3>' +
              '</span>' +
              '<span class="recycle-step-toggle">' + (isExpanded ? (isCompleted ? 'Hide' : 'Current') : 'Review') + '</span>' +
            '</button>';

        if (isExpanded) {
          html +=
            '<div class="recycle-step-body">' +
              '<p class="recycle-step-desc">' + esc(step.description) + '</p>' +
              buildStepVisual(step) +
              '<div class="recycle-step-actions">' +
                (isCompleted
                  ? '<span class="recycle-done-pill">' + icon('checkCircle') + '<span>Completed</span></span>'
                  : '<button type="button" class="recycle-next-btn" data-complete-idx="' + i + '"><span>' + nextLabel + '</span>' + icon('arrowRight') + '</button>'
                ) +
              '</div>' +
            '</div>';
        }

        html += '</article>';
      }

      if (state.maxUnlocked >= steps.length) {
        var methodNew = state.lastRevealed === steps.length;
        html +=
          '<section class="recycle-method-card' + (methodNew ? ' is-reveal' : '') + '" id="recycle-method-card">' +
            '<h2 class="recycle-method-title">Step 2 : Choose Your Collection Method</h2>' +
            '<div class="recycle-method-grid">' +
              '<div class="recycle-method-box">' +
                '<h3>' + icon('pin') + '<span>Nearby collection point</span></h3>' +
                '<p>Drop off your prepared device at authorised e-waste centres around University of Malaya, PJ, KL, or Cyberjaya.</p>' +
                '<div class="recycle-mini-map">' + buildMiniMapSvg() + '</div>' +
                '<a class="recycle-method-btn" href="#collection-points">' +
                  '<span>Drop off</span>' + icon('arrowRight') +
                '</a>' +
              '</div>' +
              '<div class="recycle-method-box">' +
                '<h3>' + icon('truck') + '<span>Arrange a pick-up/delivery</span></h3>' +
                '<p>Prefer doorstep collection? Share your details and our partner collector will confirm a pick-up slot.</p>' +
                '<form class="recycle-pickup-form" id="recycle-pickup-form" novalidate>' +
                  '<div class="recycle-field">' +
                    '<label for="pickup-name">Name *</label>' +
                    '<input id="pickup-name" class="recycle-input" type="text" placeholder="Full name" required>' +
                    '<span class="recycle-field-error" id="err-pickup-name" hidden></span>' +
                  '</div>' +
                  '<div class="recycle-field">' +
                    '<label for="pickup-phone">No. phone *</label>' +
                    '<div class="recycle-phone-wrap" id="pickup-phone-wrap">' +
                      '<span class="recycle-phone-prefix">+60</span>' +
                      '<input id="pickup-phone" class="recycle-input" type="tel" placeholder="12-345 6789" required>' +
                    '</div>' +
                    '<span class="recycle-field-error" id="err-pickup-phone" hidden></span>' +
                  '</div>' +
                  '<div class="recycle-field">' +
                    '<label for="pickup-address">Address (Required)*</label>' +
                    '<textarea id="pickup-address" class="recycle-textarea" placeholder="College / street address, postcode, city" required></textarea>' +
                    '<span class="recycle-field-error" id="err-pickup-address" hidden></span>' +
                  '</div>' +
                  '<button type="submit" class="recycle-method-btn">' +
                    '<span>Book now</span>' + icon('arrowRight') +
                  '</button>' +
                '</form>' +
              '</div>' +
            '</div>' +
          '</section>';
      }

      stepsCol.innerHTML = html;

      stepsCol.querySelectorAll('[data-toggle-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var idx = parseInt(btn.getAttribute('data-toggle-idx'), 10);
          state.expandedIndex = (state.expandedIndex === idx) ? -1 : idx;
          state.lastRevealed = -1;
          renderSteps();
        });
      });

      stepsCol.querySelectorAll('[data-complete-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var idx = parseInt(btn.getAttribute('data-complete-idx'), 10);
          state.completed[idx] = true;
          var nextIdx = idx + 1;
          if (nextIdx > state.maxUnlocked) {
            state.maxUnlocked = nextIdx;
          }
          state.lastRevealed = nextIdx;
          state.expandedIndex = nextIdx < steps.length ? nextIdx : -1;
          renderTimeline();
          renderSteps(nextIdx);
        });
      });

      var pickupForm = stepsCol.querySelector('#recycle-pickup-form');
      if (pickupForm) {
        bindPickupForm(pickupForm);
      }

      if (typeof scrollToIdx === 'number') {
        window.requestAnimationFrame(function () {
          var target = scrollToIdx >= steps.length
            ? stepsCol.querySelector('#recycle-method-card')
            : stepsCol.querySelector('[data-step-idx="' + scrollToIdx + '"]');
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        });
      }
    }

    function bindPickupForm(form) {
      var nameInput = form.querySelector('#pickup-name');
      var phoneInput = form.querySelector('#pickup-phone');
      var phoneWrap = form.querySelector('#pickup-phone-wrap');
      var addressInput = form.querySelector('#pickup-address');

      var errName = form.querySelector('#err-pickup-name');
      var errPhone = form.querySelector('#err-pickup-phone');
      var errAddress = form.querySelector('#err-pickup-address');

      function clearFieldError(inputEl, errEl) {
        inputEl.classList.remove('is-invalid');
        errEl.hidden = true;
        errEl.textContent = '';
      }

      nameInput.addEventListener('input', function () { clearFieldError(nameInput, errName); });
      phoneInput.addEventListener('input', function () { clearFieldError(phoneWrap, errPhone); });
      addressInput.addEventListener('input', function () { clearFieldError(addressInput, errAddress); });

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = nameInput.value.trim();
        var phoneRaw = phoneInput.value.trim();
        var phoneDigits = phoneRaw.replace(/\D/g, '');
        var address = addressInput.value.trim();
        var valid = true;

        if (!name) {
          nameInput.classList.add('is-invalid');
          errName.textContent = 'Please enter your name.';
          errName.hidden = false;
          valid = false;
        }
        if (!phoneRaw || phoneDigits.length < 8) {
          phoneWrap.classList.add('is-invalid');
          errPhone.textContent = 'Please enter a valid phone number (min 8 digits).';
          errPhone.hidden = false;
          valid = false;
        }
        if (!address) {
          addressInput.classList.add('is-invalid');
          errAddress.textContent = 'Please enter your pick-up address.';
          errAddress.hidden = false;
          valid = false;
        }

        if (!valid) {
          toast('Please complete all required pick-up details.', 'error');
          return;
        }

        var normalizedPhone = phoneRaw.indexOf('+60') === 0 ? phoneRaw : '+60 ' + phoneRaw;

        if (store && typeof store.setRecycleCompletion === 'function') {
          store.setRecycleCompletion({
            method: 'pickup',
            device: deviceLabel,
            categoryId: catConfig.id,
            name: name,
            phone: normalizedPhone,
            address: address,
            completedAt: new Date().toISOString()
          });
        }

        toast('Pick-up booking confirmed!', 'success');
        go('recycle-complete');
      });
    }

    renderTimeline();
    renderSteps();
  };

  /* ------------------------------------------------------------------------
     VIEW 4: collectionPoints(container) — #collection-points
     ------------------------------------------------------------------------ */
  window.EWISE.views.collectionPoints = function (container) {
    var data = app().data || {};
    var store = app().store;
    var points = Array.isArray(data.COLLECTION_POINTS) ? data.COLLECTION_POINTS : [];

    var savedDevice = store && typeof store.getSelectedDevice === 'function'
      ? store.getSelectedDevice()
      : null;
    var backRoute = savedDevice && savedDevice.categoryId
      ? 'recycle/' + encodeURIComponent(savedDevice.categoryId)
      : 'guide';
    var deviceLabel = savedDevice
      ? getSelectedDeviceDisplay(getCategoryConfig(savedDevice.categoryId))
      : 'Electronic Device';

    var query = '';
    var activeId = points.length ? points[0].id : null;

    function getMapCoords(pt, idx) {
      var x = typeof pt.x === 'number' ? pt.x : (25 + (idx * 17) % 60);
      var y = typeof pt.y === 'number' ? pt.y : (25 + (idx * 23) % 55);
      return {
        cx: Math.max(40, Math.min(960, x * 10)),
        cy: Math.max(55, Math.min(485, y * 5.2))
      };
    }

    function getPointHours(pt) {
      return pt.hours || pt.operatingHours || 'Contact for hours';
    }

    function getPointPhone(pt) {
      return pt.phone || pt.contact || 'Not listed';
    }

    function getPointType(pt) {
      return pt.serviceType || pt.type || 'Drop-off Centre';
    }

    function getPointUrl(pt) {
      var raw = pt.mapsUrl || pt.directionsUrl || pt.url ||
        ('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(pt.name + ' ' + (pt.address || '')));
      return safeUrl(raw);
    }

    function matchesQuery(pt) {
      if (!query) return true;
      var haystack = [pt.name, pt.address, getPointType(pt), getPointHours(pt), pt.accepted || '', pt.city || '', pt.area || ''].join(' ').toLowerCase();
      return haystack.indexOf(query.toLowerCase()) !== -1;
    }

    function buildFullMapSvg() {
      var pinsHtml = points.map(function (pt, idx) {
        var pos = getMapCoords(pt, idx);
        var label = pt.shortName || pt.name || ('Point ' + (idx + 1));
        var labelWidth = Math.max(92, Math.min(200, label.length * 6.8 + 18));
        var labelX = pos.cx > 760 ? -labelWidth + 14 : -labelWidth / 2;
        if (pos.cx < 120) labelX = -14;

        return (
          '<g class="map-pin" tabindex="0" role="button" data-pin-id="' + esc(pt.id) + '" aria-label="View ' + esc(pt.name) + '" transform="translate(' + pos.cx + ',' + pos.cy + ')">' +
            '<ellipse cx="0" cy="4" rx="11" ry="4.5" fill="rgba(31,44,71,0.2)"/>' +
            '<path d="M0,-32 C-12,-32 -20,-24 -20,-13 C-20,0 0,10 0,10 C0,10 20,0 20,-13 C20,-24 12,-32 0,-32 Z" fill="#d94343" stroke="#ffffff" stroke-width="3"/>' +
            '<circle cx="0" cy="-14" r="6" fill="#ffffff"/>' +
            '<g transform="translate(' + labelX + ', -58)">' +
              '<rect width="' + labelWidth + '" height="22" rx="11" fill="rgba(255,255,255,0.96)" stroke="#cbd5df" stroke-width="1.2"/>' +
              '<text x="' + (labelWidth / 2) + '" y="14.5" text-anchor="middle" font-size="11" font-weight="700" fill="#1f2c47" font-family="system-ui, sans-serif">' + esc(label.slice(0, 24)) + '</text>' +
            '</g>' +
          '</g>'
        );
      }).join('');

      return (
        '<svg class="map-svg" viewBox="0 0 1000 520" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Interactive map showing e-waste collection points across University of Malaya, Petaling Jaya, Kuala Lumpur, and Cyberjaya">' +
          '<rect width="1000" height="520" fill="#eff3ed"/>' +
          '<!-- Parks & Green Spaces -->' +
          '<polygon points="40,28 245,18 270,150 180,192 52,160" fill="#cce6c5"/>' +
          '<polygon points="360,18 525,22 505,135 375,118" fill="#d5ecd0"/>' +
          '<polygon points="735,34 955,22 970,175 790,198" fill="#cce6c5"/>' +
          '<polygon points="62,330 295,305 335,465 92,485" fill="#d5ecd0"/>' +
          '<polygon points="650,350 915,320 948,478 690,492" fill="#c7e4c1"/>' +
          '<!-- Subtle District Blocks -->' +
          '<rect x="295" y="155" width="110" height="82" rx="10" fill="#e4e9e4"/>' +
          '<rect x="460" y="210" width="135" height="90" rx="10" fill="#e4e9e4"/>' +
          '<rect x="640" y="150" width="115" height="72" rx="10" fill="#e4e9e4"/>' +
          '<rect x="380" y="340" width="145" height="86" rx="10" fill="#e4e9e4"/>' +
          '<!-- River & Lake -->' +
          '<path d="M-20,395 C120,340 245,420 405,340 C560,262 665,330 820,255 C905,214 960,238 1020,224" fill="none" stroke="#b6def5" stroke-width="34" stroke-linecap="round"/>' +
          '<ellipse cx="835" cy="410" rx="54" ry="26" fill="#b6def5"/>' +
          '<!-- Major Roads & Highways -->' +
          '<path d="M-10,238 L1010,206" stroke="#ffffff" stroke-width="18"/>' +
          '<path d="M-10,238 L1010,206" stroke="#f2e4b6" stroke-width="10"/>' +
          '<path d="M270,-10 L235,530" stroke="#ffffff" stroke-width="14"/>' +
          '<path d="M490,-10 L435,530" stroke="#ffffff" stroke-width="16"/>' +
          '<path d="M490,-10 L435,530" stroke="#f7efd2" stroke-width="8"/>' +
          '<path d="M720,-10 L615,530" stroke="#ffffff" stroke-width="12"/>' +
          '<path d="M-10,130 L1010,335" stroke="#ffffff" stroke-width="10"/>' +
          '<path d="M120,530 L850,-10" stroke="#ffffff" stroke-width="10"/>' +
          '<!-- District / Road Labels -->' +
          '<text x="155" y="102" font-size="13" font-weight="700" fill="#4f7c54" opacity="0.8" text-anchor="middle" font-family="system-ui, sans-serif">PETALING JAYA</text>' +
          '<text x="835" y="112" font-size="13" font-weight="700" fill="#4f7c54" opacity="0.8" text-anchor="middle" font-family="system-ui, sans-serif">KUALA LUMPUR</text>' +
          '<text x="705" y="365" font-size="12" font-weight="700" fill="#4f7c54" opacity="0.78" text-anchor="middle" font-family="system-ui, sans-serif">BUKIT JALIL</text>' +
          '<text x="480" y="492" font-size="12" font-weight="700" fill="#4f7c54" opacity="0.78" text-anchor="middle" font-family="system-ui, sans-serif">CYBERJAYA</text>' +
          '<text x="530" y="210" font-size="10.5" font-weight="700" fill="#8b7a44" font-family="system-ui, sans-serif">FEDERAL HWY</text>' +
          '<text x="454" y="148" font-size="10.5" font-weight="700" fill="#8b7a44" transform="rotate(-84 454 148)" font-family="system-ui, sans-serif">JLN UNIVERSITI</text>' +
          '<!-- You Are Here (University of Malaya) -->' +
          '<g transform="translate(315, 198)">' +
            '<circle class="map-you-pulse" r="16" fill="#2f6fde"/>' +
            '<circle r="11" fill="rgba(47,111,222,0.22)"/>' +
            '<circle r="7" fill="#2f6fde" stroke="#ffffff" stroke-width="2.5"/>' +
            '<rect x="-56" y="14" width="112" height="20" rx="10" fill="#2f6fde"/>' +
            '<text x="0" y="27.5" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff" font-family="system-ui, sans-serif">You are here (UM)</text>' +
          '</g>' +
          pinsHtml +
        '</svg>'
      );
    }

    container.innerHTML =
      '<section class="map-page">' +
        '<a class="recycle-back-link" href="#' + esc(backRoute) + '">' + icon('arrowLeft') + '<span>Back</span></a>' +
        '<header class="map-header">' +
          '<h1 class="map-title">Nearby Collection Point</h1>' +
          '<p class="map-subtitle">Locate available e-waste collection point around UM or your preferred area.</p>' +
        '</header>' +

        '<div class="map-search-bar">' +
          '<span class="map-search-icon" aria-hidden="true">' + icon('search') + '</span>' +
          '<input id="map-search-input" class="map-search-input" type="search" placeholder="Search collection points..." aria-label="Search collection points">' +
          '<button type="button" id="map-search-clear" class="map-search-clear" aria-label="Clear search" hidden>' + icon('close') + '</button>' +
        '</div>' +

        '<div class="map-canvas-wrap">' +
          '<div class="map-legend" aria-hidden="true">' +
            '<span class="map-legend-item"><span class="map-legend-dot map-legend-dot-you"></span>You are here (UM)</span>' +
            '<span class="map-legend-item"><span class="map-legend-dot map-legend-dot-hub"></span>Collection Point</span>' +
          '</div>' +
          buildFullMapSvg() +
          '<div id="map-popup-slot"></div>' +
        '</div>' +

        '<p class="map-count-label" id="map-count-label"></p>' +
        '<div id="map-points-list"></div>' +
      '</section>';

    var searchInput = container.querySelector('#map-search-input');
    var clearBtn = container.querySelector('#map-search-clear');
    var popupSlot = container.querySelector('#map-popup-slot');
    var countLabel = container.querySelector('#map-count-label');
    var listEl = container.querySelector('#map-points-list');
    var pinEls = container.querySelectorAll('.map-pin');

    function completeDropOff(pt) {
      if (store && typeof store.setRecycleCompletion === 'function') {
        store.setRecycleCompletion({
          method: 'dropoff',
          pointName: pt.name,
          pointAddress: pt.address || '',
          device: deviceLabel,
          categoryId: savedDevice ? savedDevice.categoryId : 'other',
          completedAt: new Date().toISOString()
        });
      }
      toast('Drop-off location recorded!', 'success');
      go('recycle-complete');
    }

    function renderPopup() {
      var activePt = points.find(function (p) { return p.id === activeId; });
      if (!activePt || !matchesQuery(activePt)) {
        popupSlot.innerHTML = '';
        return;
      }

      var dirUrl = getPointUrl(activePt);
      popupSlot.innerHTML =
        '<div class="map-popup" role="dialog" aria-label="' + esc(activePt.name) + '">' +
          '<div class="map-popup-head">' +
            '<h3 class="map-popup-title">' + esc(activePt.name) + '</h3>' +
            '<button type="button" class="map-popup-close" id="map-popup-close" aria-label="Close popup">' + icon('close') + '</button>' +
          '</div>' +
          '<p class="map-popup-meta">' +
            '<strong>' + esc(getPointType(activePt)) + '</strong><br>' +
            esc(getPointHours(activePt)) + '<br>' +
            esc(activePt.address || '') +
          '</p>' +
          '<div class="map-popup-actions">' +
            '<a class="map-btn-directions" href="' + esc(dirUrl) + '" target="_blank" rel="noopener noreferrer">' + icon('pin') + '<span>Directions</span></a>' +
            '<button type="button" class="map-btn-dropoff" id="map-popup-dropoff"><span>Drop off here</span>' + icon('arrowRight') + '</button>' +
          '</div>' +
        '</div>';

      popupSlot.querySelector('#map-popup-close').addEventListener('click', function () {
        activeId = null;
        updatePins();
        renderPopup();
        highlightActiveCard();
      });

      popupSlot.querySelector('#map-popup-dropoff').addEventListener('click', function () {
        completeDropOff(activePt);
      });
    }

    function updatePins() {
      pinEls.forEach(function (pin) {
        var pid = pin.getAttribute('data-pin-id');
        var pt = points.find(function (p) { return String(p.id) === String(pid); });
        var isMatch = pt ? matchesQuery(pt) : false;
        pin.classList.toggle('is-dimmed', !isMatch);
        pin.classList.toggle('is-active', isMatch && String(pid) === String(activeId));
      });
    }

    function highlightActiveCard() {
      listEl.querySelectorAll('.map-point-card').forEach(function (card) {
        card.classList.toggle('is-active', String(card.getAttribute('data-card-id')) === String(activeId));
      });
    }

    function renderList() {
      var filtered = points.filter(matchesQuery);
      countLabel.textContent = filtered.length + ' collection ' + (filtered.length === 1 ? 'point' : 'points') + (query ? ' matching "' + query + '"' : ' available');

      if (filtered.length === 0) {
        listEl.innerHTML =
          '<div class="map-empty">' +
            '<h3>No matching collection points</h3>' +
            '<p>Try searching by area name like "Cyberjaya", "KL Gateway", "UM", or "Petaling Jaya".</p>' +
            '<button type="button" class="map-btn-directions" id="map-reset-search">Clear search</button>' +
          '</div>';
        listEl.querySelector('#map-reset-search').addEventListener('click', function () {
          query = '';
          searchInput.value = '';
          clearBtn.hidden = true;
          activeId = points.length ? points[0].id : null;
          updatePins();
          renderPopup();
          renderList();
        });
        return;
      }

      listEl.innerHTML =
        '<div class="map-points-grid">' +
          filtered.map(function (pt) {
            var dirUrl = getPointUrl(pt);
            var isActive = String(pt.id) === String(activeId);
            return (
              '<article class="map-point-card' + (isActive ? ' is-active' : '') + '" data-card-id="' + esc(pt.id) + '">' +
                '<div class="map-point-top">' +
                  '<h3 class="map-point-name">' + esc(pt.name) + '</h3>' +
                  '<span class="map-point-type">' + esc(getPointType(pt)) + '</span>' +
                '</div>' +
                '<div class="map-point-details">' +
                  '<div class="map-point-detail-row"><strong>Hours:</strong><span>' + esc(getPointHours(pt)) + '</span></div>' +
                  '<div class="map-point-detail-row"><strong>Address:</strong><span>' + esc(pt.address || '') + '</span></div>' +
                  '<div class="map-point-detail-row"><strong>Contact:</strong><span>' + esc(getPointPhone(pt)) + '</span></div>' +
                  (pt.accepted ? '<div class="map-point-detail-row"><strong>Accepted:</strong><span>' + esc(pt.accepted) + '</span></div>' : '') +
                '</div>' +
                '<div class="map-point-actions">' +
                  '<a class="map-btn-directions" href="' + esc(dirUrl) + '" target="_blank" rel="noopener noreferrer" data-stop-card="1">' + icon('pin') + '<span>Directions</span></a>' +
                  '<button type="button" class="map-btn-dropoff" data-dropoff-id="' + esc(pt.id) + '"><span>Drop off here</span>' + icon('arrowRight') + '</button>' +
                '</div>' +
              '</article>'
            );
          }).join('') +
        '</div>';

      listEl.querySelectorAll('.map-point-card').forEach(function (card) {
        card.addEventListener('click', function (e) {
          if (e.target.closest('a') || e.target.closest('button')) return;
          activeId = card.getAttribute('data-card-id');
          updatePins();
          renderPopup();
          highlightActiveCard();
        });
      });

      listEl.querySelectorAll('[data-dropoff-id]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          var pid = btn.getAttribute('data-dropoff-id');
          var pt = points.find(function (p) { return String(p.id) === String(pid); });
          if (pt) completeDropOff(pt);
        });
      });
    }

    function selectPin(pid) {
      activeId = pid;
      updatePins();
      renderPopup();
      highlightActiveCard();
      var card = listEl.querySelector('[data-card-id="' + pid + '"]');
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }

    pinEls.forEach(function (pin) {
      var pid = pin.getAttribute('data-pin-id');
      pin.addEventListener('click', function () { selectPin(pid); });
      pin.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectPin(pid);
        }
      });
    });

    searchInput.addEventListener('input', function () {
      query = searchInput.value.trim();
      clearBtn.hidden = query.length === 0;
      var filtered = points.filter(matchesQuery);
      if (filtered.length > 0 && !filtered.some(function (p) { return String(p.id) === String(activeId); })) {
        activeId = filtered[0].id;
      }
      updatePins();
      renderPopup();
      renderList();
    });

    clearBtn.addEventListener('click', function () {
      query = '';
      searchInput.value = '';
      clearBtn.hidden = true;
      updatePins();
      renderPopup();
      renderList();
      searchInput.focus();
    });

    updatePins();
    renderPopup();
    renderList();
  };

  /* ------------------------------------------------------------------------
     VIEW 5: recycleComplete(container) — #recycle-complete
     ------------------------------------------------------------------------ */
  window.EWISE.views.recycleComplete = function (container) {
    var store = app().store;
    var info = store && typeof store.getRecycleCompletion === 'function'
      ? store.getRecycleCompletion()
      : null;

    var summaryHtml = '';
    if (info && (info.device || info.method || info.pointName)) {
      var deviceText = info.device ? esc(info.device) : 'Your device';
      if (info.method === 'pickup') {
        summaryHtml =
          '<div class="complete-summary-pill">' +
            '<span><strong>Device:</strong> ' + deviceText + '</span>' +
            '<span><strong>Method:</strong> Pick-up booked' + (info.name ? ' for ' + esc(info.name) : '') + (info.phone ? ' (' + esc(info.phone) + ')' : '') + '</span>' +
            (info.address ? '<span><strong>Address:</strong> ' + esc(info.address) + '</span>' : '') +
          '</div>';
      } else {
        summaryHtml =
          '<div class="complete-summary-pill">' +
            '<span><strong>Device:</strong> ' + deviceText + '</span>' +
            '<span><strong>Method:</strong> Drop-off' + (info.pointName ? ' at ' + esc(info.pointName) : ' at authorised collection point') + '</span>' +
          '</div>';
      }
    }

    container.innerHTML =
      '<section class="complete-page">' +
        '<div class="complete-card">' +
          '<div class="complete-icon-ring" aria-hidden="true">' + icon('checkCircle') + '</div>' +
          '<h1 class="complete-title">Your Recycling Journey is Complete!</h1>' +
          '<p class="complete-copy">Thank you for taking a responsible step toward protecting our environment. Your e-waste will be handled safely through an authorised recycling channel, helping keep University of Malaya cleaner and greener.</p>' +
          summaryHtml +
          '<div class="complete-actions">' +
            '<a class="complete-home-btn" href="#home">Back To Home</a>' +
            '<a class="complete-sub-link" href="#info">Explore E-Waste Information Hub &rarr;</a>' +
          '</div>' +
        '</div>' +
      '</section>';
  };
})();

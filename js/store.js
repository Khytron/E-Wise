/* ==========================================================================
   UM E-WISE — localStorage-Backed Store & Shared Utilities
   Safe try/catch with in-memory fallback for file:// / quota limits.
   ========================================================================== */
(function () {
  'use strict';

  window.EWISE = window.EWISE || {};

  var KEYS = {
    selectedDevice: 'ewise_selected_device',
    selectedAction: 'ewise_selected_action',
    recycleCompletion: 'ewise_recycle_completion',
    listings: 'ewise_listings',
    reports: 'ewise_reports',
    lastReportId: 'ewise_last_report_id',
    lastListingId: 'ewise_last_listing_id'
  };

  /* In-memory fallback when localStorage is blocked or quota is exceeded */
  var memoryFallback = {};
  var storageAvailable = true;

  try {
    var probeKey = '__ewise_probe__';
    window.localStorage.setItem(probeKey, '1');
    window.localStorage.removeItem(probeKey);
  } catch (err) {
    storageAvailable = false;
  }

  function clone(val) {
    return JSON.parse(JSON.stringify(val));
  }

  function readRaw(key) {
    if (storageAvailable) {
      try {
        var stored = window.localStorage.getItem(key);
        if (stored !== null) return stored;
      } catch (err) {
        storageAvailable = false;
      }
    }
    return Object.prototype.hasOwnProperty.call(memoryFallback, key)
      ? memoryFallback[key]
      : null;
  }

  function writeRaw(key, value) {
    memoryFallback[key] = value;
    if (storageAvailable) {
      try {
        window.localStorage.setItem(key, value);
        return true;
      } catch (err) {
        if (window.EWISE.utils && typeof window.EWISE.utils.showToast === 'function') {
          window.EWISE.utils.showToast(
            'Browser storage is full — changes will remain active for this session.',
            'warning'
          );
        }
        return false;
      }
    }
    return false;
  }

  function readJson(key, fallback) {
    var raw = readRaw(key);
    if (raw === null) return fallback;
    try {
      return JSON.parse(raw);
    } catch (err) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      return writeRaw(key, JSON.stringify(value));
    } catch (err) {
      return false;
    }
  }

  /* ------------------------------------------------------------------------
     Shared Utilities (window.EWISE.utils)
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDate(dateObj) {
    if (typeof dateObj === 'string' && /^\d{2}\/\d{2}\/\d{4}$/.test(dateObj.trim())) {
      return dateObj.trim();
    }
    var d = dateObj instanceof Date ? dateObj : new Date(dateObj || Date.now());
    if (isNaN(d.getTime())) {
      d = new Date();
    }
    var dd = String(d.getDate()).padStart(2, '0');
    var mm = String(d.getMonth() + 1).padStart(2, '0');
    var yyyy = d.getFullYear();
    return dd + '/' + mm + '/' + yyyy;
  }

  function formatPrice(num) {
    var n = Number(num);
    if (!isFinite(n) || n < 0) n = 0;
    var isWhole = Math.abs(n - Math.round(n)) < 0.005;
    var formatted = isWhole
      ? Math.round(n).toLocaleString('en-MY')
      : n.toLocaleString('en-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return 'RM ' + formatted;
  }

  function readImageFileAsDataUrl(file, maxWidthPx) {
    maxWidthPx = maxWidthPx || 720;
    return new Promise(function (resolve, reject) {
      if (!file) {
        reject(new Error('No file selected.'));
        return;
      }
      if (!file.type || file.type.indexOf('image/') !== 0) {
        reject(new Error('Please choose a valid image file (PNG, JPG, or WebP).'));
        return;
      }

      var reader = new FileReader();
      reader.onerror = function () {
        reject(new Error('Unable to read the selected image.'));
      };
      reader.onload = function (ev) {
        var dataUrl = ev.target && ev.target.result;
        if (!dataUrl || typeof dataUrl !== 'string') {
          reject(new Error('Invalid image data.'));
          return;
        }

        var img = new Image();
        img.onerror = function () {
          reject(new Error('Image could not be processed.'));
        };
        img.onload = function () {
          try {
            var width = img.naturalWidth || img.width;
            var height = img.naturalHeight || img.height;
            if (width > maxWidthPx) {
              height = Math.round((height * maxWidthPx) / width);
              width = maxWidthPx;
            }
            var canvas = document.createElement('canvas');
            canvas.width = Math.max(1, width);
            canvas.height = Math.max(1, height);
            var ctx = canvas.getContext('2d');
            if (!ctx) {
              resolve(dataUrl);
              return;
            }
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            resolve(canvas.toDataURL('image/jpeg', 0.8));
          } catch (err) {
            resolve(dataUrl);
          }
        };
        img.src = dataUrl;
      };
      reader.readAsDataURL(file);
    });
  }

  function safeUrl(url) {
    if (!url || typeof url !== 'string') return '';
    var trimmed = url.trim();
    if (!trimmed) return '';
    try {
      var parsed = new URL(trimmed);
      var proto = parsed.protocol.toLowerCase();
      if (proto === 'http:' || proto === 'https:' || proto === 'mailto:') {
        return parsed.href;
      }
      return '';
    } catch (err) {
      return '';
    }
  }

  function showToast(message, type) {
    type = type || 'info';
    var container = document.getElementById('ew-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'ew-toast-container';
      container.className = 'ew-toast-container';
      container.setAttribute('aria-live', 'polite');
      document.body.appendChild(container);
    }

    var toast = document.createElement('div');
    toast.className = 'ew-toast ew-toast--' + type;
    toast.setAttribute('role', type === 'error' ? 'alert' : 'status');

    var icons = window.EWISE.icons || {};
    var iconMarkup = '';
    if (type === 'success' && icons.checkCircle) {
      iconMarkup = icons.checkCircle();
    } else if ((type === 'warning' || type === 'error') && icons.alert) {
      iconMarkup = icons.alert();
    } else if (icons.info) {
      iconMarkup = icons.info();
    }

    toast.innerHTML = iconMarkup + '<span>' + escapeHtml(message) + '</span>';
    container.appendChild(toast);

    window.setTimeout(function () {
      toast.classList.add('is-leaving');
      window.setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 240);
    }, 3400);
  }

  window.EWISE.utils = {
    escapeHtml: escapeHtml,
    formatDate: formatDate,
    formatPrice: formatPrice,
    readImageFileAsDataUrl: readImageFileAsDataUrl,
    showToast: showToast,
    safeUrl: safeUrl
  };

  /* ------------------------------------------------------------------------
     Store API (window.EWISE.store)
     ------------------------------------------------------------------------ */
  function seedListings() {
    var data = window.EWISE.data;
    return data && Array.isArray(data.SEED_LISTINGS) ? clone(data.SEED_LISTINGS) : [];
  }

  function seedReports() {
    var data = window.EWISE.data;
    return data && Array.isArray(data.SEED_REPORTS) ? clone(data.SEED_REPORTS) : [];
  }

  function getSelectedDevice() {
    return readJson(KEYS.selectedDevice, null);
  }

  function setSelectedDevice(categoryId, customName) {
    if (!categoryId) {
      writeRaw(KEYS.selectedDevice, 'null');
      return null;
    }
    var payload = {
      categoryId: String(categoryId),
      customName: customName ? String(customName).trim() : ''
    };
    writeJson(KEYS.selectedDevice, payload);
    return payload;
  }

  function getSelectedAction() {
    return readJson(KEYS.selectedAction, null);
  }

  function setSelectedAction(action) {
    writeJson(KEYS.selectedAction, action ? String(action) : null);
    return action;
  }

  function getRecycleCompletion() {
    return readJson(KEYS.recycleCompletion, null);
  }

  function setRecycleCompletion(obj) {
    writeJson(KEYS.recycleCompletion, obj || null);
    return obj;
  }

  function getListings() {
    var existing = readJson(KEYS.listings, null);
    if (!Array.isArray(existing)) {
      var initial = seedListings();
      writeJson(KEYS.listings, initial);
      return initial;
    }
    var seeds = seedListings();
    var seedById = {};
    for (var s = 0; s < seeds.length; s++) {
      seedById[seeds[s].id] = seeds[s];
    }
    var migrated = false;
    for (var i = 0; i < existing.length; i++) {
      var item = existing[i];
      if (!item || typeof item.image !== 'string') continue;
      if (/^assets\/.*\.svg$/i.test(item.image)) {
        var matchedSeed = seedById[item.id];
        if (matchedSeed) {
          item.image = matchedSeed.image;
          item.description = matchedSeed.description;
          item.contactLink = matchedSeed.contactLink;
        } else {
          item.image = item.image.replace(/\.svg$/i, '.jpg');
        }
        migrated = true;
      }
    }
    if (migrated) {
      writeJson(KEYS.listings, existing);
    }
    return existing;
  }

  function addListing(obj) {
    var list = getListings();
    var item = {
      id: 'lst-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      title: String(obj.title || '').trim(),
      category: String(obj.category || 'Accessories').trim(),
      typeLabel: String(obj.typeLabel || obj.category || 'Device').trim(),
      price: Number(obj.price) || 0,
      description: String(obj.description || '').trim(),
      contactLink: String(obj.contactLink || '').trim(),
      image: obj.image || 'assets/cat-accessories.jpg',
      createdAt: obj.createdAt || new Date().toISOString().slice(0, 10)
    };
    list.unshift(item);
    writeJson(KEYS.listings, list);
    setLastCreatedListingId(item.id);
    return item;
  }

  function getListingById(id) {
    if (!id) return null;
    var list = getListings();
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  function getReports() {
    var existing = readJson(KEYS.reports, null);
    if (!Array.isArray(existing)) {
      var initial = seedReports();
      writeJson(KEYS.reports, initial);
      return initial;
    }
    var migrated = false;
    for (var i = 0; i < existing.length; i++) {
      var rpt = existing[i];
      if (rpt && typeof rpt.imageUrl === 'string' && /^assets\/.*\.svg$/i.test(rpt.imageUrl)) {
        rpt.imageUrl = rpt.imageUrl.replace(/\.svg$/i, '.jpg');
        migrated = true;
      }
    }
    if (migrated) {
      writeJson(KEYS.reports, existing);
    }
    return existing;
  }

  function nextReportId(reports) {
    var maxNum = 0;
    for (var i = 0; i < reports.length; i++) {
      var match = /^RPT(\d+)$/i.exec(reports[i].id || '');
      if (match) {
        var n = parseInt(match[1], 10);
        if (n > maxNum) maxNum = n;
      }
    }
    return 'RPT' + String(maxNum + 1).padStart(3, '0');
  }

  function addReport(obj) {
    var list = getReports();
    var id = obj.id || nextReportId(list);
    var report = {
      id: id,
      category: String(obj.category || 'Other').trim(),
      location: String(obj.location || '').trim(),
      dateSubmitted: obj.dateSubmitted ? formatDate(obj.dateSubmitted) : formatDate(new Date()),
      status: obj.status || 'Pending',
      name: String(obj.name || '').trim(),
      phone: String(obj.phone || '').trim(),
      email: String(obj.email || '').trim(),
      description: String(obj.description || '').trim(),
      imageUrl: obj.imageUrl || ''
    };
    list.unshift(report);
    writeJson(KEYS.reports, list);
    setLastCreatedReportId(report.id);
    return report;
  }

  function getReportById(id) {
    if (!id) return null;
    var list = getReports();
    for (var i = 0; i < list.length; i++) {
      if (String(list[i].id).toLowerCase() === String(id).toLowerCase()) {
        return list[i];
      }
    }
    return null;
  }

  function clearReports() {
    writeJson(KEYS.reports, []);
    return [];
  }

  function restoreDemoReports() {
    var fresh = seedReports();
    writeJson(KEYS.reports, fresh);
    return fresh;
  }

  function getLastCreatedReportId() {
    return readJson(KEYS.lastReportId, null);
  }

  function setLastCreatedReportId(id) {
    writeJson(KEYS.lastReportId, id ? String(id) : null);
    return id;
  }

  function getLastCreatedListingId() {
    return readJson(KEYS.lastListingId, null);
  }

  function setLastCreatedListingId(id) {
    writeJson(KEYS.lastListingId, id ? String(id) : null);
    return id;
  }

  window.EWISE.store = {
    getSelectedDevice: getSelectedDevice,
    setSelectedDevice: setSelectedDevice,
    getSelectedAction: getSelectedAction,
    setSelectedAction: setSelectedAction,
    getRecycleCompletion: getRecycleCompletion,
    setRecycleCompletion: setRecycleCompletion,
    getListings: getListings,
    addListing: addListing,
    getListingById: getListingById,
    getReports: getReports,
    addReport: addReport,
    getReportById: getReportById,
    clearReports: clearReports,
    restoreDemoReports: restoreDemoReports,
    getLastCreatedReportId: getLastCreatedReportId,
    setLastCreatedReportId: setLastCreatedReportId,
    getLastCreatedListingId: getLastCreatedListingId,
    setLastCreatedListingId: setLastCreatedListingId
  };
})();

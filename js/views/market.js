/* ==========================================================================
   UM E-WISE — Marketplace Views
   Routes: #sell, #post-success, #marketplace, #marketplace/:id
   ========================================================================== */
(function () {
  window.EWISE = window.EWISE || {};
  window.EWISE.views = window.EWISE.views || {};

  var marketState = {
    query: '',
    category: 'All',
    sort: 'newest'
  };

  var CATEGORY_FILTER_OPTIONS = [
    'All',
    'Computer',
    'Mobile Devices',
    'Accessories',
    'Home Electronics'
  ];

  var DEFAULT_IMAGE_BY_CATEGORY = {
    'Computer': 'assets/cat-computer.jpg',
    'Mobile Devices': 'assets/cat-mobile.jpg',
    'Accessories': 'assets/cat-accessories.jpg',
    'Home Electronics': 'assets/cat-home.jpg'
  };

  var DEVICE_ID_TO_LABEL = {
    mobile: 'Smartphone',
    computers: 'Laptop',
    accessories: 'Accessories',
    home: 'Home Electronics'
  };

  var DEVICE_ID_TO_CATEGORY = {
    mobile: 'Mobile Devices',
    computers: 'Computer',
    accessories: 'Accessories',
    home: 'Home Electronics'
  };

  function ewise() {
    return window.EWISE;
  }

  function iconHtml(name) {
    var icons = ewise().icons || {};
    return typeof icons[name] === 'function' ? icons[name]() : '';
  }

  function getSelectedPrefill() {
    var store = ewise().store;
    if (!store || typeof store.getSelectedDevice !== 'function') {
      return { typeLabel: '', category: '' };
    }
    var sel = store.getSelectedDevice();
    if (!sel) return { typeLabel: '', category: '' };

    if (typeof sel === 'string') {
      return { typeLabel: sel, category: inferCategoryFromText(sel) };
    }

    var catId = sel.categoryId || sel.category || sel.id || '';
    var customName = (sel.customName || sel.label || '').trim();
    if (catId === 'other' && customName) {
      return { typeLabel: customName, category: inferCategoryFromText(customName) };
    }
    if (customName && !DEVICE_ID_TO_LABEL[catId]) {
      return { typeLabel: customName, category: inferCategoryFromText(customName) };
    }
    return {
      typeLabel: DEVICE_ID_TO_LABEL[catId] || customName || '',
      category: DEVICE_ID_TO_CATEGORY[catId] || inferCategoryFromText(customName)
    };
  }

  function inferCategoryFromText(text) {
    var lower = String(text || '').toLowerCase();
    if (/(phone|mobile|ipad|tablet|iphone|samsung|pixel|oppo|xiaomi)/.test(lower)) {
      return 'Mobile Devices';
    }
    if (/(laptop|desktop|pc|computer|macbook|monitor|dell|acer|ibm|think|lenovo|hp)/.test(lower)) {
      return 'Computer';
    }
    if (/(headphone|earbud|charger|cable|mouse|keyboard|speaker|power\s?bank|usb|watch|accessor)/.test(lower)) {
      return 'Accessories';
    }
    if (/(fridge|microwave|blender|kettle|iron|fan|lamp|tv|washer|toaster|rice|vacuum|appliance|home)/.test(lower)) {
      return 'Home Electronics';
    }
    return 'Accessories';
  }

  function formatSafeImage(url, fallback) {
    var raw = String(url || '').trim();
    if (!raw) return fallback;
    if (/^data:image\/(png|jpe?g|webp|gif);base64,/i.test(raw)) return raw;
    if (/^assets\/.*\.svg$/i.test(raw)) {
      raw = raw.replace(/\.svg$/i, '.jpg');
    }
    if (/^assets\/[a-zA-Z0-9_.\-\/]+$/.test(raw)) return raw;
    var safe = ewise().utils.safeUrl(raw);
    return safe || fallback;
  }

  function formatContactBlock(rawLink) {
    var utils = ewise().utils;
    var trimmed = String(rawLink || '').trim();
    if (!trimmed) {
      return '<span class="detail-contact-text">No contact info provided.</span>';
    }

    var safe = utils.safeUrl(trimmed);
    if (safe) {
      return (
        '<a class="detail-contact-link" href="' + utils.escapeHtml(safe) + '" target="_blank" rel="noopener noreferrer">' +
          utils.escapeHtml(trimmed) +
        '</a>'
      );
    }

    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      var mailSafe = utils.safeUrl('mailto:' + trimmed);
      if (mailSafe) {
        return (
          '<a class="detail-contact-link" href="' + utils.escapeHtml(mailSafe) + '">' +
            utils.escapeHtml(trimmed) +
          '</a>'
        );
      }
    }

    return (
      '<div class="detail-contact-fallback">' +
        '<span class="detail-contact-text">' + utils.escapeHtml(trimmed) + '</span>' +
        '<button type="button" class="detail-copy-btn" data-copy-contact="' + utils.escapeHtml(trimmed) + '">Copy</button>' +
      '</div>'
    );
  }

  function getFilteredListings() {
    var store = ewise().store;
    var items = (store && typeof store.getListings === 'function') ? store.getListings().slice() : [];
    var q = marketState.query.trim().toLowerCase();
    var cat = marketState.category;

    if (cat && cat !== 'All') {
      items = items.filter(function (item) {
        return String(item.category || '').toLowerCase() === cat.toLowerCase();
      });
    }

    if (q) {
      items = items.filter(function (item) {
        var haystack = [
          item.title,
          item.model,
          item.typeLabel,
          item.category,
          item.description
        ].join(' ').toLowerCase();
        return haystack.indexOf(q) !== -1;
      });
    }

    if (marketState.sort === 'price-asc') {
      items.sort(function (a, b) { return Number(a.price || 0) - Number(b.price || 0); });
    } else if (marketState.sort === 'price-desc') {
      items.sort(function (a, b) { return Number(b.price || 0) - Number(a.price || 0); });
    } else {
      items.sort(function (a, b) {
        return Number(b.createdAt || 0) - Number(a.createdAt || 0);
      });
    }

    return items;
  }

  function navigateTo(route) {
    var router = ewise().router;
    if (router && typeof router.go === 'function') {
      router.go(route);
    } else {
      window.location.hash = '#' + route.replace(/^#/, '');
    }
  }

  /* --------------------------------------------------------------------------
     1. SELL FORM — #sell (PDF Page 10)
     -------------------------------------------------------------------------- */
  function sell(container) {
    var utils = ewise().utils;
    var prefill = getSelectedPrefill();
    var uploadedDataUrl = '';

    container.innerHTML =
      '<section class="sell-page">' +
        '<a href="#guide" class="detail-back">' + iconHtml('arrowLeft') + '<span>Back to E-Waste Guide</span></a>' +
        '<header class="sell-header">' +
          '<h1 class="sell-title">New Home, Not The Bin.</h1>' +
          '<p class="sell-subtitle">Still working and ready for a new owner? List your device here so fellow UM students and staff can give it a second life instead of letting it become e-waste.</p>' +
        '</header>' +

        '<div class="sell-card">' +
          '<div class="sell-card-head">' +
            '<h2 class="sell-card-title">Sell Your Device</h2>' +
            '<span class="sell-card-icon" aria-hidden="true">' + iconHtml('cart') + '</span>' +
          '</div>' +

          (prefill.typeLabel
            ? '<div class="sell-prefill-note">' + iconHtml('info') + '<span>Pre-filled from your E-Waste Guide selection: <strong>' + utils.escapeHtml(prefill.typeLabel) + '</strong></span></div>'
            : '') +

          '<form id="sell-form" novalidate>' +
            '<div class="sell-grid">' +
              '<div class="sell-fields">' +
                '<div class="sell-row-2">' +
                  '<div class="sell-field">' +
                    '<label class="sell-label" for="sell-type">Type of device <span class="sell-required">*</span></label>' +
                    '<input class="sell-input" id="sell-type" name="type" type="text" placeholder="e.g., Laptop, Smartphone" value="' + utils.escapeHtml(prefill.typeLabel) + '" required />' +
                    '<span class="sell-error" id="sell-err-type"></span>' +
                  '</div>' +
                  '<div class="sell-field">' +
                    '<label class="sell-label" for="sell-price">Price <span class="sell-required">*</span></label>' +
                    '<div class="sell-price-wrap">' +
                      '<span class="sell-price-prefix">RM</span>' +
                      '<input class="sell-input sell-price-input" id="sell-price" name="price" type="number" min="1" step="any" inputmode="decimal" placeholder="800" required />' +
                    '</div>' +
                    '<span class="sell-error" id="sell-err-price"></span>' +
                  '</div>' +
                '</div>' +

                '<div class="sell-field">' +
                  '<label class="sell-label" for="sell-model">Model <span class="sell-required">*</span></label>' +
                  '<input class="sell-input" id="sell-model" name="model" type="text" placeholder="e.g., DELL 14 inch Laptop, iPhone 13" required />' +
                  '<span class="sell-error" id="sell-err-model"></span>' +
                '</div>' +

                '<div class="sell-field">' +
                  '<label class="sell-label" for="sell-desc">Description</label>' +
                  '<textarea class="sell-textarea" id="sell-desc" name="description" placeholder="Share condition, age, battery health, included charger/box, or pickup location around UM."></textarea>' +
                '</div>' +

                '<div class="sell-field">' +
                  '<label class="sell-label" for="sell-contact">Contact link <span class="sell-required">*</span></label>' +
                  '<input class="sell-input" id="sell-contact" name="contact" type="text" placeholder="https://wa.me/60123456789 or email/Telegram" required />' +
                  '<span class="sell-hint">Add a WhatsApp link (https://wa.me/...), email, or handle so interested buyers can reach you.</span>' +
                  '<span class="sell-error" id="sell-err-contact"></span>' +
                '</div>' +
              '</div>' +

              '<div class="sell-upload-col">' +
                '<span class="sell-label">Device photo</span>' +
                '<div class="sell-dropzone" id="sell-dropzone">' +
                  '<input class="sell-file-input" id="sell-photo-input" type="file" accept="image/*" aria-label="Upload your device photo" />' +
                  '<div id="sell-dropzone-content">' +
                    '<span class="sell-dropzone-icon">' + iconHtml('camera') + '</span>' +
                    '<p class="sell-dropzone-title">Upload your device\'s photo</p>' +
                    '<p class="sell-dropzone-text">Click to browse or drag &amp; drop an image (JPG, PNG, WebP)</p>' +
                  '</div>' +
                '</div>' +
                '<button type="button" class="sell-preview-clear" id="sell-photo-clear" hidden>Remove photo</button>' +
                '<span class="sell-hint">Optional — a category thumbnail is used if no photo is uploaded.</span>' +
              '</div>' +
            '</div>' +

            '<div class="sell-actions">' +
              '<a href="#marketplace" class="sell-btn market-btn-outline">Browse Listings</a>' +
              '<button type="submit" class="sell-btn">Post ' + iconHtml('arrowRight') + '</button>' +
            '</div>' +
          '</form>' +
        '</div>' +
      '</section>';

    var form = container.querySelector('#sell-form');
    var dropzone = container.querySelector('#sell-dropzone');
    var dropContent = container.querySelector('#sell-dropzone-content');
    var fileInput = container.querySelector('#sell-photo-input');
    var clearBtn = container.querySelector('#sell-photo-clear');

    function resetPhotoUI() {
      uploadedDataUrl = '';
      fileInput.value = '';
      dropzone.classList.remove('sell-dropzone-has-img');
      clearBtn.hidden = true;
      dropContent.innerHTML =
        '<span class="sell-dropzone-icon">' + iconHtml('camera') + '</span>' +
        '<p class="sell-dropzone-title">Upload your device\'s photo</p>' +
        '<p class="sell-dropzone-text">Click to browse or drag &amp; drop an image (JPG, PNG, WebP)</p>';
    }

    function handlePhotoFile(file) {
      if (!file) return;
      if (!file.type || file.type.indexOf('image/') !== 0) {
        utils.showToast('Please choose an image file (JPG, PNG, or WebP).', 'error');
        return;
      }
      utils.readImageFileAsDataUrl(file, 720)
        .then(function (dataUrl) {
          uploadedDataUrl = dataUrl;
          dropzone.classList.add('sell-dropzone-has-img');
          clearBtn.hidden = false;
          dropContent.innerHTML =
            '<div class="sell-preview-wrap">' +
              '<img class="sell-preview-img" src="' + utils.escapeHtml(dataUrl) + '" alt="Preview of uploaded device" />' +
            '</div>';
        })
        .catch(function () {
          utils.showToast('Could not read that image. Please try another file.', 'error');
        });
    }

    fileInput.addEventListener('change', function () {
      if (fileInput.files && fileInput.files[0]) {
        handlePhotoFile(fileInput.files[0]);
      }
    });

    clearBtn.addEventListener('click', resetPhotoUI);

    ['dragenter', 'dragover'].forEach(function (evtName) {
      dropzone.addEventListener(evtName, function (ev) {
        ev.preventDefault();
        dropzone.classList.add('sell-dropzone-drag');
      });
    });

    ['dragleave', 'drop'].forEach(function (evtName) {
      dropzone.addEventListener(evtName, function (ev) {
        ev.preventDefault();
        dropzone.classList.remove('sell-dropzone-drag');
      });
    });

    dropzone.addEventListener('drop', function (ev) {
      var files = ev.dataTransfer && ev.dataTransfer.files;
      if (files && files[0]) {
        handlePhotoFile(files[0]);
      }
    });

    function setFieldError(id, inputEl, msg) {
      var errEl = container.querySelector('#' + id);
      if (errEl) errEl.textContent = msg || '';
      if (inputEl) inputEl.classList.toggle('sell-input-error', Boolean(msg));
    }

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();

      var typeEl = container.querySelector('#sell-type');
      var modelEl = container.querySelector('#sell-model');
      var priceEl = container.querySelector('#sell-price');
      var descEl = container.querySelector('#sell-desc');
      var contactEl = container.querySelector('#sell-contact');

      var typeVal = typeEl.value.trim();
      var modelVal = modelEl.value.trim();
      var priceVal = parseFloat(priceEl.value);
      var descVal = descEl.value.trim();
      var contactVal = contactEl.value.trim();

      var hasError = false;
      setFieldError('sell-err-type', typeEl, '');
      setFieldError('sell-err-model', modelEl, '');
      setFieldError('sell-err-price', priceEl, '');
      setFieldError('sell-err-contact', contactEl, '');

      if (!typeVal) {
        setFieldError('sell-err-type', typeEl, 'Please enter the device type.');
        hasError = true;
      }
      if (!modelVal) {
        setFieldError('sell-err-model', modelEl, 'Please enter the device model.');
        hasError = true;
      }
      if (isNaN(priceVal) || priceVal <= 0) {
        setFieldError('sell-err-price', priceEl, 'Please enter a valid price greater than 0.');
        hasError = true;
      }
      if (!contactVal) {
        setFieldError('sell-err-contact', contactEl, 'Please provide a contact link or handle.');
        hasError = true;
      }

      if (hasError) {
        utils.showToast('Please fill in all required fields correctly.', 'error');
        return;
      }

      var category = prefill.category && typeVal.toLowerCase() === prefill.typeLabel.toLowerCase()
        ? prefill.category
        : inferCategoryFromText(typeVal + ' ' + modelVal);

      var listingPayload = {
        title: modelVal,
        typeLabel: typeVal,
        category: category,
        price: Math.round(priceVal * 100) / 100,
        description: descVal || 'Pre-loved ' + typeVal.toLowerCase() + ' looking for a new home.',
        contactLink: contactVal,
        image: uploadedDataUrl || DEFAULT_IMAGE_BY_CATEGORY[category] || 'assets/cat-computer.jpg',
        createdAt: Date.now()
      };

      var store = ewise().store;
      var created = store.addListing(listingPayload);
      if (created && created.id && typeof store.setLastCreatedListingId === 'function') {
        store.setLastCreatedListingId(created.id);
      }
      utils.showToast('Your listing has been posted to the Marketplace!', 'success');
      navigateTo('post-success');
    });
  }

  /* --------------------------------------------------------------------------
     2. POST SUCCESS — #post-success (PDF Page 11)
     -------------------------------------------------------------------------- */
  function postSuccess(container) {
    var store = ewise().store;
    var utils = ewise().utils;
    var lastId = (store && typeof store.getLastCreatedListingId === 'function') ? store.getLastCreatedListingId() : null;
    var created = (lastId && store.getListingById) ? store.getListingById(lastId) : null;

    container.innerHTML =
      '<section class="sell-page">' +
        '<div class="sell-success-card">' +
          '<div class="sell-success-icon" aria-hidden="true">' + iconHtml('checkCircle') + '</div>' +
          '<h1 class="sell-success-title">Your Post Has Been Successfully Uploaded!</h1>' +
          '<p class="sell-success-text">Your device has been successfully posted. Thank you for giving your electronics a second life.</p>' +
          (created
            ? '<div class="sell-success-badge">' +
                '<span>' + utils.escapeHtml(created.title) + '</span>' +
                '<span style="color: var(--color-price, #d96b27);">' + utils.escapeHtml(utils.formatPrice(created.price)) + '</span>' +
              '</div>'
            : '') +
          '<div class="sell-success-actions">' +
            '<a href="#home" class="sell-btn market-btn-outline">' + iconHtml('arrowLeft') + '<span>Back To Home</span></a>' +
            '<a href="#marketplace" class="sell-btn"><span>Marketplace</span>' + iconHtml('arrowRight') + '</a>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  /* --------------------------------------------------------------------------
     3. MARKETPLACE BROWSE — #marketplace (PDF Page 12)
     -------------------------------------------------------------------------- */
  function marketplace(container) {
    var utils = ewise().utils;

    function renderList() {
      var listWrap = container.querySelector('#market-results');
      var countEl = container.querySelector('#market-count');
      var clearBtn = container.querySelector('#market-search-clear');
      if (!listWrap) return;

      if (clearBtn) {
        clearBtn.hidden = !marketState.query;
      }

      var items = getFilteredListings();
      if (countEl) {
        countEl.textContent = 'Showing ' + items.length + (items.length === 1 ? ' device' : ' devices');
      }

      if (items.length === 0) {
        listWrap.innerHTML =
          '<div class="market-empty">' +
            '<h2 class="market-empty-title">No matching devices found</h2>' +
            '<p class="market-empty-text">Try adjusting your search keywords or switching the category filter.</p>' +
            '<button type="button" class="market-btn" id="market-reset-filters">Clear Filters</button>' +
          '</div>';
        var resetBtn = listWrap.querySelector('#market-reset-filters');
        if (resetBtn) {
          resetBtn.addEventListener('click', function () {
            marketState.query = '';
            marketState.category = 'All';
            marketState.sort = 'newest';
            var searchInput = container.querySelector('#market-search-input');
            var catSel = container.querySelector('#market-cat-select');
            var sortSel = container.querySelector('#market-sort-select');
            if (searchInput) searchInput.value = '';
            if (catSel) catSel.value = 'All';
            if (sortSel) sortSel.value = 'newest';
            renderList();
          });
        }
        return;
      }

      listWrap.innerHTML =
        '<div class="market-grid">' +
          items.map(function (item) {
            var fallbackImg = DEFAULT_IMAGE_BY_CATEGORY[item.category] || 'assets/cat-computer.jpg';
            var imgSrc = formatSafeImage(item.image, fallbackImg);
            var tagText = item.typeLabel || item.category || 'Device';
            return (
              '<article class="market-card">' +
                '<div class="market-card-media">' +
                  '<img class="market-card-img" src="' + utils.escapeHtml(imgSrc) + '" alt="' + utils.escapeHtml(item.title) + '" loading="lazy" />' +
                  '<span class="market-card-tag">' + utils.escapeHtml(tagText) + '</span>' +
                '</div>' +
                '<div class="market-card-body">' +
                  '<div class="market-card-top">' +
                    '<h2 class="market-card-title">' + utils.escapeHtml(item.title) + '</h2>' +
                    '<span class="market-card-price">' + utils.escapeHtml(utils.formatPrice(item.price)) + '</span>' +
                  '</div>' +
                  '<p class="market-card-desc">&ldquo;' + utils.escapeHtml(item.description || 'Well-maintained pre-loved device.') + '&rdquo;</p>' +
                  '<div class="market-card-footer">' +
                    '<span class="market-card-meta">' + utils.escapeHtml(item.category || '') + '</span>' +
                    '<a class="market-btn" href="#marketplace/' + encodeURIComponent(item.id) + '"><span>View Item</span>' + iconHtml('arrowRight') + '</a>' +
                  '</div>' +
                '</div>' +
              '</article>'
            );
          }).join('') +
        '</div>';
    }

    container.innerHTML =
      '<section class="market-page">' +
        '<header class="market-header">' +
          '<h1 class="market-title">' +
            '<span class="market-title-icon" aria-hidden="true">' + iconHtml('cart') + '</span>' +
            '<span>Marketplace</span>' +
          '</h1>' +
          '<p class="market-subtitle">Explore, buy and sell pre-loved electronic devices. Give unused electronics a second life while reducing e-waste and promoting a more sustainable community.</p>' +
        '</header>' +

        '<div class="market-toolbar">' +
          '<div class="market-search-wrap">' +
            '<span class="market-search-icon" aria-hidden="true">' + iconHtml('search') + '</span>' +
            '<input id="market-search-input" class="market-search-input" type="search" placeholder="Search pre-loved devices..." value="' + utils.escapeHtml(marketState.query) + '" aria-label="Search pre-loved devices" />' +
            '<button id="market-search-clear" type="button" class="market-search-clear" aria-label="Clear search" ' + (marketState.query ? '' : 'hidden') + '>' + iconHtml('close') + '</button>' +
          '</div>' +

          '<div class="market-control-pill">' +
            '<span class="market-control-icon" aria-hidden="true">' + iconHtml('filter') + '</span>' +
            '<select id="market-cat-select" class="market-select" aria-label="Filter by category">' +
              CATEGORY_FILTER_OPTIONS.map(function (opt) {
                var selected = marketState.category === opt ? ' selected' : '';
                return '<option value="' + utils.escapeHtml(opt) + '"' + selected + '>' + utils.escapeHtml(opt) + '</option>';
              }).join('') +
            '</select>' +
            '<span style="opacity:0.25;">|</span>' +
            '<select id="market-sort-select" class="market-select" aria-label="Sort listings">' +
              '<option value="newest"' + (marketState.sort === 'newest' ? ' selected' : '') + '>Newest</option>' +
              '<option value="price-asc"' + (marketState.sort === 'price-asc' ? ' selected' : '') + '>Price: Low to High</option>' +
              '<option value="price-desc"' + (marketState.sort === 'price-desc' ? ' selected' : '') + '>Price: High to Low</option>' +
            '</select>' +
          '</div>' +

          '<a href="#sell" class="market-btn market-btn-outline">+ Sell Device</a>' +
        '</div>' +

        '<p class="market-count" id="market-count"></p>' +
        '<div id="market-results"></div>' +
      '</section>';

    var searchInput = container.querySelector('#market-search-input');
    var clearBtn = container.querySelector('#market-search-clear');
    var catSelect = container.querySelector('#market-cat-select');
    var sortSelect = container.querySelector('#market-sort-select');

    searchInput.addEventListener('input', function () {
      marketState.query = searchInput.value;
      renderList();
    });

    clearBtn.addEventListener('click', function () {
      marketState.query = '';
      searchInput.value = '';
      searchInput.focus();
      renderList();
    });

    catSelect.addEventListener('change', function () {
      marketState.category = catSelect.value;
      renderList();
    });

    sortSelect.addEventListener('change', function () {
      marketState.sort = sortSelect.value;
      renderList();
    });

    renderList();
  }

  /* --------------------------------------------------------------------------
     4. ITEM DETAIL — #marketplace/:id (PDF Page 13)
     -------------------------------------------------------------------------- */
  function itemDetail(container, params) {
    var utils = ewise().utils;
    var store = ewise().store;
    var id = (params && params.id) ? decodeURIComponent(params.id) : '';
    var item = (store && typeof store.getListingById === 'function') ? store.getListingById(id) : null;

    if (!item) {
      container.innerHTML =
        '<section class="detail-page">' +
          '<a href="#marketplace" class="detail-back">' + iconHtml('arrowLeft') + '<span>Back to Marketplace</span></a>' +
          '<div class="market-empty">' +
            '<h1 class="market-empty-title">Listing Not Found</h1>' +
            '<p class="market-empty-text">This device listing may have been removed or the link is invalid.</p>' +
            '<a href="#marketplace" class="detail-btn"><span>Browse Marketplace</span>' + iconHtml('arrowRight') + '</a>' +
          '</div>' +
        '</section>';
      return;
    }

    var fallbackImg = DEFAULT_IMAGE_BY_CATEGORY[item.category] || 'assets/cat-computer.jpg';
    var imgSrc = formatSafeImage(item.image, fallbackImg);
    var pillLabel = item.typeLabel || item.category || 'Device';

    container.innerHTML =
      '<section class="detail-page">' +
        '<div class="detail-topbar">' +
          '<a href="#marketplace" class="detail-back">' + iconHtml('arrowLeft') + '<span>Back to Marketplace</span></a>' +
          '<form class="detail-search-form" id="detail-search-form">' +
            '<div class="detail-search-wrap">' +
              '<span class="detail-search-icon" aria-hidden="true">' + iconHtml('search') + '</span>' +
              '<input class="detail-search-input" id="detail-search-input" type="search" placeholder="Search pre-loved devices..." value="' + utils.escapeHtml(marketState.query) + '" aria-label="Search marketplace" />' +
            '</div>' +
          '</form>' +
        '</div>' +

        '<article class="detail-card">' +
          '<div class="detail-media">' +
            '<img class="detail-img" src="' + utils.escapeHtml(imgSrc) + '" alt="' + utils.escapeHtml(item.title) + '" />' +
          '</div>' +

          '<div class="detail-info">' +
            '<h1 class="detail-title">' + utils.escapeHtml(item.title) + '</h1>' +
            '<p class="detail-price">' + utils.escapeHtml(utils.formatPrice(item.price)) + '</p>' +
            '<div class="detail-pills">' +
              '<span class="detail-pill">' + utils.escapeHtml(pillLabel) + '</span>' +
              (item.category && item.category !== pillLabel
                ? '<span class="detail-pill detail-pill-soft">' + utils.escapeHtml(item.category) + '</span>'
                : '') +
            '</div>' +
            '<blockquote class="detail-quote">&ldquo;' + utils.escapeHtml(item.description || 'Pre-loved device in good working condition.') + '&rdquo;</blockquote>' +

            '<div class="detail-contact-box">' +
              '<span class="detail-contact-icon" aria-hidden="true">' + iconHtml('info') + '</span>' +
              '<div>' +
                '<p class="detail-contact-label">If you are interested, please contact:</p>' +
                formatContactBlock(item.contactLink) +
              '</div>' +
            '</div>' +
          '</div>' +
        '</article>' +
      '</section>';

    var searchForm = container.querySelector('#detail-search-form');
    if (searchForm) {
      searchForm.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var input = container.querySelector('#detail-search-input');
        marketState.query = input ? input.value.trim() : '';
        navigateTo('marketplace');
      });
    }

    var copyBtn = container.querySelector('[data-copy-contact]');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var val = copyBtn.getAttribute('data-copy-contact') || '';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(val).then(function () {
            utils.showToast('Contact copied to clipboard.', 'success');
          }).catch(function () {
            utils.showToast('Contact: ' + val, 'info');
          });
        } else {
          utils.showToast('Contact: ' + val, 'info');
        }
      });
    }
  }

  window.EWISE.views.sell = sell;
  window.EWISE.views.postSuccess = postSuccess;
  window.EWISE.views.marketplace = marketplace;
  window.EWISE.views.itemDetail = itemDetail;
})();

/* ==========================================================================
   UM E-WISE — Report E-Waste Views
   Routes: #report, #report/submit, #report/success, #report/list, #report/detail/:id
   ========================================================================== */
(function () {
  window.EWISE = window.EWISE || {};
  window.EWISE.views = window.EWISE.views || {};

  var REPORT_CATEGORIES = [
    'Improper E-Waste Disposal',
    'Overflowing Collection Bin',
    'Damaged Drop-off Signage',
    'Hazardous Battery Leak',
    'Other'
  ];

  function ewise() {
    return window.EWISE;
  }

  function iconHtml(name) {
    var icons = ewise().icons || {};
    return typeof icons[name] === 'function' ? icons[name]() : '';
  }

  function navigateTo(route) {
    var router = ewise().router;
    if (router && typeof router.go === 'function') {
      router.go(route);
    } else {
      window.location.hash = '#' + route.replace(/^#/, '');
    }
  }

  function statusClass(status) {
    var s = String(status || '').toLowerCase();
    if (s === 'resolved') return 'table-status table-status-resolved';
    if (s === 'under review' || s === 'review') return 'table-status table-status-review';
    return 'table-status table-status-pending';
  }

  function safeReportImage(url) {
    var raw = String(url || '').trim();
    if (!raw) return '';
    if (/^data:image\/(png|jpe?g|webp|gif);base64,/i.test(raw)) return raw;
    if (/^assets\/[a-zA-Z0-9_.\-\/]+$/.test(raw)) return raw;
    return ewise().utils.safeUrl(raw);
  }

  /* --------------------------------------------------------------------------
     5. REPORT HUB — #report (PDF Page 14)
     -------------------------------------------------------------------------- */
  function reportHub(container) {
    container.innerHTML =
      '<section class="report-page">' +
        '<header class="report-header">' +
          '<h1 class="report-title">Report an Issue</h1>' +
          '<p class="report-subtitle">Together, we can make a difference in managing electronic waste responsibly. Let us know if you encounter any e-waste related issues or need assistance.</p>' +
        '</header>' +

        '<div class="report-hub-list">' +
          '<a href="#report/submit" class="report-hub-card">' +
            '<span class="report-hub-icon" aria-hidden="true">' + iconHtml('reportNew') + '</span>' +
            '<div class="report-hub-copy">' +
              '<h2 class="report-hub-title">Submit a New Report</h2>' +
              '<p class="report-hub-desc">Report e-waste related issues</p>' +
            '</div>' +
            '<span class="report-hub-arrow" aria-hidden="true">' + iconHtml('arrowRight') + '</span>' +
          '</a>' +

          '<a href="#report/list" class="report-hub-card">' +
            '<span class="report-hub-icon" aria-hidden="true">' + iconHtml('reportList') + '</span>' +
            '<div class="report-hub-copy">' +
              '<h2 class="report-hub-title">View Submitted Report</h2>' +
              '<p class="report-hub-desc">Check the status of your submitted report</p>' +
            '</div>' +
            '<span class="report-hub-arrow" aria-hidden="true">' + iconHtml('arrowRight') + '</span>' +
          '</a>' +
        '</div>' +
      '</section>';
  }

  function getReportCategories() {
    var data = ewise().data;
    if (data && Array.isArray(data.REPORT_CATEGORIES) && data.REPORT_CATEGORIES.length) {
      return data.REPORT_CATEGORIES;
    }
    return REPORT_CATEGORIES;
  }

  /* --------------------------------------------------------------------------
     6. REPORT SUBMIT — #report/submit (PDF Page 15)
     -------------------------------------------------------------------------- */
  function reportSubmit(container) {
    var utils = ewise().utils;
    var uploadedImageUrl = '';
    var categories = getReportCategories();

    container.innerHTML =
      '<section class="report-page">' +
        '<a href="#report" class="report-back">' + iconHtml('arrowLeft') + '<span>Back to Report Hub</span></a>' +
        '<header class="report-header">' +
          '<h1 class="report-title">Submit a Report</h1>' +
          '<p class="report-subtitle">Encountered an issue related to e-waste? Fill in the form below to report the issue. Please provide accurate details so our team can review your report and take necessary action.</p>' +
        '</header>' +

        '<div class="report-card">' +
          '<form id="report-form" novalidate>' +
            '<div class="report-form-grid">' +
              '<div class="report-field">' +
                '<label class="report-label" for="rpt-name">Name <span class="report-required">*</span></label>' +
                '<input class="report-input" id="rpt-name" type="text" placeholder="Your full name" required />' +
                '<span class="report-error" id="rpt-err-name"></span>' +
              '</div>' +

              '<div class="report-field">' +
                '<label class="report-label" for="rpt-email">Email address <span class="report-required">*</span></label>' +
                '<input class="report-input" id="rpt-email" type="email" placeholder="name@siswa.um.edu.my" required />' +
                '<span class="report-error" id="rpt-err-email"></span>' +
              '</div>' +

              '<div class="report-field">' +
                '<label class="report-label" for="rpt-phone">Contact number <span class="report-required">*</span></label>' +
                '<input class="report-input" id="rpt-phone" type="tel" placeholder="012-345 6789" required />' +
                '<span class="report-error" id="rpt-err-phone"></span>' +
              '</div>' +

              '<div class="report-field">' +
                '<label class="report-label" for="rpt-category">Category <span class="report-required">*</span></label>' +
                '<select class="report-select" id="rpt-category" required>' +
                  '<option value="">Select a category...</option>' +
                  categories.map(function (cat) {
                    return '<option value="' + utils.escapeHtml(cat) + '">' + utils.escapeHtml(cat) + '</option>';
                  }).join('') +
                '</select>' +
                '<span class="report-error" id="rpt-err-category"></span>' +
              '</div>' +

              '<div class="report-field report-field-full">' +
                '<label class="report-label" for="rpt-location">Location <span class="report-required">*</span></label>' +
                '<input class="report-input" id="rpt-location" type="text" placeholder="e.g., UM KK8 / Kuala Lumpur" required />' +
                '<span class="report-error" id="rpt-err-location"></span>' +
              '</div>' +

              '<div class="report-field report-field-full">' +
                '<label class="report-label" for="rpt-detail">Detail <span class="report-required">*</span></label>' +
                '<textarea class="report-textarea" id="rpt-detail" placeholder="Describe the issue, approximate quantity, and any safety hazard." required></textarea>' +
                '<span class="report-error" id="rpt-err-detail"></span>' +
              '</div>' +

              '<div class="report-field report-field-full">' +
                '<span class="report-label">Attachment (Optional)</span>' +
                '<div class="report-dropzone" id="rpt-dropzone">' +
                  '<input class="report-file-input" id="rpt-file" type="file" accept="image/*" aria-label="Upload attachment image" />' +
                  '<div id="rpt-drop-content">' +
                    '<span class="report-dropzone-icon">' + iconHtml('folderUpload') + '</span>' +
                    '<p class="report-dropzone-title">Click to upload or drag &amp; drop a photo</p>' +
                    '<p class="report-dropzone-hint">JPG, PNG, or WebP evidence photo helps speed up review</p>' +
                  '</div>' +
                '</div>' +
                '<button type="button" class="report-preview-clear" id="rpt-clear-file" hidden style="align-self:flex-start;">Remove attachment</button>' +
              '</div>' +
            '</div>' +

            '<div class="report-submit-row">' +
              '<button type="submit" class="report-btn">Submit</button>' +
            '</div>' +
          '</form>' +
        '</div>' +
      '</section>';

    var form = container.querySelector('#report-form');
    var dropzone = container.querySelector('#rpt-dropzone');
    var dropContent = container.querySelector('#rpt-drop-content');
    var fileInput = container.querySelector('#rpt-file');
    var clearBtn = container.querySelector('#rpt-clear-file');

    function resetAttachment() {
      uploadedImageUrl = '';
      fileInput.value = '';
      clearBtn.hidden = true;
      dropContent.innerHTML =
        '<span class="report-dropzone-icon">' + iconHtml('folderUpload') + '</span>' +
        '<p class="report-dropzone-title">Click to upload or drag &amp; drop a photo</p>' +
        '<p class="report-dropzone-hint">JPG, PNG, or WebP evidence photo helps speed up review</p>';
    }

    function handleFile(file) {
      if (!file) return;
      if (!file.type || file.type.indexOf('image/') !== 0) {
        utils.showToast('Please select an image file (JPG, PNG, or WebP).', 'error');
        return;
      }
      utils.readImageFileAsDataUrl(file, 720)
        .then(function (dataUrl) {
          uploadedImageUrl = dataUrl;
          clearBtn.hidden = false;
          dropContent.innerHTML =
            '<div class="report-preview-wrap">' +
              '<img class="report-preview-img" src="' + utils.escapeHtml(dataUrl) + '" alt="Report evidence preview" />' +
            '</div>';
        })
        .catch(function () {
          utils.showToast('Unable to read that image. Please try another file.', 'error');
        });
    }

    fileInput.addEventListener('change', function () {
      if (fileInput.files && fileInput.files[0]) handleFile(fileInput.files[0]);
    });

    clearBtn.addEventListener('click', resetAttachment);

    ['dragenter', 'dragover'].forEach(function (evtName) {
      dropzone.addEventListener(evtName, function (ev) {
        ev.preventDefault();
        dropzone.classList.add('report-dropzone-drag');
      });
    });

    ['dragleave', 'drop'].forEach(function (evtName) {
      dropzone.addEventListener(evtName, function (ev) {
        ev.preventDefault();
        dropzone.classList.remove('report-dropzone-drag');
      });
    });

    dropzone.addEventListener('drop', function (ev) {
      var files = ev.dataTransfer && ev.dataTransfer.files;
      if (files && files[0]) handleFile(files[0]);
    });

    function setErr(errId, el, msg) {
      var errEl = container.querySelector('#' + errId);
      if (errEl) errEl.textContent = msg || '';
      if (el) el.classList.toggle('report-input-error', Boolean(msg));
    }

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();

      var nameEl = container.querySelector('#rpt-name');
      var emailEl = container.querySelector('#rpt-email');
      var phoneEl = container.querySelector('#rpt-phone');
      var catEl = container.querySelector('#rpt-category');
      var locEl = container.querySelector('#rpt-location');
      var detailEl = container.querySelector('#rpt-detail');

      var name = nameEl.value.trim();
      var email = emailEl.value.trim();
      var phone = phoneEl.value.trim();
      var category = catEl.value.trim();
      var location = locEl.value.trim();
      var description = detailEl.value.trim();

      var bad = false;
      setErr('rpt-err-name', nameEl, '');
      setErr('rpt-err-email', emailEl, '');
      setErr('rpt-err-phone', phoneEl, '');
      setErr('rpt-err-category', catEl, '');
      setErr('rpt-err-location', locEl, '');
      setErr('rpt-err-detail', detailEl, '');

      if (!name) { setErr('rpt-err-name', nameEl, 'Please enter your name.'); bad = true; }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setErr('rpt-err-email', emailEl, 'Please enter a valid email address.');
        bad = true;
      }
      if (!phone) { setErr('rpt-err-phone', phoneEl, 'Please enter a contact number.'); bad = true; }
      if (!category) { setErr('rpt-err-category', catEl, 'Please choose a report category.'); bad = true; }
      if (!location) { setErr('rpt-err-location', locEl, 'Please provide the location.'); bad = true; }
      if (!description) { setErr('rpt-err-detail', detailEl, 'Please describe the issue.'); bad = true; }

      if (bad) {
        utils.showToast('Please complete all required fields.', 'error');
        return;
      }

      var store = ewise().store;
      var payload = {
        name: name,
        email: email,
        phone: phone,
        category: category,
        location: location,
        description: description,
        dateSubmitted: utils.formatDate(new Date()),
        status: 'Pending',
        imageUrl: uploadedImageUrl
      };

      var created = store.addReport(payload);
      if (created && created.id && typeof store.setLastCreatedReportId === 'function') {
        store.setLastCreatedReportId(created.id);
      }
      utils.showToast('Report submitted successfully!', 'success');
      navigateTo('report/success');
    });
  }

  /* --------------------------------------------------------------------------
     7. REPORT SUCCESS — #report/success (PDF Page 16)
     -------------------------------------------------------------------------- */
  function reportSuccess(container) {
    var store = ewise().store;
    var utils = ewise().utils;
    var lastId = (store && typeof store.getLastCreatedReportId === 'function') ? store.getLastCreatedReportId() : '';

    container.innerHTML =
      '<section class="report-page">' +
        '<div class="report-success-card">' +
          '<div class="report-success-icon" aria-hidden="true">' + iconHtml('checkCircle') + '</div>' +
          '<h1 class="report-success-title">Report Submitted Successfully</h1>' +
          '<p class="report-success-text">Thank you for bringing this e-waste issue to our attention. Your report has been received and will be reviewed by our team.</p>' +
          (lastId
            ? '<div class="report-success-badge">Report ID: <strong>' + utils.escapeHtml(lastId) + '</strong></div>'
            : '') +
          '<div class="report-success-actions">' +
            '<a href="#report/list" class="report-btn">View My Reports</a>' +
            '<a href="#home" class="report-btn report-btn-secondary">Back To Home</a>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  /* --------------------------------------------------------------------------
     8. REPORT LIST / EMPTY — #report/list (PDF Pages 17 & 18)
     -------------------------------------------------------------------------- */
  function reportList(container) {
    var store = ewise().store;
    var utils = ewise().utils;
    var reports = (store && typeof store.getReports === 'function') ? store.getReports() : [];

    if (!reports || reports.length === 0) {
      container.innerHTML =
        '<section class="report-page">' +
          '<a href="#report" class="report-back">' + iconHtml('arrowLeft') + '<span>Back to Report Hub</span></a>' +
          '<div class="report-empty-card">' +
            '<div class="report-empty-icon" aria-hidden="true">' + iconHtml('docX') + '</div>' +
            '<h1 class="report-empty-title">No Reports Found</h1>' +
            '<p class="report-empty-text">You haven\'t submitted any reports yet. Your submitted reports will appear here.</p>' +
            '<div class="report-empty-actions">' +
              '<a href="#report/submit" class="report-btn">Submit A Report</a>' +
              '<a href="#home" class="report-btn report-btn-secondary">Back To Home</a>' +
            '</div>' +
            '<button type="button" class="report-text-link" id="rpt-restore-demo">Load sample reports</button>' +
          '</div>' +
        '</section>';

      var restoreBtn = container.querySelector('#rpt-restore-demo');
      if (restoreBtn) {
        restoreBtn.addEventListener('click', function () {
          if (typeof store.restoreDemoReports === 'function') {
            store.restoreDemoReports();
          }
          utils.showToast('Sample reports restored.', 'success');
          reportList(container);
        });
      }
      return;
    }

    container.innerHTML =
      '<section class="report-page">' +
        '<a href="#report" class="report-back">' + iconHtml('arrowLeft') + '<span>Back to Report Hub</span></a>' +
        '<header class="report-header">' +
          '<h1 class="report-title">View Submitted Report</h1>' +
          '<p class="report-subtitle">Keep track of the reports you have submitted. Review your report details and check their current status to stay updated on the progress of each report.</p>' +
        '</header>' +

        '<div class="table-wrap">' +
          '<table class="table-reports">' +
            '<thead>' +
              '<tr>' +
                '<th>Report ID</th>' +
                '<th>Report Category</th>' +
                '<th>Location</th>' +
                '<th>Date Submitted</th>' +
                '<th>Status</th>' +
                '<th>Action</th>' +
              '</tr>' +
            '</thead>' +
            '<tbody>' +
              reports.map(function (r) {
                var dateText = r.dateSubmitted || r.date || '';
                return (
                  '<tr>' +
                    '<td class="table-id">' + utils.escapeHtml(r.id) + '</td>' +
                    '<td>' + utils.escapeHtml(r.category) + '</td>' +
                    '<td>' + utils.escapeHtml(r.location) + '</td>' +
                    '<td>' + utils.escapeHtml(dateText) + '</td>' +
                    '<td><span class="' + statusClass(r.status) + '">' + utils.escapeHtml(r.status || 'Pending') + '</span></td>' +
                    '<td>' +
                      '<a class="table-action-btn" href="#report/detail/' + encodeURIComponent(r.id) + '" aria-label="View report ' + utils.escapeHtml(r.id) + '" title="View details">' +
                        iconHtml('eye') +
                      '</a>' +
                    '</td>' +
                  '</tr>'
                );
              }).join('') +
            '</tbody>' +
          '</table>' +
        '</div>' +

        '<div class="table-footer-bar">' +
          '<a href="#report/submit" class="report-btn">+ Submit New Report</a>' +
          '<button type="button" class="report-text-link" id="rpt-clear-all">Clear reports (preview empty state)</button>' +
        '</div>' +
      '</section>';

    var clearBtn = container.querySelector('#rpt-clear-all');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        if (typeof store.clearReports === 'function') {
          store.clearReports();
        }
        utils.showToast('Cleared reports to preview empty state.', 'info');
        reportList(container);
      });
    }
  }

  /* --------------------------------------------------------------------------
     9. REPORT DETAIL — #report/detail/:id (PDF Page 19)
     -------------------------------------------------------------------------- */
  function reportDetail(container, params) {
    var store = ewise().store;
    var utils = ewise().utils;
    var id = (params && params.id) ? decodeURIComponent(params.id) : '';
    var report = (store && typeof store.getReportById === 'function') ? store.getReportById(id) : null;

    if (!report) {
      container.innerHTML =
        '<section class="report-page">' +
          '<a href="#report/list" class="report-back">' + iconHtml('arrowLeft') + '<span>Back to Reports</span></a>' +
          '<div class="report-empty-card">' +
            '<div class="report-empty-icon" aria-hidden="true">' + iconHtml('docX') + '</div>' +
            '<h1 class="report-empty-title">Report Not Found</h1>' +
            '<p class="report-empty-text">We couldn\'t find a report with ID ' + utils.escapeHtml(id || '(unknown)') + '.</p>' +
            '<a href="#report/list" class="report-btn">Back to Reports</a>' +
          '</div>' +
        '</section>';
      return;
    }

    var dateText = report.dateSubmitted || report.date || '';
    var imgSrc = safeReportImage(report.imageUrl || report.image || '');

    container.innerHTML =
      '<section class="report-page">' +
        '<a href="#report/list" class="report-back">' + iconHtml('arrowLeft') + '<span>Back to Reports</span></a>' +

        '<div class="report-detail-head">' +
          '<div>' +
            '<h1 class="report-title">Report Details</h1>' +
            '<p class="report-detail-sub">Report ID: ' + utils.escapeHtml(report.id) + '</p>' +
          '</div>' +
          '<span class="' + statusClass(report.status) + '" style="font-size:0.9rem;padding:0.48rem 1.2rem;">' +
            utils.escapeHtml(report.status || 'Pending') +
          '</span>' +
        '</div>' +

        '<div class="report-card">' +
          '<div class="report-detail-section">' +
            '<h2 class="report-detail-heading">1. Report Information</h2>' +
            '<div class="report-detail-grid">' +
              '<div class="report-detail-item">' +
                '<span class="report-detail-label">Category</span>' +
                '<div class="report-detail-pill">' + utils.escapeHtml(report.category || '-') + '</div>' +
              '</div>' +
              '<div class="report-detail-item">' +
                '<span class="report-detail-label">Location</span>' +
                '<div class="report-detail-pill">' + utils.escapeHtml(report.location || '-') + '</div>' +
              '</div>' +
              '<div class="report-detail-item">' +
                '<span class="report-detail-label">Date</span>' +
                '<div class="report-detail-pill">' + utils.escapeHtml(dateText || '-') + '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="report-detail-section">' +
            '<h2 class="report-detail-heading">2. Contact Information</h2>' +
            '<div class="report-detail-grid">' +
              '<div class="report-detail-item">' +
                '<span class="report-detail-label">Name</span>' +
                '<div class="report-detail-pill">' + utils.escapeHtml(report.name || '-') + '</div>' +
              '</div>' +
              '<div class="report-detail-item">' +
                '<span class="report-detail-label">Phone Number</span>' +
                '<div class="report-detail-pill">' + utils.escapeHtml(report.phone || '-') + '</div>' +
              '</div>' +
              '<div class="report-detail-item">' +
                '<span class="report-detail-label">Email</span>' +
                '<div class="report-detail-pill">' + utils.escapeHtml(report.email || '-') + '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="report-detail-section">' +
            '<h2 class="report-detail-heading">3. Description</h2>' +
            '<div class="report-detail-desc">' + utils.escapeHtml(report.description || 'No description provided.') + '</div>' +
          '</div>' +

          '<div class="report-detail-section">' +
            '<h2 class="report-detail-heading">4. Uploaded Image</h2>' +
            '<div class="report-detail-image-box">' +
              (imgSrc
                ? '<img class="report-detail-img" src="' + utils.escapeHtml(imgSrc) + '" alt="Attachment for report ' + utils.escapeHtml(report.id) + '" />'
                : '<p class="report-detail-noimg">No attachment provided.</p>') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  window.EWISE.views.reportHub = reportHub;
  window.EWISE.views.reportSubmit = reportSubmit;
  window.EWISE.views.reportSuccess = reportSuccess;
  window.EWISE.views.reportList = reportList;
  window.EWISE.views.reportDetail = reportDetail;
})();

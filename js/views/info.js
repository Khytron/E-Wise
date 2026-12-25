/* ==========================================================================
   UM E-WISE — Information Hub Views & Bonus Mini-Game
   Routes: #info, #info/:cat, #info/article/:id, #info/minigame
   ========================================================================== */
(function () {
  window.EWISE = window.EWISE || {};
  window.EWISE.views = window.EWISE.views || {};

  var HUB_CARDS = [
    {
      id: 'basics',
      title: 'E-Waste Basics',
      description: 'Understanding electronic waste.',
      icon: 'book'
    },
    {
      id: 'recycling-guide',
      title: 'Recycling Guide',
      description: 'Learn proper disposal methods.',
      icon: 'recycle'
    },
    {
      id: 'news',
      title: 'Latest News',
      description: 'Updates and developments.',
      icon: 'news'
    },
    {
      id: 'tips',
      title: 'Tips and Awareness',
      description: 'Simple ways to reduce e-waste.',
      icon: 'bulb'
    }
  ];

  var DEFAULT_CAT_IMAGE = {
    basics: 'assets/info-basics.svg',
    'recycling-guide': 'assets/info-recycle.svg',
    news: 'assets/info-news.svg',
    tips: 'assets/info-tips.svg'
  };

  var BIN_META = {
    resell: {
      label: 'Resell / Reuse',
      short: 'Still works well',
      emoji: '♻️'
    },
    recycle: {
      label: 'Recycle Drop-Off',
      short: 'Safe e-waste bin',
      emoji: '📦'
    },
    hazard: {
      label: 'Hazardous / Special Handling',
      short: 'Swollen or leaking',
      emoji: '⚠️'
    }
  };

  function ewise() {
    return window.EWISE;
  }

  function iconHtml(name) {
    var icons = ewise().icons || {};
    return typeof icons[name] === 'function' ? icons[name]() : '';
  }

  function findCategory(catId) {
    var data = ewise().data || {};
    var list = data.INFO_CATEGORIES || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === catId) return list[i];
    }
    for (var j = 0; j < HUB_CARDS.length; j++) {
      if (HUB_CARDS[j].id === catId) {
        return {
          id: HUB_CARDS[j].id,
          title: HUB_CARDS[j].title,
          subtitle: HUB_CARDS[j].description,
          icon: HUB_CARDS[j].icon
        };
      }
    }
    return null;
  }

  function getArticlesForCategory(catId) {
    var data = ewise().data || {};
    var all = data.ARTICLES || [];
    return all.filter(function (a) {
      return a.categoryId === catId || a.category === catId;
    });
  }

  function findArticle(id) {
    var data = ewise().data || {};
    var all = data.ARTICLES || [];
    for (var i = 0; i < all.length; i++) {
      if (String(all[i].id) === String(id)) return all[i];
    }
    return null;
  }

  function safeImage(url, fallback) {
    var raw = String(url || '').trim();
    if (!raw) return fallback;
    if (/^assets\/[a-zA-Z0-9_.\-\/]+$/.test(raw)) return raw;
    if (/^data:image\/(png|jpe?g|webp|gif);base64,/i.test(raw)) return raw;
    return ewise().utils.safeUrl(raw) || fallback;
  }

  function normalizeParagraphs(body) {
    if (Array.isArray(body)) {
      return body.filter(Boolean);
    }
    if (typeof body === 'string') {
      return body.split(/\n{2,}/).map(function (p) { return p.trim(); }).filter(Boolean);
    }
    return [];
  }

  /* --------------------------------------------------------------------------
     10. INFO HUB — #info (PDF Page 20)
     -------------------------------------------------------------------------- */
  function infoHub(container) {
    var utils = ewise().utils;

    container.innerHTML =
      '<section class="info-page">' +
        '<header class="info-header">' +
          '<h1 class="info-title">E-Waste Information Hub</h1>' +
          '<p class="info-subtitle">Explore practical guides, local updates, and everyday tips to build smarter electronic waste habits and responsible disposal practices across campus.</p>' +
        '</header>' +

        '<h2 class="info-section-title">Explore Categories</h2>' +
        '<div class="info-cat-grid">' +
          HUB_CARDS.map(function (card) {
            return (
              '<a class="info-cat-card" href="#info/' + utils.escapeHtml(card.id) + '">' +
                '<span class="info-cat-card-icon" aria-hidden="true">' + iconHtml(card.icon) + '</span>' +
                '<div class="info-cat-card-copy">' +
                  '<h3 class="info-cat-card-title">' + utils.escapeHtml(card.title) + '</h3>' +
                  '<p class="info-cat-card-desc">' + utils.escapeHtml(card.description) + '</p>' +
                '</div>' +
                '<span class="info-cat-card-arrow" aria-hidden="true">' + iconHtml('arrowRight') + '</span>' +
              '</a>'
            );
          }).join('') +
        '</div>' +

        '<div class="info-game-banner">' +
          '<div class="info-game-left">' +
            '<span class="info-game-icon" aria-hidden="true">' + iconHtml('gamepad') + '</span>' +
            '<div>' +
              '<span class="info-game-badge">Bonus Interactive</span>' +
              '<h3 class="info-game-title">E-Waste Sorting Mini-Game</h3>' +
              '<p class="info-game-desc">Can you sort 8 everyday electronics into the right bin? Test your instincts in 30 seconds.</p>' +
            '</div>' +
          '</div>' +
          '<a href="#info/minigame" class="info-btn"><span>Play Mini-Game</span>' + iconHtml('arrowRight') + '</a>' +
        '</div>' +
      '</section>';
  }

  /* --------------------------------------------------------------------------
     11. INFO CATEGORY — #info/:cat (PDF Pages 21–24)
     -------------------------------------------------------------------------- */
  function infoCategory(container, params) {
    var utils = ewise().utils;
    var catId = (params && params.cat) ? decodeURIComponent(params.cat) : '';
    var cat = findCategory(catId);

    if (!cat) {
      container.innerHTML =
        '<section class="info-page">' +
          '<a href="#info" class="info-back">' + iconHtml('arrowLeft') + '<span>Back to Information Hub</span></a>' +
          '<div class="market-empty">' +
            '<h1 class="market-empty-title">Category Not Found</h1>' +
            '<p class="market-empty-text">Please choose one of the categories from the E-Waste Information Hub.</p>' +
            '<a href="#info" class="info-btn">Explore Categories</a>' +
          '</div>' +
        '</section>';
      return;
    }

    var articles = getArticlesForCategory(cat.id);
    var hubMeta = HUB_CARDS.filter(function (c) { return c.id === cat.id; })[0];
    var iconName = cat.icon || (hubMeta && hubMeta.icon) || 'book';
    var subtitle = cat.subtitle || cat.description || (hubMeta && hubMeta.description) || '';
    var defaultImg = DEFAULT_CAT_IMAGE[cat.id] || 'assets/info-basics.svg';

    container.innerHTML =
      '<section class="info-page">' +
        '<a href="#info" class="info-back">' + iconHtml('arrowLeft') + '<span>Back to Information Hub</span></a>' +
        '<header class="info-header">' +
          '<h1 class="info-cat-title">' +
            '<span class="info-cat-icon" aria-hidden="true">' + iconHtml(iconName) + '</span>' +
            '<span>' + utils.escapeHtml(cat.title) + '</span>' +
          '</h1>' +
          '<p class="info-cat-subtitle">' + utils.escapeHtml(subtitle) + '</p>' +
        '</header>' +

        '<h2 class="info-section-title">Available Articles</h2>' +
        '<div class="info-article-list">' +
          articles.map(function (art) {
            var imgSrc = safeImage(art.image, defaultImg);
            var readLabel = art.readTime ? String(art.readTime) : '3 min read';
            return (
              '<article class="info-article-card">' +
                '<div class="info-article-media">' +
                  '<img class="info-article-img" src="' + utils.escapeHtml(imgSrc) + '" alt="' + utils.escapeHtml(art.title) + '" loading="lazy" />' +
                '</div>' +
                '<div class="info-article-body">' +
                  '<h3 class="info-article-title">' + utils.escapeHtml(art.title) + '</h3>' +
                  '<p class="info-article-summary">' + utils.escapeHtml(art.summary || '') + '</p>' +
                  '<div class="info-article-footer">' +
                    '<span class="info-article-meta">' + utils.escapeHtml(readLabel) + '</span>' +
                    '<a class="info-btn" href="#info/article/' + encodeURIComponent(art.id) + '"><span>Read more</span>' + iconHtml('arrowRight') + '</a>' +
                  '</div>' +
                '</div>' +
              '</article>'
            );
          }).join('') +
        '</div>' +
      '</section>';
  }

  /* --------------------------------------------------------------------------
     12. INFO ARTICLE READER — #info/article/:id
     -------------------------------------------------------------------------- */
  function infoArticle(container, params) {
    var utils = ewise().utils;
    var id = (params && params.id) ? decodeURIComponent(params.id) : '';
    var art = findArticle(id);

    if (!art) {
      container.innerHTML =
        '<section class="article-page">' +
          '<a href="#info" class="article-back">' + iconHtml('arrowLeft') + '<span>Back to Information Hub</span></a>' +
          '<div class="market-empty">' +
            '<h1 class="market-empty-title">Article Not Found</h1>' +
            '<p class="market-empty-text">This article could not be found. Browse our hub for more e-waste guides.</p>' +
            '<a href="#info" class="article-btn">Back to Information Hub</a>' +
          '</div>' +
        '</section>';
      return;
    }

    var catId = art.categoryId || art.category || 'basics';
    var cat = findCategory(catId) || { id: catId, title: 'Information Hub' };
    var imgSrc = safeImage(art.image, DEFAULT_CAT_IMAGE[catId] || 'assets/info-basics.svg');
    var paragraphs = normalizeParagraphs(art.body || art.content || art.paragraphs || art.summary || '');
    var readLabel = art.readTime ? String(art.readTime) : '3 min read';
    var dateLabel = art.publishedDate ? ' • ' + String(art.publishedDate) : '';

    container.innerHTML =
      '<section class="article-page">' +
        '<a href="#info/' + encodeURIComponent(cat.id) + '" class="article-back">' + iconHtml('arrowLeft') + '<span>Back to ' + utils.escapeHtml(cat.title) + '</span></a>' +

        '<article class="article-card">' +
          '<div class="article-hero">' +
            '<img class="article-hero-img" src="' + utils.escapeHtml(imgSrc) + '" alt="' + utils.escapeHtml(art.title) + '" />' +
          '</div>' +
          '<div class="article-content">' +
            '<div class="article-meta-row">' +
              '<span class="article-cat-pill">' + utils.escapeHtml(cat.title) + '</span>' +
              '<span class="article-readtime">' + utils.escapeHtml(readLabel + dateLabel) + '</span>' +
            '</div>' +
            '<h1 class="article-title">' + utils.escapeHtml(art.title) + '</h1>' +
            (art.summary ? '<p class="article-lead">' + utils.escapeHtml(art.summary) + '</p>' : '') +
            '<div class="article-body">' +
              paragraphs.map(function (p) {
                return '<p>' + utils.escapeHtml(p) + '</p>';
              }).join('') +
            '</div>' +

            '<div class="article-cta-box">' +
              '<div>' +
                '<h2 class="article-cta-title">Ready to put this into practice?</h2>' +
                '<p class="article-cta-text">Find out whether to recycle or resell your device in minutes.</p>' +
              '</div>' +
              '<div class="article-cta-actions">' +
                '<a href="#guide" class="article-btn"><span>Helpful? Try the E-Waste Guide</span>' + iconHtml('arrowRight') + '</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</article>' +
      '</section>';
  }

  /* --------------------------------------------------------------------------
     13. BONUS MINI-GAME — #info/minigame (Poster Deliverable #4)
     -------------------------------------------------------------------------- */
  function miniGame(container) {
    var utils = ewise().utils;
    var items = (ewise().data && ewise().data.MINIGAME_ITEMS) ? ewise().data.MINIGAME_ITEMS : [];
    var total = items.length;

    var index = 0;
    var score = 0;
    var answered = false;
    var history = [];

    function getBadge(s, t) {
      var ratio = t > 0 ? s / t : 0;
      if (ratio === 1) {
        return { title: 'Campus E-Waste Champion!', msg: 'Perfect score! You know exactly how to keep UM safe and sustainable.' };
      }
      if (ratio >= 0.75) {
        return { title: 'Eco-Smart Sorter!', msg: 'Awesome instincts — you handled almost every device responsibly.' };
      }
      if (ratio >= 0.5) {
        return { title: 'Growing Green Hero!', msg: 'Solid effort! Review the tricky hazardous items below and try again.' };
      }
      return { title: 'Good Warm-Up — Try Again!', msg: 'A quick peek at the E-Waste Guide will boost your sorting score in no time.' };
    }

    function renderGame() {
      if (total === 0) {
        container.innerHTML =
          '<section class="game-page">' +
            '<a href="#info" class="game-back">' + iconHtml('arrowLeft') + '<span>Back to Information Hub</span></a>' +
            '<div class="market-empty">' +
              '<h1 class="market-empty-title">Mini-Game Unavailable</h1>' +
              '<p class="market-empty-text">No quiz items are loaded right now.</p>' +
            '</div>' +
          '</section>';
        return;
      }

      if (index >= total) {
        var badge = getBadge(score, total);
        container.innerHTML =
          '<section class="game-page">' +
            '<a href="#info" class="game-back">' + iconHtml('arrowLeft') + '<span>Back to Information Hub</span></a>' +
            '<div class="game-shell">' +
              '<div class="game-card">' +
                '<div class="game-item-badge" aria-hidden="true">🏆</div>' +
                '<div class="game-summary-score">' +
                  '<span class="game-summary-num">' + score + '</span>' +
                  '<span class="game-summary-den">/ ' + total + '</span>' +
                '</div>' +
                '<h1 class="game-summary-badge">' + utils.escapeHtml(badge.title) + '</h1>' +
                '<p class="game-summary-msg">' + utils.escapeHtml(badge.msg) + '</p>' +

                '<div class="game-review-list">' +
                  history.map(function (h) {
                    var rightLabel = (BIN_META[h.correct] && BIN_META[h.correct].label) || h.correct;
                    return (
                      '<div class="game-review-row">' +
                        '<span class="game-review-item">' + utils.escapeHtml((h.emoji ? h.emoji + ' ' : '') + h.name) + '</span>' +
                        '<span class="game-review-tag ' + (h.ok ? 'game-review-ok' : 'game-review-bad') + '">' +
                          (h.ok ? '✓ ' : '✗ ') + utils.escapeHtml(rightLabel) +
                        '</span>' +
                      '</div>'
                    );
                  }).join('') +
                '</div>' +

                '<div class="game-summary-actions">' +
                  '<button type="button" class="game-btn" id="game-replay">Play Again</button>' +
                  '<a href="#guide" class="game-btn game-btn-secondary"><span>Open E-Waste Guide</span>' + iconHtml('arrowRight') + '</a>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</section>';

        container.querySelector('#game-replay').addEventListener('click', function () {
          index = 0;
          score = 0;
          answered = false;
          history = [];
          renderGame();
        });
        return;
      }

      var item = items[index];
      var itemName = item.name || item.title || item.label || 'Electronic Item';
      var itemEmoji = item.emoji || '🔌';
      var itemImage = safeImage(item.image, '');
      var itemHint = item.hint || item.description || '';
      var pct = Math.round(((index + (answered ? 1 : 0)) / total) * 100);

      var visualHtml = itemImage
        ? '<div class="game-item-media"><img class="game-item-img" src="' + utils.escapeHtml(itemImage) + '" alt="' + utils.escapeHtml(itemName) + '" /></div>'
        : '<div class="game-item-badge" aria-hidden="true">' + utils.escapeHtml(itemEmoji) + '</div>';

      container.innerHTML =
        '<section class="game-page">' +
          '<a href="#info" class="game-back">' + iconHtml('arrowLeft') + '<span>Back to Information Hub</span></a>' +
          '<header class="game-header">' +
            '<h1 class="game-title">' +
              '<span class="game-title-icon" aria-hidden="true">' + iconHtml('gamepad') + '</span>' +
              '<span>E-Waste Sorting Mini-Game</span>' +
            '</h1>' +
            '<p class="game-subtitle">Pick the safest, most sustainable destination for each everyday electronic item.</p>' +
          '</header>' +

          '<div class="game-shell">' +
            '<div class="game-status-bar">' +
              '<span class="game-step-pill">Item ' + (index + 1) + ' of ' + total + '</span>' +
              '<span class="game-score-pill">Score: ' + score + ' / ' + total + '</span>' +
            '</div>' +
            '<div class="game-progress-track" aria-hidden="true">' +
              '<div class="game-progress-fill" style="width:' + pct + '%;"></div>' +
            '</div>' +

            '<div class="game-card">' +
              visualHtml +
              '<p class="game-item-prompt">Where should this go?</p>' +
              '<h2 class="game-item-name">' + utils.escapeHtml(itemName) + '</h2>' +
              '<p class="game-item-hint">' + utils.escapeHtml(itemHint) + '</p>' +

              '<div class="game-choices">' +
                ['resell', 'recycle', 'hazard'].map(function (key) {
                  var meta = BIN_META[key];
                  return (
                    '<button type="button" class="game-choice game-choice-' + key + '" data-choice="' + key + '">' +
                      '<span class="game-choice-emoji" aria-hidden="true">' + meta.emoji + '</span>' +
                      '<span class="game-choice-label">' + utils.escapeHtml(meta.label) + '</span>' +
                      '<span class="game-choice-sub">' + utils.escapeHtml(meta.short) + '</span>' +
                    '</button>'
                  );
                }).join('') +
              '</div>' +

              '<div id="game-feedback-slot"></div>' +
            '</div>' +
          '</div>' +
        '</section>';

      var choiceBtns = container.querySelectorAll('[data-choice]');
      var feedbackSlot = container.querySelector('#game-feedback-slot');

      choiceBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (answered) return;
          answered = true;

          var picked = btn.getAttribute('data-choice');
          var correct = item.correctBin || item.bin || item.answer || 'recycle';
          var ok = picked === correct;
          if (ok) score += 1;

          history.push({
            name: itemName,
            emoji: item.emoji || '',
            picked: picked,
            correct: correct,
            ok: ok
          });

          choiceBtns.forEach(function (b) {
            b.disabled = true;
            var k = b.getAttribute('data-choice');
            if (k === correct) b.classList.add('game-choice-correct');
            if (k === picked && !ok) b.classList.add('game-choice-wrong');
          });

          var scorePill = container.querySelector('.game-score-pill');
          if (scorePill) scorePill.textContent = 'Score: ' + score + ' / ' + total;
          var progressFill = container.querySelector('.game-progress-fill');
          if (progressFill) progressFill.style.width = Math.round(((index + 1) / total) * 100) + '%';

          var correctLabel = (BIN_META[correct] && BIN_META[correct].label) || correct;
          var explain = item.explanation || ('Best option: ' + correctLabel + '.');

          feedbackSlot.innerHTML =
            '<div class="game-feedback ' + (ok ? 'game-feedback-ok' : 'game-feedback-bad') + '">' +
              '<div class="game-feedback-text">' +
                '<p class="game-feedback-title">' + (ok ? 'Spot on!' : 'Not quite — best bin is ' + utils.escapeHtml(correctLabel)) + '</p>' +
                '<p class="game-feedback-desc">' + utils.escapeHtml(explain) + '</p>' +
              '</div>' +
              '<button type="button" class="game-btn" id="game-next">' +
                '<span>' + (index + 1 < total ? 'Next Item' : 'See Final Score') + '</span>' +
                iconHtml('arrowRight') +
              '</button>' +
            '</div>';

          feedbackSlot.querySelector('#game-next').addEventListener('click', function () {
            index += 1;
            answered = false;
            renderGame();
          });
        });
      });
    }

    renderGame();
  }

  window.EWISE.views.infoHub = infoHub;
  window.EWISE.views.infoCategory = infoCategory;
  window.EWISE.views.infoArticle = infoArticle;
  window.EWISE.views.miniGame = miniGame;
})();

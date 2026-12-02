(function () {
  var STORAGE_KEY = 'tg_docs_lang';
  document.documentElement.classList.add('js-enabled');

  function normalizeLang(lang) {
    return lang === 'en' ? 'en' : 'tr';
  }

  function applyLang(lang) {
    var normalized = normalizeLang(lang);
    var isEn = normalized === 'en';

    var panels = document.querySelectorAll('[data-lang-panel]');
    for (var i = 0; i < panels.length; i++) {
      var panel = panels[i];
      var match = panel.getAttribute('data-lang-panel') === normalized;
      panel.classList.toggle('active', match);
    }

    var inlines = document.querySelectorAll('[data-lang-inline]');
    for (var j = 0; j < inlines.length; j++) {
      var inline = inlines[j];
      var inlineMatch = inline.getAttribute('data-lang-inline') === normalized;
      inline.classList.toggle('active', inlineMatch);
    }

    var btns = document.querySelectorAll('[data-lang-btn]');
    for (var k = 0; k < btns.length; k++) {
      var btn = btns[k];
      var btnMatch = btn.getAttribute('data-lang-btn') === normalized;
      btn.classList.toggle('active', btnMatch);
      btn.setAttribute('aria-selected', String(btnMatch));
    }

    document.documentElement.lang = isEn ? 'en' : 'tr';
  }

  window.setLang = function (lang) {
    var normalized = normalizeLang(lang);
    applyLang(normalized);
    try {
      window.localStorage.setItem(STORAGE_KEY, normalized);
    } catch (_) {}
  };

  function initLang() {
    var initial = null;
    try {
      var params = new URLSearchParams(window.location.search);
      var qLang = params.get('lang');
      if (qLang === 'en' || qLang === 'tr') {
        initial = qLang;
      }
    } catch (_) {}

    if (!initial) {
      try {
        var saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved === 'en' || saved === 'tr') {
          initial = saved;
        }
      } catch (_) {}
    }

    applyLang(initial || 'tr');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLang);
  } else {
    initLang();
  }
})();

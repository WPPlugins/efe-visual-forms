/**
 * Google reCAPTCHA for EFE Visual Forms.
 * Loaded only on pages with a captcha field that has a site key. Exposes:
 *   wpvfbRecaptcha.init(form)          renders v2 / invisible widgets inside the form
 *   wpvfbRecaptcha.token(form) → Promise  fills every g-recaptcha-response input of the form
 * The server verifies the token with the field's secret key (WPVFB_API::verify_captcha).
 */
(function () {
  'use strict';

  var widgets = new WeakMap();

  // Google's api.js is enqueued by WordPress (handle wpvfb-google-recaptcha) right after this file and calls
  // wpvfbRecaptchaReady when it is ready.
  var resolveReady;
  var loading = new Promise(function (resolve) { resolveReady = resolve; });
  window.wpvfbRecaptchaReady = function () { resolveReady(window.grecaptcha); };

  function load() {
    if (window.grecaptcha && window.grecaptcha.render) return Promise.resolve(window.grecaptcha);
    return loading;
  }

  function widgetsOf(form) {
    return Array.prototype.slice.call(form.querySelectorAll('.g-recaptcha[data-sitekey], input[data-type="v3"][data-sitekey]'))
      .filter(function (el) { return el.getAttribute('data-sitekey'); });
  }

  function hiddenFor(el) {
    var input = el.tagName === 'INPUT' ? el : el.parentNode.querySelector('input[name="g-recaptcha-response"]');
    return input;
  }

  function init(form) {
    var els = widgetsOf(form);
    if (!els.length) return;
    var v3 = els.filter(function (el) { return el.getAttribute('data-type') === 'v3'; })[0];
    load(v3 ? v3.getAttribute('data-sitekey') : null).then(function (g) {
      g.ready(function () {
        els.forEach(function (el) {
          if (el.getAttribute('data-type') === 'v3' || el.getAttribute('data-wpvfb-rendered') === '1') return;
          el.setAttribute('data-wpvfb-rendered', '1');
          var hidden = hiddenFor(el);
          var id = g.render(el, {
            sitekey: el.getAttribute('data-sitekey'),
            size: el.getAttribute('data-size') === 'invisible' ? 'invisible' : 'normal',
            callback: function (token) { if (hidden) hidden.value = token; },
            'expired-callback': function () { if (hidden) hidden.value = ''; }
          });
          widgets.set(el, id);
        });
      });
    }).catch(function () {});
  }

  /** Resolves once every captcha in the form has a fresh token (v3/invisible execute now). */
  function token(form) {
    var els = widgetsOf(form);
    if (!els.length) return Promise.resolve();
    var v3 = els.filter(function (el) { return el.getAttribute('data-type') === 'v3'; })[0];
    return load(v3 ? v3.getAttribute('data-sitekey') : null).then(function (g) {
      return Promise.all(els.map(function (el) {
        var hidden = hiddenFor(el);
        if (el.getAttribute('data-type') === 'v3') {
          return new Promise(function (resolve) {
            g.ready(function () {
              g.execute(el.getAttribute('data-sitekey'), { action: 'submit' }).then(function (t) {
                if (hidden) hidden.value = t;
                resolve();
              }, function () { resolve(); });
            });
          });
        }
        if (el.getAttribute('data-size') === 'invisible' && widgets.has(el) && !(hidden && hidden.value)) {
          return new Promise(function (resolve) {
            var id = widgets.get(el);
            var poll = setInterval(function () {
              var t = g.getResponse(id);
              if (t) { clearInterval(poll); if (hidden) hidden.value = t; resolve(); }
            }, 150);
            setTimeout(function () { clearInterval(poll); resolve(); }, 15000);
            g.execute(id);
          });
        }
        return Promise.resolve();
      }));
    }).catch(function () {});
  }

  /** After a submit the token is spent: reset v2 widgets. */
  function reset(form) {
    widgetsOf(form).forEach(function (el) {
      var hidden = hiddenFor(el);
      if (hidden) hidden.value = '';
      if (widgets.has(el) && window.grecaptcha) {
        try { window.grecaptcha.reset(widgets.get(el)); } catch (e) {}
      }
    });
  }

  window.wpvfbRecaptcha = { init: init, token: token, reset: reset };

  function initAll() {
    document.querySelectorAll('form').forEach(function (f) { if (widgetsOf(f).length) init(f); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initAll);
  else initAll();
})();

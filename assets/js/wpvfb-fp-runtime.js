/**
 * EFE Visual Forms — storefront runtime for the storefront markup (includes/render/).
 *
 * Port of the storefront behaviour in the original embed-script (the reference storefront script),
 * adapted to WordPress:
 *  - the form HTML is rendered server-side inside .wpvfb-embed (no fetch), one runtime for every form on the page;
 *  - submission uses the plugin REST endpoints (token → submit);
 *  - Store-only parts (env resolution, cart, product/variant sync, booking slot API, quotas) are not ported;
 *  - third-party widgets (Choices.js, flatpickr, intl-tel-input) are replaced by small dependency-free
 *    equivalents; nothing is loaded from a CDN by this file;
 *  - the markup carries no inline scripts or event handlers: behaviour is bound from data-wpvfb-* attributes;
 *  - add-ons extend the runtime through window.wpvfbRuntime.addHook() (see the hook list below).
 *
 * Field data (types, required, conditional logic, upload limits) comes from the per-form
 * data-wpvfb-config attribute of .wpvfb-embed written by WPVFB_Renderer, and every field root
 * carries data-wpvfb-field="<id>". Conditional logic semantics mirror src/utils/evaluateConditions.js and
 * includes/class-logic.php.
 *
 * Security: user-supplied text is only ever inserted with textContent; the one innerHTML sink is the
 * confirmation message, which the server sanitizes with wp_kses_post.
 */
(function () {
  'use strict';

  var config = window.wpvfbFrontend || {};
  var i18n = config.i18n || {};

  function t(key, fallback) {
    return i18n[key] || fallback;
  }

  // ---------------------------------------------------------------------------
  // Small helpers
  // ---------------------------------------------------------------------------
  function cssEscape(value) {
    if (window.CSS && typeof window.CSS.escape === 'function') return window.CSS.escape(String(value));
    return String(value).replace(/[^a-zA-Z0-9_\-]/g, '\\$&');
  }

  function toArray(list) {
    return Array.prototype.slice.call(list || []);
  }

  function fire(el, type) {
    if (!el) return;
    el.dispatchEvent(new Event(type, { bubbles: true }));
  }

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === 'style') node.style.cssText = attrs[k];
        else if (k === 'className') node.className = attrs[k];
        else node.setAttribute(k, attrs[k]);
      });
    }
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function num(v, fallback) {
    var n = parseFloat(v);
    return isNaN(n) ? (fallback === undefined ? 0 : fallback) : n;
  }

  function trim(v) {
    return String(v === undefined || v === null ? '' : v).trim();
  }

  var uidCounter = 0;
  function uid() {
    uidCounter++;
    return 'w' + Date.now().toString(36) + uidCounter.toString(36);
  }

  // ---------------------------------------------------------------------------
  // Shared styles (port of the styleTag / notification styles in embed-script ~8217-8395, ~770-800)
  // ---------------------------------------------------------------------------
  var STYLE_ID = 'wpvfb-fp-runtime-styles';
  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var css = [
      '@keyframes wpvfb-spin{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}',
      '@keyframes wpvfb-fade-in{from{opacity:0;transform:translate(-50%,-20px)}to{opacity:1;transform:translate(-50%,0)}}',
      '.wpvfb-notification{position:fixed;top:20px;left:50%;transform:translateX(-50%);padding:15px 25px;border-radius:8px;color:#fff;font-size:16px;line-height:1.4;z-index:100001;animation:wpvfb-fade-in .3s ease-in-out;box-shadow:0 4px 6px rgba(0,0,0,.1);max-width:calc(100vw - 32px);box-sizing:border-box}',
      '.wpvfb-notification.success{background-color:#4caf50}',
      '.wpvfb-notification.error{background-color:#f44336}',
      '.wpvfb-embed [data-wpvfb-hidden="1"]{display:none !important}',
      '.wpvfb-embed .wpvfb-spinner{display:inline-block;width:1em;height:1em;vertical-align:middle;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;animation:wpvfb-spin .75s linear infinite;margin-right:8px}',
      '.wpvfb-embed .wpvfb-error{border-color:#dc3545 !important;background-color:#fff8f8 !important}',
      '.wpvfb-embed .wpvfb-error-message{color:#dc3545;font-size:14px;margin-top:4px;margin-bottom:0;line-height:1.4}',
      '.wpvfb-embed .checkbox-group.wpvfb-error,.wpvfb-embed .radio-group.wpvfb-error{padding:8px;border:1px solid #dc3545;border-radius:4px;background-color:#fff8f8}',
      '.wpvfb-embed .quill-wrapper.wpvfb-error,.wpvfb-embed .wpvfb-ms.wpvfb-error{border-color:#dc3545 !important;background-color:#fff8f8 !important}',
      '.wpvfb-embed .wpvfb-confirmation ul{list-style:disc !important;margin:1em 0 !important;padding-left:2em !important}',
      '.wpvfb-embed .wpvfb-confirmation ol{list-style:decimal !important;margin:1em 0 !important;padding-left:2em !important}',
      '.wpvfb-embed .wpvfb-confirmation li{margin:.5em 0 !important}',
      '.wpvfb-embed .wpvfb-confirmation:focus{outline:none}',
      '.wpvfb-embed .wpvfb-quiz-outcome{padding:8px 4px}',
      '.wpvfb-embed .wpvfb-quiz-heading{font-size:1.25em;font-weight:700;margin:0 0 .4em}',
      '.wpvfb-embed .wpvfb-quiz-score{font-weight:600;opacity:.8;margin:0 0 .75em}',
      '.wpvfb-embed .wpvfb-quiz-title{font-size:1.1em;font-weight:700;margin:0 0 .35em}',
      '.wpvfb-embed .wpvfb-quiz-product{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:.75em}',
      '.wpvfb-embed .wpvfb-quiz-retake{margin-top:14px;padding:8px 16px;border:1px solid currentColor;border-radius:8px;background:transparent;color:inherit;font:inherit;font-weight:600;cursor:pointer}',
      // Multi-select (replaces Choices.js multiple)
      '.wpvfb-embed .wpvfb-ms{display:flex !important;flex-wrap:wrap;align-items:center;gap:6px;min-height:38px;cursor:pointer;position:relative;padding-right:30px !important;box-sizing:border-box;outline:none}',
      '.wpvfb-embed .wpvfb-ms:focus-visible{box-shadow:0 0 0 2px rgba(37,99,235,.35)}',
      '.wpvfb-embed .wpvfb-ms-placeholder{opacity:.6}',
      '.wpvfb-embed .wpvfb-ms-chip{display:inline-flex;align-items:center;gap:4px;padding:2px 4px 2px 8px;border-radius:4px;background:var(--primary-brand-color,#2563EB);color:#fff;font-size:12px;line-height:18px}',
      '.wpvfb-embed .wpvfb-ms-chip button{background:transparent !important;border:none !important;color:inherit !important;cursor:pointer;padding:0 4px !important;font-size:14px !important;line-height:1 !important;min-height:0 !important}',
      '.wpvfb-embed .wpvfb-ms-caret{position:absolute;right:10px;top:50%;transform:translateY(-50%);pointer-events:none;font-size:12px;opacity:.6}',
      '.wpvfb-embed .wpvfb-ms-list{position:absolute;left:-1px;right:-1px;top:calc(100% + 4px);background:#fff;border:1px solid #D1D5DB;border-radius:6px;box-shadow:0 10px 15px -3px rgba(0,0,0,.1);max-height:240px;overflow:auto;z-index:50;padding:4px 0;cursor:default}',
      '.wpvfb-embed .wpvfb-ms-option{display:flex;align-items:center;justify-content:space-between;padding:8px 12px;font-size:14px;color:#111827;cursor:pointer}',
      '.wpvfb-embed .wpvfb-ms-option:hover,.wpvfb-embed .wpvfb-ms-option.is-active{background:#F3F4F6}',
      '.wpvfb-embed .wpvfb-ms-option[aria-selected="true"]::after{content:"\\2713";color:var(--primary-brand-color,#2563EB);font-weight:700}',
      // Phone country selector (replaces intl-tel-input)
      '.wpvfb-embed .wpvfb-tel-country{position:absolute;left:1px;top:1px;bottom:1px;display:flex;align-items:center;gap:4px;padding:0 6px 0 10px;border-right:1px solid #E5E7EB;font-size:14px;color:#111827;z-index:2;cursor:pointer;white-space:nowrap}',
      '.wpvfb-embed .wpvfb-tel-country select{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;margin:0 !important;padding:0 !important;border:none !important;font-size:14px !important;min-height:0 !important}',
      '.wpvfb-embed .wpvfb-tel-country .wpvfb-tel-arrow{font-size:9px;opacity:.6}',
      // Date picker (replaces flatpickr); lives in <body>
      '.wpvfb-dp{position:absolute;z-index:100002;background:#fff;border-radius:8px;box-shadow:0 10px 25px -5px rgba(0,0,0,.18),0 0 0 1px rgba(0,0,0,.06);padding:10px;width:280px;box-sizing:border-box;font:14px/1.2 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#111827;user-select:none}',
      '.wpvfb-dp *{box-sizing:border-box}',
      '.wpvfb-dp-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}',
      '.wpvfb-dp-title{font-weight:600;font-size:14px}',
      '.wpvfb-dp button{font:inherit;background:transparent;border:none;cursor:pointer;color:inherit;border-radius:6px;padding:0;margin:0;min-height:0;line-height:1;box-shadow:none;text-transform:none;letter-spacing:normal}',
      '.wpvfb-dp-nav{width:30px;height:30px;font-size:18px !important}',
      '.wpvfb-dp-nav:hover{background:#F3F4F6}',
      '.wpvfb-dp-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:2px}',
      '.wpvfb-dp-wd{text-align:center;font-size:11px;font-weight:600;color:#6B7280;padding:4px 0}',
      '.wpvfb-dp-day{height:34px;font-size:13px !important;text-align:center}',
      '.wpvfb-dp-day:hover:not([disabled]){background:#F3F4F6}',
      '.wpvfb-dp-day.is-other{color:#9CA3AF}',
      '.wpvfb-dp-day.is-today{box-shadow:inset 0 0 0 1px #9CA3AF}',
      '.wpvfb-dp-day.is-selected{background:var(--wpvfb-dp-accent,#2563EB) !important;color:#fff !important}',
      '.wpvfb-dp-day[disabled]{color:#D1D5DB;cursor:not-allowed;text-decoration:line-through}'
    ].join('\n');
    var style = el('style', { id: STYLE_ID });
    style.textContent = css;
    (document.head || document.documentElement).appendChild(style);
  }

  // Port of window.showNotification (embed-script ~792-805).
  function showNotification(message, type) {
    var note = el('div', { className: 'wpvfb-notification ' + (type || 'success'), role: type === 'error' ? 'alert' : 'status' }, message);
    document.body.appendChild(note);
    setTimeout(function () { if (note.parentNode) note.parentNode.removeChild(note); }, 5000);
  }

  // ---------------------------------------------------------------------------
  // Conditional logic — same semantics as src/utils/evaluateConditions.js / includes/class-logic.php
  // ---------------------------------------------------------------------------
  function lower(v) {
    return trim(v).toLowerCase();
  }

  // PHP is_numeric(): optional surrounding whitespace, sign, decimals, exponent. Lists and booleans are not numeric.
  function isNumeric(v) {
    if (typeof v === 'number') return isFinite(v);
    if (typeof v !== 'string') return false;
    return /^\s*[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?\s*$/.test(v);
  }

  function evaluateRule(operator, actual, expected) {
    var isList = Array.isArray(actual);
    if (operator === 'is_empty') {
      if (actual === undefined || actual === null) return true;
      if (isList) return actual.filter(function (v) { return String(v) !== ''; }).length === 0;
      return trim(actual) === '';
    }
    if (operator === 'is_not_empty') return !evaluateRule('is_empty', actual, expected);

    var exp = lower(expected);
    var items = isList ? actual : [actual];
    switch (operator) {
      case 'is_not':
        return !items.some(function (v) { return lower(v) === exp; });
      case 'contains':
        return items.some(function (v) { return lower(v).indexOf(exp) !== -1; });
      case 'starts_with':
        return items.some(function (v) { return lower(v).indexOf(exp) === 0; });
      case 'ends_with':
        return items.some(function (v) { var s = lower(v); return s.slice(s.length - exp.length) === exp; });
      case 'greater_than':
      case 'less_than': {
        if (isList || !isNumeric(actual) || !isNumeric(expected)) return false;
        var a = parseFloat(actual), e = parseFloat(expected);
        return operator === 'greater_than' ? a > e : a < e;
      }
      case 'is':
        return items.some(function (v) { return lower(v) === exp; });
      default:
        return true;
    }
  }

  // ---------------------------------------------------------------------------
  // Dates (flatpickr-compatible tokens used by data-date-format)
  // ---------------------------------------------------------------------------
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  function formatDate(date, format) {
    var out = '';
    for (var i = 0; i < format.length; i++) {
      var c = format[i];
      if (c === '\\' && i + 1 < format.length) { out += format[++i]; continue; }
      switch (c) {
        case 'd': out += pad2(date.getDate()); break;
        case 'j': out += date.getDate(); break;
        case 'D': out += WEEKDAYS[date.getDay()].slice(0, 3); break;
        case 'l': out += WEEKDAYS[date.getDay()]; break;
        case 'w': out += date.getDay(); break;
        case 'm': out += pad2(date.getMonth() + 1); break;
        case 'n': out += date.getMonth() + 1; break;
        case 'M': out += MONTHS[date.getMonth()].slice(0, 3); break;
        case 'F': out += MONTHS[date.getMonth()]; break;
        case 'Y': out += date.getFullYear(); break;
        case 'y': out += String(date.getFullYear()).slice(-2); break;
        case 'U': out += Math.floor(date.getTime() / 1000); break;
        default: out += c;
      }
    }
    return out;
  }

  function parseDate(value, format) {
    value = trim(value);
    if (!value) return null;
    var groups = [];
    var re = '';
    for (var i = 0; i < format.length; i++) {
      var c = format[i];
      if (c === '\\' && i + 1 < format.length) { re += format[++i].replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); continue; }
      switch (c) {
        case 'd': case 'j': case 'm': case 'n': re += '(\\d{1,2})'; groups.push(c); break;
        case 'Y': re += '(\\d{4})'; groups.push(c); break;
        case 'y': re += '(\\d{2})'; groups.push(c); break;
        case 'M': case 'F': re += '([A-Za-z]+)'; groups.push(c); break;
        case 'D': case 'l': re += '[A-Za-z]+'; break;
        default: re += c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      }
    }
    var m = new RegExp('^' + re + '$').exec(value);
    if (m) {
      var y = new Date().getFullYear(), mo = 0, d = 1;
      groups.forEach(function (g, idx) {
        var v = m[idx + 1];
        if (g === 'd' || g === 'j') d = parseInt(v, 10);
        else if (g === 'm' || g === 'n') mo = parseInt(v, 10) - 1;
        else if (g === 'Y') y = parseInt(v, 10);
        else if (g === 'y') y = 2000 + parseInt(v, 10);
        else if (g === 'M' || g === 'F') {
          var key = v.slice(0, 3).toLowerCase();
          MONTHS.forEach(function (name, k) { if (name.slice(0, 3).toLowerCase() === key) mo = k; });
        }
      });
      var date = new Date(y, mo, d);
      if (date.getFullYear() === y && date.getMonth() === mo && date.getDate() === d) return date;
      return null;
    }
    var iso = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(value);
    if (iso) return new Date(+iso[1], +iso[2] - 1, +iso[3]);
    return null;
  }

  function isoDay(date) {
    return date.getFullYear() + '-' + pad2(date.getMonth() + 1) + '-' + pad2(date.getDate());
  }

  // Shared calendar panel (one per page).
  var datePicker = {
    panel: null,
    input: null,
    view: null,
    opts: null,

    open: function (input, opts) {
      if (this.input === input) return;
      this.close();
      this.input = input;
      this.opts = opts;
      var selected = parseDate(input.value, opts.format);
      var base = selected || new Date();
      this.view = new Date(base.getFullYear(), base.getMonth(), 1);
      if (!this.panel) this.build();
      var accent = '';
      var embed = input.closest('.wpvfb-embed');
      if (embed) accent = trim(window.getComputedStyle(embed).getPropertyValue('--primary-brand-color'));
      this.panel.style.setProperty('--wpvfb-dp-accent', accent || '#2563EB');
      document.body.appendChild(this.panel);
      this.panel.style.display = 'block';
      this.render();
      this.position();
    },

    close: function () {
      if (this.panel) this.panel.style.display = 'none';
      this.input = null;
    },

    build: function () {
      var self = this;
      var panel = el('div', { className: 'wpvfb-dp', role: 'dialog', 'aria-label': 'Calendar' });
      var head = el('div', { className: 'wpvfb-dp-head' });
      var prev = el('button', { type: 'button', className: 'wpvfb-dp-nav', 'aria-label': 'Previous month' }, '‹');
      var title = el('span', { className: 'wpvfb-dp-title' });
      var next = el('button', { type: 'button', className: 'wpvfb-dp-nav', 'aria-label': 'Next month' }, '›');
      head.appendChild(prev);
      head.appendChild(title);
      head.appendChild(next);
      var grid = el('div', { className: 'wpvfb-dp-grid' });
      panel.appendChild(head);
      panel.appendChild(grid);
      prev.addEventListener('click', function () { self.view.setMonth(self.view.getMonth() - 1); self.render(); });
      next.addEventListener('click', function () { self.view.setMonth(self.view.getMonth() + 1); self.render(); });
      // Keep focus on the input so typing still works (allowInput, as flatpickr).
      panel.addEventListener('mousedown', function (e) { e.preventDefault(); });
      grid.addEventListener('click', function (e) {
        var btn = e.target.closest('.wpvfb-dp-day');
        if (!btn || btn.disabled || !self.input) return;
        var parts = btn.getAttribute('data-date').split('-');
        var date = new Date(+parts[0], +parts[1] - 1, +parts[2]);
        var input = self.input;
        input.value = formatDate(date, self.opts.format);
        input.setAttribute('data-changed', 'true');
        self.close();
        fire(input, 'input');
        fire(input, 'change');
      });
      document.addEventListener('mousedown', function (e) {
        if (!self.input) return;
        if (self.panel.contains(e.target) || e.target === self.input) return;
        self.close();
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && self.input) self.close();
      });
      window.addEventListener('resize', function () { if (self.input) self.position(); });
      window.addEventListener('scroll', function () { if (self.input) self.position(); }, true);
      this.panel = panel;
      this.title = title;
      this.grid = grid;
    },

    position: function () {
      if (!this.input || !this.panel) return;
      var r = this.input.getBoundingClientRect();
      if (!r.width && !r.height) { this.close(); return; }
      var w = this.panel.offsetWidth || 280;
      var left = Math.max(8, Math.min(r.left, window.innerWidth - w - 8));
      var h = this.panel.offsetHeight || 300;
      var top = r.bottom + 4;
      if (top + h > window.innerHeight && r.top - h - 4 > 0) top = r.top - h - 4;
      this.panel.style.left = (left + window.pageXOffset) + 'px';
      this.panel.style.top = (top + window.pageYOffset) + 'px';
    },

    render: function () {
      var opts = this.opts;
      var view = this.view;
      var selected = parseDate(this.input.value, opts.format);
      var today = new Date();
      this.title.textContent = MONTHS[view.getMonth()] + ' ' + view.getFullYear();
      var grid = this.grid;
      while (grid.firstChild) grid.removeChild(grid.firstChild);
      ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].forEach(function (d) {
        grid.appendChild(el('span', { className: 'wpvfb-dp-wd' }, d));
      });
      var start = new Date(view.getFullYear(), view.getMonth(), 1 - view.getDay());
      for (var i = 0; i < 42; i++) {
        var day = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
        var btn = el('button', { type: 'button', className: 'wpvfb-dp-day', 'data-date': isoDay(day) }, day.getDate());
        if (day.getMonth() !== view.getMonth()) btn.className += ' is-other';
        if (isoDay(day) === isoDay(today)) btn.className += ' is-today';
        if (selected && isoDay(day) === isoDay(selected)) btn.className += ' is-selected';
        if (opts.isDisabled && opts.isDisabled(day)) btn.disabled = true;
        grid.appendChild(btn);
      }
    }
  };

  // ---------------------------------------------------------------------------
  // Countries for the phone country selector (replaces intl-tel-input)
  // ---------------------------------------------------------------------------
  var COUNTRIES = ('us|1|United States;gb|44|United Kingdom;ca|1|Canada;au|61|Australia;' +
    'af|93|Afghanistan;al|355|Albania;dz|213|Algeria;ad|376|Andorra;ao|244|Angola;ag|1268|Antigua and Barbuda;ar|54|Argentina;' +
    'am|374|Armenia;aw|297|Aruba;at|43|Austria;az|994|Azerbaijan;bs|1242|Bahamas;bh|973|Bahrain;bd|880|Bangladesh;bb|1246|Barbados;' +
    'by|375|Belarus;be|32|Belgium;bz|501|Belize;bj|229|Benin;bm|1441|Bermuda;bt|975|Bhutan;bo|591|Bolivia;ba|387|Bosnia and Herzegovina;' +
    'bw|267|Botswana;br|55|Brazil;bn|673|Brunei;bg|359|Bulgaria;bf|226|Burkina Faso;bi|257|Burundi;kh|855|Cambodia;cm|237|Cameroon;' +
    'cv|238|Cape Verde;ky|1345|Cayman Islands;cf|236|Central African Republic;td|235|Chad;cl|56|Chile;cn|86|China;co|57|Colombia;' +
    'km|269|Comoros;cg|242|Congo;cd|243|Congo (DRC);cr|506|Costa Rica;ci|225|Côte d’Ivoire;hr|385|Croatia;cu|53|Cuba;cw|599|Curaçao;' +
    'cy|357|Cyprus;cz|420|Czechia;dk|45|Denmark;dj|253|Djibouti;dm|1767|Dominica;do|1809|Dominican Republic;ec|593|Ecuador;eg|20|Egypt;' +
    'sv|503|El Salvador;gq|240|Equatorial Guinea;er|291|Eritrea;ee|372|Estonia;sz|268|Eswatini;et|251|Ethiopia;fo|298|Faroe Islands;' +
    'fj|679|Fiji;fi|358|Finland;fr|33|France;pf|689|French Polynesia;ga|241|Gabon;gm|220|Gambia;ge|995|Georgia;de|49|Germany;gh|233|Ghana;' +
    'gi|350|Gibraltar;gr|30|Greece;gl|299|Greenland;gd|1473|Grenada;gu|1671|Guam;gt|502|Guatemala;gg|44|Guernsey;gn|224|Guinea;' +
    'gw|245|Guinea-Bissau;gy|592|Guyana;ht|509|Haiti;hn|504|Honduras;hk|852|Hong Kong;hu|36|Hungary;is|354|Iceland;in|91|India;' +
    'id|62|Indonesia;ir|98|Iran;iq|964|Iraq;ie|353|Ireland;im|44|Isle of Man;il|972|Israel;it|39|Italy;jm|1876|Jamaica;jp|81|Japan;' +
    'je|44|Jersey;jo|962|Jordan;kz|7|Kazakhstan;ke|254|Kenya;ki|686|Kiribati;xk|383|Kosovo;kw|965|Kuwait;kg|996|Kyrgyzstan;la|856|Laos;' +
    'lv|371|Latvia;lb|961|Lebanon;ls|266|Lesotho;lr|231|Liberia;ly|218|Libya;li|423|Liechtenstein;lt|370|Lithuania;lu|352|Luxembourg;' +
    'mo|853|Macau;mg|261|Madagascar;mw|265|Malawi;my|60|Malaysia;mv|960|Maldives;ml|223|Mali;mt|356|Malta;mh|692|Marshall Islands;' +
    'mr|222|Mauritania;mu|230|Mauritius;mx|52|Mexico;fm|691|Micronesia;md|373|Moldova;mc|377|Monaco;mn|976|Mongolia;me|382|Montenegro;' +
    'ma|212|Morocco;mz|258|Mozambique;mm|95|Myanmar;na|264|Namibia;nr|674|Nauru;np|977|Nepal;nl|31|Netherlands;nc|687|New Caledonia;' +
    'nz|64|New Zealand;ni|505|Nicaragua;ne|227|Niger;ng|234|Nigeria;kp|850|North Korea;mk|389|North Macedonia;no|47|Norway;om|968|Oman;' +
    'pk|92|Pakistan;pw|680|Palau;ps|970|Palestine;pa|507|Panama;pg|675|Papua New Guinea;py|595|Paraguay;pe|51|Peru;ph|63|Philippines;' +
    'pl|48|Poland;pt|351|Portugal;pr|1787|Puerto Rico;qa|974|Qatar;re|262|Réunion;ro|40|Romania;ru|7|Russia;rw|250|Rwanda;' +
    'kn|1869|Saint Kitts and Nevis;lc|1758|Saint Lucia;vc|1784|Saint Vincent and the Grenadines;ws|685|Samoa;sm|378|San Marino;' +
    'st|239|São Tomé and Príncipe;sa|966|Saudi Arabia;sn|221|Senegal;rs|381|Serbia;sc|248|Seychelles;sl|232|Sierra Leone;' +
    'sg|65|Singapore;sk|421|Slovakia;si|386|Slovenia;sb|677|Solomon Islands;so|252|Somalia;za|27|South Africa;kr|82|South Korea;' +
    'ss|211|South Sudan;es|34|Spain;lk|94|Sri Lanka;sd|249|Sudan;sr|597|Suriname;se|46|Sweden;ch|41|Switzerland;sy|963|Syria;' +
    'tw|886|Taiwan;tj|992|Tajikistan;tz|255|Tanzania;th|66|Thailand;tl|670|Timor-Leste;tg|228|Togo;to|676|Tonga;' +
    'tt|1868|Trinidad and Tobago;tn|216|Tunisia;tr|90|Turkey;tm|993|Turkmenistan;tv|688|Tuvalu;ug|256|Uganda;ua|380|Ukraine;' +
    'ae|971|United Arab Emirates;uy|598|Uruguay;uz|998|Uzbekistan;vu|678|Vanuatu;va|39|Vatican City;ve|58|Venezuela;vn|84|Vietnam;' +
    'ye|967|Yemen;zm|260|Zambia;zw|263|Zimbabwe').split(';').map(function (row) {
      var p = row.split('|');
      return { iso: p[0], dial: p[1], name: p[2] };
    });
  var PREFERRED_COUNTRIES = 4; // us, gb, ca, au first (intl-tel-input preferredCountries in embed-script)

  function flagEmoji(iso) {
    try {
      return String.fromCodePoint.apply(String, iso.toUpperCase().split('').map(function (c) { return 127397 + c.charCodeAt(0); }));
    } catch (e) {
      return iso.toUpperCase();
    }
  }

  // ---------------------------------------------------------------------------
  // Per-form controller
  // ---------------------------------------------------------------------------
  // ---------------------------------------------------------------------------
  // Extension hooks: add-ons register behaviour for their own field types and layouts with
  // window.wpvfbRuntime.addHook(name, fn). Each fn runs with the FormRuntime as `this`.
  //   setup()                    before widgets are initialised
  //   widgets(scope)             initialise widgets inside scope (form or a cloned block)
  //   init()                     after widgets and the login gate
  //   update()                   after any value change (and once on init)
  //   logic(memo)                after conditional logic was applied
  //   required(input, add)       return true when the add-on validated a required input itself
  //   requiredConfig(id, inputs, add) same for required fields found through the runtime config
  //   problems(scope, add)       extra validation
  //   errorAnchor(problem)       element that gets the error state
  //   beforeSubmit(event)        return true to stop the normal submit (e.g. layout handles it)
  //   invalid()                  after a failed validation
  //   submitError(message)       after a failed request
  //   success(data)              return true when the add-on already showed the confirmation
  //   reset()                    after the form was reset
  // ---------------------------------------------------------------------------
  var hooks = {};
  function addHook(name, fn) {
    if (typeof fn !== 'function') return;
    (hooks[name] = hooks[name] || []).push(fn);
  }
  function runHooks(name, runtime, a, b, c) {
    var result;
    (hooks[name] || []).forEach(function (fn) {
      try {
        var v = fn.call(runtime, a, b, c);
        if (v !== undefined && result === undefined) result = v;
      } catch (err) {
        if (window.console) console.error('[wpvfb] hook ' + name + ' failed', err);
      }
    });
    return result;
  }

  function FormRuntime(wrap, form) {
    this.wrap = wrap;
    this.form = form;
    this.card = form.closest('.wpvfb-form') || wrap;
    this.cfg = { fields: {} };
    var raw = wrap.getAttribute('data-wpvfb-config');
    if (raw) {
      try {
        this.cfg = JSON.parse(raw) || this.cfg;
      } catch (e) {}
    }
    this.fields = this.cfg.fields || {};
    var formIdInput = form.querySelector('input[name="form_id"]');
    this.formId = formIdInput ? formIdInput.value : (wrap.getAttribute('data-form-id') || '');
    this.errors = [];
    this.submitting = false;
    this.resetHooks = [];
  }

  FormRuntime.prototype.qsa = function (selector, scope) {
    return toArray((scope || this.form).querySelectorAll(selector));
  };

  FormRuntime.prototype.byId = function (id) {
    if (!id) return null;
    try {
      return this.form.querySelector('#' + cssEscape(id));
    } catch (e) {
      return null;
    }
  };

  FormRuntime.prototype.init = function () {
    var self = this;
    var form = this.form;
    form.setAttribute('novalidate', 'novalidate');

    // Remember original "required" flags so hidden fields can drop them and get them back when shown.
    this.qsa('[data-required="true"], [required]').forEach(function (input) {
      var flags = (input.getAttribute('data-required') === 'true' ? 'd' : '') + (input.hasAttribute('required') ? 'n' : '');
      input.setAttribute('data-wpvfb-req', flags);
    });
    // Hidden inputs keep their value as the default (form.reset() does not restore them).
    this.qsa('input[type="hidden"]').forEach(function (input) {
      input.setAttribute('data-wpvfb-initial', input.value);
    });

    // Fields with logic were rendered hidden (the original conditionalLogicMet flag is not set in WP);
    // visibility is now driven by data-wpvfb-hidden.
    this.qsa('[data-wpvfb-field]').forEach(function (root) {
      var f = self.fields[root.getAttribute('data-wpvfb-field')];
      if (f && f.l && !f.h && root.style.display === 'none') root.style.removeProperty('display');
    });

    runHooks('setup', this);

    this.initWidgets(form);
    this.initBehaviours(form);
    this.initLoginGate();
    runHooks('init', this);

    this.applyLogic();
    runHooks('update', this);

    var onValue = function (e) {
      if (e.target && e.target.setAttribute && e.type === 'change') e.target.setAttribute('data-changed', 'true');
      self.applyLogic();
      runHooks('update', self);
      self.clearErrorFor(e.target);
    };
    // Capture phase: some inline handlers dispatch non-bubbling change events.
    form.addEventListener('input', onValue, true);
    form.addEventListener('change', onValue, true);
    form.addEventListener('submit', function (e) { self.onSubmit(e); });
  };

  /** Widgets inside `scope` (the form, or a block an add-on cloned). */
  FormRuntime.prototype.initWidgets = function (scope) {
    var self = this;
    this.qsa('select[data-choices]', scope).forEach(function (s) { self.initDropdown(s); });
    this.qsa('input[data-flatpickr]', scope).forEach(function (i) { self.initDateInput(i); });
    this.qsa('input[data-number-field]', scope).forEach(function (i) { self.initNumber(i); });
    this.qsa('input[type="tel"][data-intl-tel-input="true"]', scope).forEach(function (i) { self.initPhone(i); });
    this.qsa('[data-wpvfb-rich]', scope).forEach(function (c) { self.initRichText(c); });
    runHooks('widgets', this, scope);
  };


  // ---------------------------------------------------------------------------
  // Declarative behaviour (data-wpvfb-* attributes written by the PHP renderer)
  // ---------------------------------------------------------------------------
  FormRuntime.prototype.initBehaviours = function (scope) {
    var self = this;
    var root = scope || this.form;
    if (root._wpvfbBehaviours) return;
    root._wpvfbBehaviours = true;

    // Border colours on focus / hover: data-wpvfb-border="focus|normal|hover".
    var borderTarget = function (input) {
      if (input.getAttribute('data-wpvfb-border-target') === 'choices') {
        var inner = input.parentElement && input.parentElement.querySelector('.choices__inner');
        if (inner) return inner;
      }
      return input;
    };
    var colors = function (input) { return (input.getAttribute('data-wpvfb-border') || '').split('|'); };
    root.addEventListener('focusin', function (e) {
      var input = e.target.closest && e.target.closest('[data-wpvfb-border]');
      if (!input) return;
      input.setAttribute('data-focused', 'true');
      var target = borderTarget(input);
      target.style.borderColor = colors(input)[0];
      target.style.outline = 'none';
      target.style.boxShadow = 'none';
    });
    root.addEventListener('focusout', function (e) {
      var input = e.target.closest && e.target.closest('[data-wpvfb-border]');
      if (!input) return;
      input.setAttribute('data-focused', 'false');
      var target = borderTarget(input);
      target.style.borderColor = colors(input)[1];
      target.style.outline = 'none';
      target.style.boxShadow = 'none';
    });
    root.addEventListener('mouseover', function (e) {
      var input = e.target.closest && e.target.closest('[data-wpvfb-border]');
      if (!input || input.getAttribute('data-focused') === 'true' || (e.relatedTarget && input.contains(e.relatedTarget))) return;
      borderTarget(input).style.borderColor = colors(input)[2];
    });
    root.addEventListener('mouseout', function (e) {
      var input = e.target.closest && e.target.closest('[data-wpvfb-border]');
      if (!input || input.getAttribute('data-focused') === 'true' || (e.relatedTarget && input.contains(e.relatedTarget))) return;
      borderTarget(input).style.borderColor = colors(input)[1];
    });

    root.addEventListener('click', function (e) {
      var target = e.target;
      if (!target.closest) return;
      // Whole-card click toggles the card's input.
      var card = target.closest('[data-wpvfb-card]');
      if (card && target.tagName !== 'INPUT' && !target.closest('label')) {
        var kind = card.getAttribute('data-wpvfb-card');
        if (kind === 'switch' && target.closest('.switch-track')) return;
        var input = card.querySelector(kind === 'radio' ? 'input[type=radio]' : 'input[type=checkbox]');
        if (input) {
          if (kind === 'radio') {
            if (!input.checked) {
              input.checked = true;
              fire(input, 'change');
            }
          } else {
            input.checked = !input.checked;
            fire(input, 'change');
          }
        }
      }
      // Number stepper buttons.
      var step = target.closest('[data-wpvfb-step]');
      if (step) {
        var box = step.closest('[data-wpvfb-stepper]');
        if (box) self.stepNumber(box, Number(step.getAttribute('data-wpvfb-step')));
      }
      // FAQ accordion.
      var faq = target.closest('[data-wpvfb-faq]');
      if (faq) self.toggleFaq(faq);
      // Dismiss buttons (promo banner).
      var dismiss = target.closest('[data-wpvfb-dismiss]');
      if (dismiss) {
        var gone = document.getElementById(dismiss.getAttribute('data-wpvfb-dismiss'));
        if (gone) gone.style.display = 'none';
      }
    });

    root.addEventListener('change', function (e) {
      var input = e.target;
      if (input.hasAttribute && input.hasAttribute('data-wpvfb-paint')) self.paint(input);
      if (input.hasAttribute && input.hasAttribute('data-wpvfb-clamp') && input.value !== '') {
        var v = Number(input.value);
        var min = Number(input.getAttribute('min')), max = Number(input.getAttribute('max'));
        if (isNaN(v) || v < min || v > max) input.value = '';
      }
    }, true);

    root.addEventListener('input', function (e) {
      var range = e.target.closest && e.target.closest('[data-wpvfb-range]');
      if (range) {
        var box = range.closest('[data-wpvfb-stepper]');
        if (box) self.setStepperValue(box, Number(range.value));
      }
    });

    // Broken images show their placeholder.
    toArray(root.querySelectorAll('img[data-wpvfb-fallback]')).forEach(function (img) {
      var fail = function () {
        img.style.display = 'none';
        if (img.nextElementSibling) img.nextElementSibling.style.display = 'inline-flex';
      };
      if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) fail();
      else img.addEventListener('error', fail);
    });

    toArray(root.querySelectorAll('[data-wpvfb-countdown]')).forEach(function (banner) { self.initCountdown(banner); });
  };

  FormRuntime.prototype.paint = function (input) {
    var kind = input.getAttribute('data-wpvfb-paint');
    var color = input.getAttribute('data-selected-color') || '#2563EB';
    if (kind === 'checkbox-card') {
      var card = input.closest('.checkbox-card');
      if (!card) return;
      card.style.borderColor = input.checked ? color : '#E5E7EB';
      card.style.backgroundColor = input.checked ? 'rgba(255, 247, 237, 0.5)' : '#FFFFFF';
      card.style.boxShadow = input.checked ? '0 0 0 1px ' + color : '0 1px 2px rgba(0,0,0,0.03)';
    } else if (kind === 'switch') {
      var on = input.getAttribute('data-on-color'), off = input.getAttribute('data-off-color');
      var toggle = input.nextElementSibling;
      var thumb = toggle && toggle.querySelector('.switch-thumb');
      var sCard = input.closest('.switch-card');
      if (toggle) toggle.style.backgroundColor = input.checked ? on : off;
      if (thumb) thumb.style.transform = input.checked ? 'translateX(20px)' : 'translateX(2px)';
      if (sCard) {
        sCard.style.borderColor = input.checked ? on : '#E2E8F0';
        sCard.style.boxShadow = input.checked ? '0 0 0 1px ' + on : 'none';
      }
    } else if (kind === 'radio-card' || kind === 'radio-card-circle') {
      var scope = input.form || document;
      toArray(scope.querySelectorAll('input[type="radio"]')).filter(function (r) { return r.name === input.name; }).forEach(function (r) {
        var c = r.closest('.radio-card');
        if (!c) return;
        var selected = r.checked;
        var rc = r.getAttribute('data-selected-color') || color;
        c.style.borderColor = selected ? rc : '#E2E8F0';
        c.style.boxShadow = selected ? '0 0 0 1px ' + rc : 'none';
        if (kind === 'radio-card-circle') {
          var circ = c.querySelector('.radio-custom-circle');
          if (circ) {
            circ.style.borderColor = selected ? rc : '#D4D4D8';
            circ.style.backgroundColor = selected ? rc : '#FFFFFF';
            while (circ.firstChild) circ.removeChild(circ.firstChild);
            if (selected) {
              var dot = el('div', { className: 'radio-custom-dot' });
              dot.style.cssText = 'width: 6px; height: 6px; border-radius: 9999px; background-color: #FFFFFF;';
              circ.appendChild(dot);
            }
          }
        }
      });
    }
  };

  FormRuntime.prototype.setStepperValue = function (box, val) {
    var id = box.getAttribute('data-wpvfb-stepper');
    var input = this.byId(id);
    var slider = this.byId(id + '-slider');
    var span = this.byId(id + '-val');
    if (!input) return;
    var min = Number(input.getAttribute('data-min')), max = Number(input.getAttribute('data-max'));
    val = Math.min(max, Math.max(min, val));
    input.value = val;
    if (slider) {
      slider.value = val;
      var pct = max > min ? (val - min) / (max - min) * 100 : 0;
      var ac = box.getAttribute('data-accent') || '#EA580C';
      slider.style.background = 'linear-gradient(to right, ' + ac + ' 0%, ' + ac + ' ' + pct + '%, #E5E7EB ' + pct + '%, #E5E7EB 100%)';
    }
    if (span) span.textContent = val;
    fire(input, 'change');
  };

  FormRuntime.prototype.stepNumber = function (box, dir) {
    var input = this.byId(box.getAttribute('data-wpvfb-stepper'));
    if (!input) return;
    var step = Number(input.getAttribute('data-step')) || 1;
    var current = Number(input.value || input.getAttribute('data-default-value') || 0);
    this.setStepperValue(box, current + dir * step);
  };

  FormRuntime.prototype.toggleFaq = function (button) {
    var id = button.getAttribute('data-wpvfb-faq');
    var content = document.getElementById(id + '-content');
    var icon = document.getElementById(id + '-icon');
    if (!content) return;
    var isOpen = content.style.display === 'block';
    var container = button.closest('.wpvfb-faq-accordion-wrapper');
    if (container) {
      toArray(container.querySelectorAll('.faq-content')).forEach(function (c) { c.style.display = 'none'; });
      toArray(container.querySelectorAll('.faq-icon')).forEach(function (i) { i.style.transform = 'rotate(0deg)'; i.style.color = '#9CA3AF'; });
      toArray(container.querySelectorAll('[data-wpvfb-faq]')).forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    }
    if (!isOpen) {
      content.style.display = 'block';
      button.setAttribute('aria-expanded', 'true');
      if (icon) {
        icon.style.transform = 'rotate(180deg)';
        icon.style.color = button.getAttribute('data-active-color') || '#3B82F6';
      }
    }
  };

  FormRuntime.prototype.initCountdown = function (banner) {
    var cfg = {};
    try { cfg = JSON.parse(banner.getAttribute('data-wpvfb-countdown') || '{}'); } catch (e) {}
    var timeLeft = Math.max(0, Math.floor(Number(cfg.seconds) || 0));
    var base = 'countdown-timer-' + (banner.id || '').replace(/^countdown-banner-/, '');
    var get = function (suffix) { return document.getElementById(base + suffix); };
    var hoursBox = get('-hours-box'), hoursColon = get('-hours-colon'), minsBox = get('-mins'), secsBox = get('-secs');
    var bannerText = get('-text'), digits = get('-digits');
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    var interval = null;
    var tick = function () {
      if (timeLeft <= 0) {
        if (interval) clearInterval(interval);
        if (bannerText) bannerText.textContent = cfg.expiryText || '';
        if (digits) digits.style.display = 'none';
        if (cfg.expiryAction === 'hide') banner.style.display = 'none';
        else if (cfg.expiryAction === 'redirect' && cfg.redirect && /^(https?:)?\/\//i.test(cfg.redirect)) window.location.href = cfg.redirect;
        return;
      }
      var h = Math.floor(timeLeft / 3600), m = Math.floor((timeLeft % 3600) / 60), sec = timeLeft % 60;
      if (hoursBox && hoursColon) {
        hoursBox.style.display = h > 0 ? 'block' : 'none';
        hoursColon.style.display = h > 0 ? 'block' : 'none';
        if (h > 0) hoursBox.textContent = pad(h);
      }
      if (minsBox) minsBox.textContent = pad(m);
      if (secsBox) secsBox.textContent = pad(sec);
      timeLeft--;
    };
    tick();
    interval = setInterval(tick, 1000);
  };

  /** Rich text paragraph (Quill, bundled with the plugin). */
  FormRuntime.prototype.initRichText = function (container) {
    if (container._wpvfbQuill || typeof window.Quill !== 'function') return;
    var cfg = {};
    try { cfg = JSON.parse(container.getAttribute('data-wpvfb-rich') || '{}'); } catch (e) {}
    var quill = new window.Quill(container, {
      theme: 'snow',
      placeholder: cfg.placeholder || '',
      modules: {
        toolbar: [[{ header: [1, 2, 3, false] }], ['bold', 'italic', 'underline'], ['link'], [{ list: 'ordered' }, { list: 'bullet' }], ['clean']]
      }
    });
    container._wpvfbQuill = quill;
    if (cfg.value) quill.clipboard.dangerouslyPasteHTML(cfg.value);
    var id = (container.id || '').replace(/^editor-container-/, '');
    var hidden = this.byId(id + '-input');
    var sync = function () { if (hidden) hidden.value = quill.root.innerHTML; };
    quill.on('text-change', sync);
    sync();
    var wrapper = container.parentNode;
    var toolbar = wrapper && wrapper.querySelector('.ql-toolbar');
    if (toolbar) toolbar.style.border = 'none';
    container.style.border = 'none';
    container.style.borderTop = '1px solid ' + (cfg.borderColor || '#E5E7EB');
    if (cfg.textColor) quill.root.style.color = cfg.textColor;
  };

  // ---------------------------------------------------------------------------
  // Conditional logic
  // ---------------------------------------------------------------------------
  FormRuntime.prototype.inputsFor = function (fieldId) {
    var exact = 'fields[' + fieldId + ']';
    return this.qsa('[name]').filter(function (input) {
      var n = input.name;
      if (n !== exact && n.indexOf(exact + '[') !== 0) return false;
      return !input.closest('[data-wpvfb-nested]');
    });
  };

  FormRuntime.prototype.valueOf = function (fieldId) {
    var inputs = this.inputsFor(fieldId);
    if (inputs.length === 0) return '';
    var first = inputs[0];
    if (first.type === 'checkbox' && first.name.slice(-2) === '[]') {
      return inputs.filter(function (i) { return i.checked; }).map(function (i) { return i.value; });
    }
    // Switches submit their off value when unchecked (data-off-value), like the server stores it.
    if (first.type === 'checkbox') return first.checked ? first.value : (first.getAttribute('data-off-value') || '');
    if (first.type === 'radio') {
      var checked = inputs.filter(function (i) { return i.checked; })[0];
      return checked ? checked.value : '';
    }
    if (first.tagName === 'SELECT' && first.multiple) {
      return toArray(first.options).filter(function (o) { return o.selected; }).map(function (o) { return o.value; });
    }
    if (inputs.length > 1) return inputs.map(function (i) { return i.value; });
    return first.value;
  };

  FormRuntime.prototype.isLogicMet = function (logic) {
    var self = this;
    var results = (logic.rules || []).map(function (rule) {
      if (!rule.fieldId) return false;
      return evaluateRule(rule.operator || 'is', self.valueOf(rule.fieldId), rule.value);
    });
    var met = logic.match === 'any' ? results.some(Boolean) : results.every(Boolean);
    return logic.action === 'hide' ? !met : met;
  };

  /** Visible = own logic passes, not admin-hidden, and every ancestor container visible. */
  FormRuntime.prototype.isFieldVisible = function (fieldId, memo) {
    memo = memo || {};
    if (memo[fieldId] !== undefined) return memo[fieldId];
    var f = this.fields[fieldId];
    var visible = true;
    if (f) {
      if (f.h) visible = false;
      else if (f.l && f.l.rules && f.l.rules.length) visible = this.isLogicMet(f.l);
    }
    memo[fieldId] = visible;
    return visible;
  };

  FormRuntime.prototype.applyLogic = function () {
    var self = this;
    var memo = {};
    this.qsa('[data-wpvfb-field]').forEach(function (root) {
      var id = root.getAttribute('data-wpvfb-field');
      var f = self.fields[id];
      if (!f || (!f.l && !f.h)) return;
      if (f.h) return; // Admin-only fields stay as rendered (hidden).
      var show = self.isFieldVisible(id, memo);
      if (show) root.removeAttribute('data-wpvfb-hidden');
      else root.setAttribute('data-wpvfb-hidden', '1');
    });
    runHooks('logic', this, memo);
    // Required follows visibility and comes back when the field is shown again.
    this.qsa('[data-wpvfb-req]').forEach(function (input) {
      var flags = input.getAttribute('data-wpvfb-req');
      if (self.isHidden(input)) {
        input.removeAttribute('required');
        if (flags.indexOf('d') !== -1) input.removeAttribute('data-required');
      } else {
        if (flags.indexOf('n') !== -1) input.setAttribute('required', 'required');
        if (flags.indexOf('d') !== -1) input.setAttribute('data-required', 'true');
      }
    });
  };

  FormRuntime.prototype.isHidden = function (node) {
    return !!node.closest('[data-wpvfb-hidden="1"], [data-wpvfb-skip="1"]');
  };

  // ---------------------------------------------------------------------------
  // Dropdowns (embed-script initializeChoicesDropdowns ~4252): placeholder + defaults; multi-select UI
  // ---------------------------------------------------------------------------
  FormRuntime.prototype.initDropdown = function (select) {
    if (select.getAttribute('data-wpvfb-ready')) return;
    select.setAttribute('data-wpvfb-ready', '1');
    var isMulti = select.multiple;
    var placeholder = select.getAttribute('data-placeholder') || 'Please select';
    var defaults = [];
    try {
      var raw = JSON.parse(select.getAttribute('data-default-value') || '""');
      defaults = Array.isArray(raw) ? raw.map(String) : (raw === '' || raw === null ? [] : [String(raw)]);
    } catch (e) {}

    var options = toArray(select.options);
    if (!isMulti) {
      var hasEmpty = options.some(function (o) { return o.value === ''; });
      if (!hasEmpty) {
        var ph = new Option(placeholder, '');
        ph.disabled = true;
        ph.hidden = true;
        select.insertBefore(ph, select.firstChild);
      }
      var target = defaults.length ? defaults[0] : '';
      toArray(select.options).forEach(function (o) {
        var on = o.value === target && (target !== '' || o === select.options[0]);
        o.defaultSelected = on;
        o.selected = on;
      });
      if (!toArray(select.options).some(function (o) { return o.selected; })) {
        select.options[0].defaultSelected = true;
        select.selectedIndex = 0;
      }
      return;
    }

    options.forEach(function (o) {
      var on = defaults.indexOf(o.value) !== -1;
      o.defaultSelected = on;
      o.selected = on;
    });
    this.buildMultiSelect(select, placeholder);
  };

  FormRuntime.prototype.buildMultiSelect = function (select, placeholder) {
    var box = el('div', { className: 'wpvfb-ms', tabindex: '0', role: 'combobox', 'aria-haspopup': 'listbox', 'aria-expanded': 'false' });
    box.style.cssText = select.style.cssText;
    var chips = el('div', { style: 'display:flex;flex-wrap:wrap;gap:6px;align-items:center;' });
    var caret = el('span', { className: 'wpvfb-ms-caret', 'aria-hidden': 'true' }, '▾');
    var list = el('div', { className: 'wpvfb-ms-list', role: 'listbox', 'aria-multiselectable': 'true' });
    list.style.display = 'none';
    box.appendChild(chips);
    box.appendChild(caret);
    box.appendChild(list);
    select.style.display = 'none';
    select.setAttribute('aria-hidden', 'true');
    select.tabIndex = -1;
    select.parentNode.insertBefore(box, select.nextSibling);
    select._wpvfbProxy = box;
    var label = select.id ? this.form.querySelector('label[for="' + cssEscape(select.id) + '"]') : null;
    if (label) label.addEventListener('click', function (e) { e.preventDefault(); box.focus(); });

    var activeIndex = -1;
    var render = function () {
      while (chips.firstChild) chips.removeChild(chips.firstChild);
      var selected = toArray(select.options).filter(function (o) { return o.selected; });
      if (!selected.length) chips.appendChild(el('span', { className: 'wpvfb-ms-placeholder' }, placeholder));
      selected.forEach(function (o) {
        var chip = el('span', { className: 'wpvfb-ms-chip' }, o.text);
        var x = el('button', { type: 'button', 'aria-label': 'Remove ' + o.text }, '×');
        x.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          o.selected = false;
          fire(select, 'change');
        });
        chip.appendChild(x);
        chips.appendChild(chip);
      });
      while (list.firstChild) list.removeChild(list.firstChild);
      toArray(select.options).forEach(function (o, idx) {
        if (o.disabled && o.value === '') return;
        var item = el('div', { className: 'wpvfb-ms-option' + (idx === activeIndex ? ' is-active' : ''), role: 'option', 'aria-selected': o.selected ? 'true' : 'false', 'data-index': String(idx) }, o.text);
        list.appendChild(item);
      });
    };
    var setOpen = function (open) {
      list.style.display = open ? 'block' : 'none';
      box.setAttribute('aria-expanded', open ? 'true' : 'false');
      var container = box.closest('.field-container');
      if (container) container.style.zIndex = open ? '35' : '30';
    };
    var toggleOption = function (idx) {
      var o = select.options[idx];
      if (!o || o.disabled) return;
      o.selected = !o.selected;
      fire(select, 'change');
    };
    box.addEventListener('mousedown', function (e) {
      if (e.target.closest('.wpvfb-ms-chip button')) return;
      var item = e.target.closest('.wpvfb-ms-option');
      e.preventDefault();
      box.focus();
      if (item) {
        toggleOption(parseInt(item.getAttribute('data-index'), 10));
        return;
      }
      setOpen(list.style.display === 'none');
    });
    box.addEventListener('keydown', function (e) {
      var count = select.options.length;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        setOpen(true);
        activeIndex = e.key === 'ArrowDown' ? Math.min(count - 1, activeIndex + 1) : Math.max(0, activeIndex - 1);
        render();
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (list.style.display === 'none') setOpen(true);
        else if (activeIndex >= 0) toggleOption(activeIndex);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    });
    box.addEventListener('blur', function () { setOpen(false); });
    select.addEventListener('change', render);
    select._wpvfbRender = render;
    render();
  };

  // ---------------------------------------------------------------------------
  // Date picker inputs (embed-script initializeFlatpickrInputs ~4464 / buildFlatpickrConfig ~4336)
  // ---------------------------------------------------------------------------
  FormRuntime.prototype.initDateInput = function (input) {
    if (input.getAttribute('data-wpvfb-ready')) return;
    input.setAttribute('data-wpvfb-ready', '1');
    var format = input.getAttribute('data-date-format') || 'm/d/Y';
    var isBooking = input.getAttribute('data-booking-mode') === 'true';
    var blackoutDays = (input.getAttribute('data-booking-blackout-days') || '').split(',').filter(function (s) { return s !== ''; }).map(Number);
    var blackoutDates = (input.getAttribute('data-booking-blackout-dates') || '').split(',').map(trim).filter(Boolean);
    var opts = {
      format: format,
      isDisabled: isBooking ? function (date) {
        var today = new Date();
        today.setHours(0, 0, 0, 0);
        if (date < today) return true;
        if (blackoutDays.indexOf(date.getDay()) !== -1) return true;
        return blackoutDates.indexOf(isoDay(date)) !== -1;
      } : null
    };
    input.setAttribute('autocomplete', 'off');
    var open = function () { datePicker.open(input, opts); };
    input.addEventListener('focus', open);
    input.addEventListener('click', open);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Tab') datePicker.close();
    });
    input.addEventListener('input', function () {
      if (datePicker.input === input) datePicker.render();
    });
  };

  // ---------------------------------------------------------------------------
  // Number fields (embed-script initializeNumberFields ~4500). Clamping happens on change, not on every
  // keystroke, so a value like 15 can be typed when min is 5.
  // ---------------------------------------------------------------------------
  FormRuntime.prototype.initNumber = function (input) {
    if (input.type === 'hidden' || input.getAttribute('data-wpvfb-ready')) return;
    input.setAttribute('data-wpvfb-ready', '1');
    var min = input.getAttribute('data-min') !== null && input.getAttribute('data-min') !== '' ? Number(input.getAttribute('data-min')) : undefined;
    var max = input.getAttribute('data-max') !== null && input.getAttribute('data-max') !== '' ? Number(input.getAttribute('data-max')) : undefined;
    var step = input.getAttribute('data-step') ? Number(input.getAttribute('data-step')) : undefined;
    input.addEventListener('change', function () {
      if (input.value === '') return;
      var value = Number(input.value);
      if (isNaN(value)) return;
      if (min !== undefined && !isNaN(min) && value < min) value = min;
      if (max !== undefined && !isNaN(max) && value > max) value = max;
      if (step !== undefined && !isNaN(step) && step !== 0) value = Math.round(value / step) * step;
      if (String(value) !== input.value) input.value = String(+value.toFixed(10));
    });
  };

  // ---------------------------------------------------------------------------
  // Phone country code (embed-script initializeIntlTelInputs ~4555; separateDialCode, initialCountry "us")
  // ---------------------------------------------------------------------------
  FormRuntime.prototype.initPhone = function (input) {
    if (input.getAttribute('data-wpvfb-ready')) return;
    input.setAttribute('data-wpvfb-ready', '1');
    var holder = input.parentNode;
    if (window.getComputedStyle(holder).position === 'static') holder.style.position = 'relative';
    var box = el('div', { className: 'wpvfb-tel-country' });
    var flag = el('span', { 'aria-hidden': 'true' });
    var dial = el('span');
    var arrow = el('span', { className: 'wpvfb-tel-arrow', 'aria-hidden': 'true' }, '▼');
    var select = el('select', { 'aria-label': 'Country code' });
    COUNTRIES.forEach(function (c, idx) {
      var o = new Option(flagEmoji(c.iso) + ' ' + c.name + ' (+' + c.dial + ')', c.iso);
      if (idx === 0) o.defaultSelected = true;
      select.appendChild(o);
      if (idx === PREFERRED_COUNTRIES - 1) {
        var sep = new Option('──────', '');
        sep.disabled = true;
        select.appendChild(sep);
      }
    });
    box.appendChild(flag);
    box.appendChild(dial);
    box.appendChild(arrow);
    box.appendChild(select);
    holder.insertBefore(box, input);
    var sync = function () {
      var c = COUNTRIES.filter(function (x) { return x.iso === select.value; })[0] || COUNTRIES[0];
      flag.textContent = flagEmoji(c.iso);
      dial.textContent = '+' + c.dial;
      input._wpvfbDial = c.dial;
      var w = box.offsetWidth;
      if (w > 0) input.style.setProperty('padding-left', (w + 8) + 'px', 'important');
    };
    select.addEventListener('change', function (e) {
      e.stopPropagation();
      sync();
      input.focus();
    });
    select._wpvfbCountry = true;
    input._wpvfbCountrySelect = select;
    sync();
    // Width is 0 while the form is hidden: measure again when shown.
    input.addEventListener('focus', sync);
    if (window.ResizeObserver) new window.ResizeObserver(function () { sync(); }).observe(box);
  };

  /** "+<dial> <number>" unless the visitor already typed an international number. */
  function phoneValue(input) {
    var v = trim(input.value);
    if (!v || v.charAt(0) === '+' || !input._wpvfbDial) return v;
    return '+' + input._wpvfbDial + ' ' + v.replace(/^0+/, '');
  }

  /** Card/switch states are painted on change; replay them after a reset or a clone. */
  FormRuntime.prototype.resyncInlineStates = function (scope) {
    var done = {};
    this.qsa('input[type="checkbox"][data-wpvfb-paint], input[type="radio"][data-wpvfb-paint]', scope).forEach(function (input) {
      if (input.type === 'radio') {
        if (done[input.name]) return;
        var group = toArray((scope || document).querySelectorAll('input[type="radio"]')).filter(function (r) { return r.name === input.name; });
        var checked = group.filter(function (r) { return r.checked; })[0];
        done[input.name] = true;
        input = checked || group[0];
      }
      try {
        input.dispatchEvent(new Event('change'));
      } catch (e) {}
    });
  };

  // ---------------------------------------------------------------------------
  // Login gate (embed-script handleStorefrontAccessGate ~363; WP login instead of store customer accounts)
  // ---------------------------------------------------------------------------
  FormRuntime.prototype.initLoginGate = function () {
    if (this.form.getAttribute('data-require-login') !== 'true') return;
    var gate = this.card.querySelector('.wpvfb-login-gate');
    var loggedIn = document.body && document.body.classList.contains('logged-in');
    var here = encodeURIComponent(window.location.href);
    if (gate) {
      var login = gate.querySelector('.wpvfb-login-btn');
      var register = gate.querySelector('.wpvfb-register-link');
      if (login && config.loginUrl) login.setAttribute('href', config.loginUrl + (config.loginUrl.indexOf('?') === -1 ? '?' : '&') + 'redirect_to=' + here);
      if (register) {
        if (config.registerUrl) register.setAttribute('href', config.registerUrl);
        else register.parentNode.style.display = 'none';
      }
    }
    if (loggedIn) {
      if (gate) gate.style.display = 'none';
      return;
    }
    this.form.style.display = 'none';
    if (gate) gate.style.display = 'block';
  };

  // ---------------------------------------------------------------------------
  // Validation (embed-script submit handler ~5412-6250 and validateForm ~8433)
  // ---------------------------------------------------------------------------
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  // Types with no submitted value of their own (or validated through their own markup).
  var NON_INPUT_TYPES = { section: 1, html: 1, 'static-content': 1, image: 1, submit: 1, submit_button: 1, 'promo-banner': 1, 'trust-badges': 1, 'faq-accordion': 1, 'countdown-banner': 1, grid: 1, captcha: 1, hidden: 1 };

  function isValidUrl(value) {
    var v = trim(value);
    if (/\s/.test(v)) return false;
    try {
      var u = new URL(/^[a-z][a-z0-9+.\-]*:\/\//i.test(v) ? v : 'http://' + v);
      return (u.protocol === 'http:' || u.protocol === 'https:') && u.hostname.indexOf('.') > 0;
    } catch (e) {
      return false;
    }
  }

  function isValidPhone(value) {
    var v = trim(value);
    var digits = v.replace(/\D/g, '');
    return /^[+()\d\s.\-\/]+(\s*(x|ext\.?)\s*\d+)?$/i.test(v) && digits.length >= 6 && digits.length <= 17;
  }

  /** Composite sub-input (fields[id][sub]): name, date, time, address. */
  function compositeBase(name) {
    var m = /^(fields\[[^\]]+\])\[([^\]]+)\]$/.exec(name || '');
    return m ? { base: m[1], sub: m[2] } : null;
  }

  FormRuntime.prototype.isActiveInput = function (input) {
    if (input.disabled || this.isHidden(input)) return false;
    if (input.closest('.wpvfb-hp')) return false;
    var name = input.name || '';
    if (name === 'form_id' || name === 'wpvfb_nonce' || input.hasAttribute('data-wpvfb-ignore')) return false;
    return true;
  };

  /**
   * Returns [{ key, kind, inputs, message }] for `scope` (whole form, a page or a slide).
   * Required: [data-required="true"] / [required]; format: email, url, tel, number.
   */
  FormRuntime.prototype.findProblems = function (scope) {
    var self = this;
    var problems = [];
    var seen = {};
    var add = function (key, kind, inputs, message) {
      if (seen[key]) return;
      seen[key] = true;
      problems.push({ key: key, kind: kind, inputs: inputs, message: message });
    };
    var formInputs = this.qsa('input[name], select[name], textarea[name]');
    var sameName = function (name) { return formInputs.filter(function (i) { return i.name === name && self.isActiveInput(i); }); };

    this.qsa('[data-required="true"], [required]', scope).forEach(function (input) {
      if (!input.name || !self.isActiveInput(input)) return;
      var name = input.name;
      var type = input.type;
      if (runHooks('required', self, input, add) === true) return;
      if (type === 'checkbox' && /\[\]$/.test(name)) {
        var group = sameName(name);
        if (!group.some(function (i) { return i.checked; })) add('g:' + name, 'checkbox-group', group, t('selectMany', 'Please select at least one option'));
        return;
      }
      if (type === 'checkbox') {
        if (!input.checked) add('c:' + name, 'required', [input], t('required', 'This field is required'));
        return;
      }
      if (type === 'radio') {
        var radios = sameName(name);
        if (!radios.some(function (i) { return i.checked; })) add('g:' + name, 'choice', radios, t('selectOne', 'Please select an option'));
        return;
      }
      var comp = compositeBase(name);
      if (comp) {
        var parts = formInputs.filter(function (i) { return compositeBase(i.name) && compositeBase(i.name).base === comp.base && self.isActiveInput(i); });
        var empty = parts.filter(function (i) { return compositeBase(i.name).sub !== 'address2' && trim(i.value) === ''; });
        if (empty.length) add('m:' + comp.base, 'required', parts, t('required', 'This field is required'));
        return;
      }
      if (input.tagName === 'SELECT') {
        var any = toArray(input.options).some(function (o) { return o.selected && o.value !== ''; });
        if (!any) add('s:' + name, 'required', [input], t('required', 'This field is required'));
        return;
      }
      if (input.getAttribute('data-quill') === 'true') {
        self.syncQuill(input);
        var v = trim(input.value);
        if (!v || v === '<p><br></p>') add('q:' + name, 'required', [input], t('required', 'This field is required'));
        return;
      }
      if (trim(input.value) === '') add('v:' + name, 'required', [input], t('required', 'This field is required'));
    });

    // Required fields whose markup carries no required attribute: fall back to the field config.
    Object.keys(this.fields).forEach(function (id) {
      var f = self.fields[id];
      if (!f.r || f.rep || f.h || NON_INPUT_TYPES[f.t]) return;
      var inputs = self.inputsFor(id).filter(function (i) { return self.isActiveInput(i); });
      if (!inputs.length || inputs.some(function (i) { return i.hasAttribute('data-wpvfb-req'); })) return;
      if (scope && scope !== self.form && !inputs.some(function (i) { return scope.contains(i); })) return;
      if (runHooks('requiredConfig', self, id, inputs, add) === true) return;
      var first = inputs[0];
      if (first.type === 'checkbox' || first.type === 'radio') {
        if (!inputs.some(function (i) { return i.checked; })) {
          var multi = first.type === 'checkbox' && /\[\]$/.test(first.name);
          add('cfg:' + id, first.type === 'radio' ? 'choice' : (multi ? 'checkbox-group' : 'required'), inputs, first.type === 'radio' ? t('selectOne', 'Please select an option') : (multi ? t('selectMany', 'Please select at least one option') : t('required', 'This field is required')));
        }
      } else if (first.tagName === 'SELECT') {
        if (!toArray(first.options).some(function (o) { return o.selected && o.value !== ''; })) add('cfg:' + id, 'required', inputs, t('required', 'This field is required'));
      } else if (inputs.every(function (i) { return trim(i.value) === ''; })) {
        add('cfg:' + id, 'required', inputs, t('required', 'This field is required'));
      }
    });

    // Format checks on visible, filled inputs.
    this.qsa('input[type="email"], input[type="url"], input[type="tel"], input[type="number"]', scope).forEach(function (input) {
      if (!input.name || !self.isActiveInput(input) || seen['v:' + input.name]) return;
      var v = trim(input.value);
      if (v === '') return;
      if (input.type === 'email' && !EMAIL_RE.test(v)) add('v:' + input.name, 'format', [input], t('invalidEmail', 'Please enter a valid email address'));
      else if (input.type === 'url' && !isValidUrl(v)) add('v:' + input.name, 'format', [input], t('invalidUrl', 'Please enter a valid URL'));
      else if (input.type === 'tel' && !isValidPhone(v)) add('v:' + input.name, 'format', [input], t('invalidPhone', 'Please enter a valid phone number'));
      else if (input.type === 'number') {
        var n = Number(v);
        var min = input.getAttribute('min'), max = input.getAttribute('max');
        if (isNaN(n) || (min !== null && min !== '' && n < Number(min)) || (max !== null && max !== '' && n > Number(max))) {
          if (!input.closest('[data-time-format]')) add('v:' + input.name, 'format', [input], t('invalidNumber', 'Please enter a valid number'));
        }
      }
    });
    runHooks('problems', this, scope, add);
    return problems;
  };

  /** Element that gets the red error state for a problem (embed-script adds .wpvfb-error to the same targets). */
  FormRuntime.prototype.errorAnchor = function (problem) {
    var input = problem.inputs[0];
    if (!input) return null;
    var custom = runHooks('errorAnchor', this, problem);
    if (custom !== undefined) return custom;
    if (problem.kind === 'checkbox-group' || problem.kind === 'choice') {
      return input.closest('.checkbox-group, .radio-group, .field-container') || null;
    }
    if (input.tagName === 'SELECT' && input._wpvfbProxy) return input._wpvfbProxy;
    if (input.type === 'hidden') {
      if (input.getAttribute('data-quill') === 'true') return input.closest('.quill-wrapper');
      return null;
    }
    if (input.type === 'checkbox') return null;
    return input;
  };

  /** Where the message goes: after the field's input column (inputWrapper.parentNode in embed-script). */
  FormRuntime.prototype.errorHost = function (problem) {
    var input = problem.inputs[0];
    var root = input.closest('[data-wpvfb-field]');
    var body = input.closest('.flex.flex-col.w-full');
    if (body && (!root || root.contains(body))) return body;
    var cell = input.closest('td');
    if (cell) return cell;
    return root || input.parentNode;
  };

  FormRuntime.prototype.showError = function (problem, message) {
    var anchor = this.errorAnchor(problem);
    var marked = [];
    if (anchor) {
      anchor.classList.add('wpvfb-error');
      marked.push(anchor);
    }
    if (problem.kind === 'required' && problem.inputs.length > 1) {
      problem.inputs.forEach(function (i) {
        if (i.type !== 'hidden' && trim(i.value) === '') {
          i.classList.add('wpvfb-error');
          marked.push(i);
        }
      });
    }
    var host = this.errorHost(problem);
    var msg = el('div', { className: 'wpvfb-error-message', role: 'alert', 'data-error-key': problem.key }, message || problem.message);
    host.appendChild(msg);
    problem.inputs.forEach(function (i) { i.setAttribute('aria-invalid', 'true'); });
    this.errors.push({ key: problem.key, marked: marked, msg: msg, inputs: problem.inputs });
  };

  FormRuntime.prototype.removeError = function (key) {
    this.errors = this.errors.filter(function (err) {
      if (err.key !== key) return true;
      err.marked.forEach(function (m) { m.classList.remove('wpvfb-error'); });
      if (err.msg.parentNode) err.msg.parentNode.removeChild(err.msg);
      err.inputs.forEach(function (i) { i.removeAttribute('aria-invalid'); });
      return false;
    });
  };

  FormRuntime.prototype.clearErrors = function () {
    var self = this;
    this.errors.slice().forEach(function (err) { self.removeError(err.key); });
  };

  /** When a value changes, drop errors that no longer apply to that field. */
  FormRuntime.prototype.clearErrorFor = function (target) {
    if (!target || !this.errors.length) return;
    var self = this;
    var related = this.errors.filter(function (err) {
      return err.inputs.indexOf(target) !== -1 || err.inputs.some(function (i) { return i.name && i.name === target.name; });
    });
    if (!related.length) return;
    var scope = target.closest('[data-wpvfb-field]') || this.form;
    var still = {};
    this.findProblems(scope).forEach(function (p) { still[p.key] = true; });
    related.forEach(function (err) { if (!still[err.key]) self.removeError(err.key); });
  };

  /** Validate a scope; shows inline messages and focuses/scrolls to the first error. */
  FormRuntime.prototype.validate = function (scope) {
    var self = this;
    this.clearErrors();
    var problems = this.findProblems(scope || this.form);
    problems.forEach(function (p) { self.showError(p); });
    if (problems.length) {
      var firstEl = this.errorAnchor(problems[0]) || problems[0].inputs[0];
      if (firstEl && firstEl.scrollIntoView) firstEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return false;
    }
    return true;
  };

  FormRuntime.prototype.syncQuill = function (hidden) {
    var wrapper = hidden.closest('.quill-wrapper');
    var editor = wrapper ? wrapper.querySelector('.ql-editor') : null;
    if (editor) hidden.value = editor.innerHTML;
  };

  // ---------------------------------------------------------------------------
  // Submission (contract: wpvfb-frontend.js; UI: embed-script submit handler ~5412 / ~6905-7030)
  // ---------------------------------------------------------------------------
  FormRuntime.prototype.requestSubmit = function () {
    if (typeof this.form.requestSubmit === 'function') this.form.requestSubmit();
    else this.form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
  };

  FormRuntime.prototype.setBusy = function (button, busy) {
    if (!button) return;
    if (busy) {
      button._wpvfbNodes = toArray(button.childNodes).map(function (n) { return n.cloneNode(true); });
      button._wpvfbOpacity = button.style.opacity;
      button.disabled = true;
      button.setAttribute('aria-busy', 'true');
      while (button.firstChild) button.removeChild(button.firstChild);
      button.appendChild(el('span', { className: 'wpvfb-spinner', role: 'status', 'aria-hidden': 'true' }));
      button.appendChild(document.createTextNode(t('submitting', 'Submitting...')));
    } else {
      button.disabled = false;
      button.removeAttribute('aria-busy');
      if (button._wpvfbNodes) {
        while (button.firstChild) button.removeChild(button.firstChild);
        button._wpvfbNodes.forEach(function (n) { button.appendChild(n); });
        button._wpvfbNodes = null;
      }
    }
  };

  FormRuntime.prototype.onSubmit = function (e) {
    var self = this;
    e.preventDefault();
    if (this.submitting) return;

    var honeypot = this.form.querySelector('input[name="wpvfb_honeypot"]');
    if (honeypot && honeypot.value) return;

    // Add-on layouts may take over (e.g. move to the next step instead of submitting).
    if (runHooks('beforeSubmit', this, e) === true) return;

    if (!this.validate(this.form)) {
      runHooks('invalid', this);
      return;
    }

    var button = e.submitter && e.submitter.type === 'submit' && e.submitter.getAttribute('aria-hidden') !== 'true'
      ? e.submitter
      : this.form.querySelector('button[type="submit"]:not([aria-hidden="true"])');
    this.submitting = true;
    this.setBusy(button, true);

    var done = function () {
      // A reCAPTCHA token is single-use, whatever the outcome.
      if (window.wpvfbRecaptcha) window.wpvfbRecaptcha.reset(self.form);
      self.submitting = false;
      self.setBusy(button, false);
      runHooks('submitDone', self);
    };

    var tokenUrl = config.tokenUrl || '';
    // Cookies are omitted on purpose: the endpoint is public, and sending a logged-in cookie without a
    // wp_rest nonce would make WordPress treat the request as user 0 and reject the form nonce.
    // Login-gated forms instead authenticate with the cookie + wp_rest nonce so the server sees the user.
    var gated = self.form.getAttribute('data-require-login') === 'true' && config.restNonce;
    var auth = gated ? { credentials: 'same-origin', headers: { 'X-WP-Nonce': config.restNonce } } : { credentials: 'omit' };
    (window.wpvfbRecaptcha ? window.wpvfbRecaptcha.token(self.form) : Promise.resolve())
      .then(function () { return fetch(tokenUrl + (tokenUrl.indexOf('?') === -1 ? '?' : '&') + '_=' + Date.now(), Object.assign({ cache: 'no-store' }, auth)); })
      .then(function (res) { return res.json(); })
      .then(function (token) {
        var nonceInput = self.form.querySelector('input[name="wpvfb_nonce"]');
        if (nonceInput) nonceInput.value = token && token.nonce ? token.nonce : '';
        return fetch(config.submitUrl, Object.assign({ method: 'POST', body: self.buildFormData() }, auth));
      })
      .then(function (res) {
        return res.json().then(function (data) { return { ok: res.ok, data: data || {} }; }, function () { return { ok: false, data: {} }; });
      })
      .then(function (result) {
        var data = result.data;
        if (result.ok && data.success) {
          self.onSuccess(data);
        } else {
          var message = (data && data.message) || t('submitFailed', 'Submission failed');
          runHooks('submitError', self, message);
          showNotification(message, 'error');
        }
      })
      .catch(function (err) {
        if (window.console) console.error('Submission error:', err);
        var message = t('genericError', 'Something went wrong. Please try again.');
        runHooks('submitError', self, message);
        showNotification(message, 'error');
      })
      .then(done, done);
  };

  FormRuntime.prototype.buildFormData = function () {
    var self = this;
    this.qsa('input[data-quill="true"]').forEach(function (i) { self.syncQuill(i); });
    var fd = new FormData(this.form);
    // An unchecked switch submits its off value, so "is Off" rules and the stored entry see it.
    this.qsa('input[type="checkbox"][data-off-value]').forEach(function (input) {
      if (!input.checked && input.name && !input.disabled && !fd.has(input.name)) fd.set(input.name, input.getAttribute('data-off-value'));
    });
    this.qsa('input[type="tel"]').forEach(function (input) {
      if (input._wpvfbDial && input.name && !input.disabled) fd.set(input.name, phoneValue(input));
    });
    return fd;
  };

  FormRuntime.prototype.onSuccess = function (data) {
    var self = this;
    // Lets add-ons and site code react.
    this.wrap.dispatchEvent(new CustomEvent('wpvfb:submitted', { bubbles: true, detail: { formId: this.formId } }));
    this.form.dispatchEvent(new CustomEvent('wpvfb:submit:success', { detail: data }));
    if (data.redirect_url) {
      window.location.href = data.redirect_url;
      return;
    }

    var message = data.message || t('success', 'Thank you! Your submission has been saved.');
    var showedThankYou = runHooks('success', this, data) === true;
    if (!showedThankYou) {
      // the reference builder hides the form and shows the confirmation in its place.
      var old = this.card.querySelector('.wpvfb-confirmation');
      if (old && old.parentNode) old.parentNode.removeChild(old);
      var box = el('div', { className: 'wpvfb-confirmation', role: 'status', tabindex: '-1' });
      box.innerHTML = message; // Sanitized server-side (wp_kses_post); merge tags are escaped there.
      this.form.parentNode.insertBefore(box, this.form);
      // "Hide form after submission" off: the form stays under the message.
      if (!data.show_form) this.form.style.display = 'none';
      if (data.allow_retake) {
        // Quiz outcome: "Retake quiz" brings the (reset) form back.
        var retake = el('button', { type: 'button', className: 'wpvfb-quiz-retake' }, data.retake_text || t('retake', 'Retake quiz'));
        retake.addEventListener('click', function () {
          if (box.parentNode) box.parentNode.removeChild(box);
          self.form.style.display = '';
          var first = self.form.querySelector('input:not([type="hidden"]), select, textarea');
          if (first) { try { first.focus({ preventScroll: true }); } catch (e) {} }
        });
        box.appendChild(retake);
      }
      try { box.focus({ preventScroll: true }); } catch (e) {}
      var r = box.getBoundingClientRect();
      if (r.top < 0 || r.top > window.innerHeight) box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    this.resetForm();
    void self;
  };

  FormRuntime.prototype.resetForm = function () {
    this.clearErrors();
    this.form.reset();
    this.qsa('input[type="hidden"][data-wpvfb-initial]').forEach(function (i) {
      if (i.name !== 'form_id') i.value = i.getAttribute('data-wpvfb-initial');
    });
    this.qsa('.ql-editor').forEach(function (ed) {
      while (ed.firstChild) ed.removeChild(ed.firstChild);
      var p = el('p');
      p.appendChild(el('br'));
      ed.appendChild(p);
    });
    this.qsa('select').forEach(function (s) { if (s._wpvfbRender) s._wpvfbRender(); });
    this.qsa('input[type="tel"]').forEach(function (i) {
      if (i._wpvfbCountrySelect) fire(i._wpvfbCountrySelect, 'change');
    });
    // Number steppers: hidden value restored above; repaint the visible value and slider.
    this.qsa('input[type="hidden"][data-number-field]').forEach(function (hidden) {
      var form = hidden.form;
      var span = form && form.querySelector('#' + cssEscape(hidden.id + '-val'));
      var slider = form && form.querySelector('#' + cssEscape(hidden.id + '-slider'));
      if (span) span.textContent = hidden.value;
      if (slider) {
        slider.value = hidden.value;
        try { slider.dispatchEvent(new Event('input')); } catch (e) {}
      }
    });
    this.resetHooks.forEach(function (fn) { try { fn(); } catch (e) {} });
    this.resyncInlineStates(this.form);
    runHooks('reset', this);
    this.applyLogic();
    runHooks('update', this);
  };

  // ---------------------------------------------------------------------------
  // Boot
  // ---------------------------------------------------------------------------
  function initAll() {
    injectStyles();
    toArray(document.querySelectorAll('.wpvfb-embed')).forEach(function (wrap) {
      if (wrap.getAttribute('data-wpvfb-runtime') === '1') return;
      var form = toArray(wrap.querySelectorAll('form')).filter(function (f) { return f.closest('.wpvfb-embed') === wrap; })[0];
      if (!form) return;
      wrap.setAttribute('data-wpvfb-runtime', '1');
      try {
        var runtime = new FormRuntime(wrap, form);
        form._wpvfbRuntime = runtime;
        runtime.init();
      } catch (err) {
        if (window.console) console.error('[wpvfb] form init failed', err);
      }
    });
  }

  // Public API for add-ons (see the hook list above FormRuntime).
  window.wpvfbRuntime = window.wpvfbFpRuntime = {
    init: initAll,
    addHook: addHook,
    runHooks: runHooks,
    FormRuntime: FormRuntime,
    nonInputTypes: NON_INPUT_TYPES,
    config: config,
    helpers: {
      t: t, cssEscape: cssEscape, toArray: toArray, fire: fire, el: el, num: num, trim: trim, uid: uid, lower: lower,
      showNotification: showNotification, evaluateRule: evaluateRule, formatDate: formatDate, parseDate: parseDate
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();

/**
 * ═══════════════════════════════════════════════════════════════════
 *  Nutty Singh – Paradise Nuts Website Chatbot Widget
 *  Version   : 1.0.0
 *  Source    : paradise-nuts.vercel.app
 *  Embed     : Drop the 3 files into /public/chatbot/ and add the
 *              snippet before </body> – see README at bottom of file.
 * ═══════════════════════════════════════════════════════════════════
 *
 *  OPTIONAL CONFIG (set before loading this file):
 *  window.NUTTY_SINGH_CONFIG = {
 *    brandName  : 'Paradise Nuts',
 *    shopUrl    : 'https://paradise-nuts.vercel.app/catalog.html',
 *    contactUrl : 'https://paradise-nuts.vercel.app/contact.html',
 *    apiUrl     : '',        // Set to enable LLM backend (future)
 *    apiKey     : '',        // Bearer token for LLM backend
 *    debug      : false      // Enable console logging
 *  };
 * ═══════════════════════════════════════════════════════════════════
 */

(function () {
  'use strict';

  /* ── Guard: prevent double-init ─────────────────────────────── */
  if (window.__NuttySinghLoaded) return;
  window.__NuttySinghLoaded = true;

  /* ── Config ─────────────────────────────────────────────────── */
  var CFG = Object.assign({
    brandName  : 'Paradise Nuts',
    shopUrl    : 'https://paradise-nuts.vercel.app/catalog.html',
    contactUrl : 'https://paradise-nuts.vercel.app/contact.html',
    apiUrl     : '',
    apiKey     : '',
    debug      : false
  }, window.NUTTY_SINGH_CONFIG || {});

  function log() {
    if (CFG.debug) console.log.apply(console, ['[NuttySingh]'].concat(Array.from(arguments)));
  }

  /* ── SVGs ───────────────────────────────────────────────────── */
  var SVG_ALMOND =
    '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">' +
      '<path d="M32 6C22 16 14 28 14 40c0 11 8 18 18 18s18-7 18-18C50 28 42 16 32 6Z" fill="currentColor"/>' +
      '<path d="M32 14c-6 8-10 17-10 26" stroke="#fff" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.55"/>' +
    '</svg>';

  var SVG_SEND =
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">' +
      '<path d="M22 2L11 13" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
    '</svg>';

  /* ── Helper: get current time string ────────────────────────── */
  function timeNow() {
    var d = new Date();
    var h = d.getHours(), m = d.getMinutes();
    var ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    return h + ':' + (m < 10 ? '0' + m : m) + ' ' + ampm;
  }

  /* ── HTML Injection ─────────────────────────────────────────── */
  function buildWidget() {
    var el = document.createElement('div');
    el.id = 'ns-chatbot-widget';
    el.innerHTML = [
      /* ── Launcher ── */
      '<button class="ns-chatbot-launcher" id="ns-chatbot-launcher"',
      '  aria-label="Chat with Nutty Singh – Paradise Nuts Assistant"',
      '  aria-expanded="false" aria-controls="ns-chatbot-panel">',
      '  <span class="ns-chatbot-launcher-tooltip">Chat with Nutty Singh</span>',
      SVG_ALMOND,
      '</button>',

      /* ── Panel ── */
      '<div class="ns-chatbot-panel" id="ns-chatbot-panel"',
      '  role="dialog" aria-modal="true" aria-label="Nutty Singh – Paradise Nuts Chat"',
      '  tabindex="-1">',

      '  <!-- Header -->',
      '  <div class="ns-chatbot-header" role="banner">',
      '    <div class="ns-chatbot-header-left">',
      '      <div class="ns-chatbot-avatar" aria-hidden="true">', SVG_ALMOND, '</div>',
      '      <div class="ns-chatbot-header-info">',
      '        <div class="ns-chatbot-name">Nutty Singh</div>',
      '        <div class="ns-chatbot-subtitle">Paradise Nuts Assistant</div>',
      '        <div class="ns-chatbot-status">',
      '          <div class="ns-chatbot-status-dot" aria-hidden="true"></div>',
      '          <span class="ns-chatbot-status-text">Online</span>',
      '        </div>',
      '      </div>',
      '    </div>',
      '    <div class="ns-chatbot-header-actions">',
      '      <button class="ns-chatbot-header-btn" id="ns-chatbot-minimize"',
      '        aria-label="Minimise chat" title="Minimise">&#8722;</button>',
      '      <button class="ns-chatbot-header-btn" id="ns-chatbot-close"',
      '        aria-label="Close chat" title="Close">&#215;</button>',
      '    </div>',
      '  </div>',

      '  <!-- Messages -->',
      '  <div class="ns-chatbot-messages" id="ns-chatbot-messages"',
      '    role="log" aria-live="polite" aria-atomic="false" aria-label="Chat messages">',
      '    <div class="ns-chatbot-date-chip" aria-hidden="true">Today</div>',
      '  </div>',

      '  <!-- Quick Replies -->',
      '  <div class="ns-chatbot-quick-replies" id="ns-chatbot-quick-replies"',
      '    aria-label="Quick reply suggestions"></div>',

      '  <!-- Input Area -->',
      '  <div class="ns-chatbot-input-area">',
      '    <label class="ns-sr-only" for="ns-chatbot-input">Type your message</label>',
      '    <input class="ns-chatbot-input" id="ns-chatbot-input" type="text"',
      '      placeholder="Ask me anything…" autocomplete="off"',
      '      aria-label="Type your message to Nutty Singh" maxlength="300" />',
      '    <button class="ns-chatbot-send" id="ns-chatbot-send"',
      '      aria-label="Send message" disabled>', SVG_SEND, '</button>',
      '  </div>',

      '  <!-- Footer -->',
      '  <div class="ns-chatbot-footer" aria-hidden="true">',
      '    <span>' + CFG.brandName + '</span> &middot; Powered by Nutty Singh',
      '  </div>',

      '</div>' /* end panel */
    ].join('');

    document.body.appendChild(el);
  }

  /* ── Knowledge Base Lookup ──────────────────────────────────── */
  function findAnswer(userText) {
    var kb = window.NUTTY_KNOWLEDGE_BASE;
    if (!kb || !kb.length) return null;

    var normalized = userText.toLowerCase().trim();

    var bestMatch = null;
    var bestScore = 0;

    for (var i = 0; i < kb.length; i++) {
      var entry = kb[i];
      var score = 0;
      var weight = entry.weight || 1;

      for (var j = 0; j < entry.patterns.length; j++) {
        var pattern = entry.patterns[j].toLowerCase();
        if (normalized.indexOf(pattern) !== -1) {
          /* Longer pattern = more specific = higher score */
          score += pattern.length * weight;
        }
      }

      if (score > bestScore) {
        bestScore = score;
        bestMatch = entry;
      }
    }

    return bestScore > 0 ? bestMatch.answer : null;
  }

  /* ── Fallback Answer ─────────────────────────────────────────── */
  var FALLBACK_ANSWER =
    "I'm sorry, I don't have a confirmed answer for that right now. 🙏<br><br>" +
    "For accurate information, please reach out to the Paradise Nuts team directly:<br><br>" +
    "📞 <strong>+91-98765-43210</strong><br>" +
    "📧 <strong>info@paradisenuts.com</strong><br><br>" +
    "Or visit our <a href='" + CFG.contactUrl + "' target='_blank'>Contact Page</a>. " +
    "We'll be happy to help!";

  /* ── Optional: LLM API call (future upgrade path) ───────────── */
  function callLLM(userText, onSuccess, onError) {
    if (!CFG.apiUrl) { onError('No API URL configured'); return; }

    var headers = { 'Content-Type': 'application/json' };
    if (CFG.apiKey) headers['Authorization'] = 'Bearer ' + CFG.apiKey;

    fetch(CFG.apiUrl, {
      method: 'POST',
      headers: headers,
      body: JSON.stringify({
        message    : userText,
        brand      : CFG.brandName,
        context    : 'Paradise Nuts – premium dry fruits & nuts. Panipat, Haryana.'
      })
    })
      .then(function (r) { return r.json(); })
      .then(function (d) { onSuccess(d.reply || d.answer || d.message || ''); })
      .catch(function (e) { onError(e.message); });
  }

  /* ── UI State ───────────────────────────────────────────────── */
  var isOpen       = false;
  var isTyping     = false;
  var msgCount     = 0;
  var typingTimer  = null;

  /* ── DOM References (set after build) ───────────────────────── */
  var $launcher, $panel, $messages, $quickReplies, $input, $sendBtn,
      $closeBtn, $minimizeBtn;

  /* ── Open / Close ────────────────────────────────────────────── */
  function openPanel() {
    isOpen = true;
    $panel.classList.add('ns-visible');
    $launcher.classList.add('ns-open');
    $launcher.setAttribute('aria-expanded', 'true');
    $panel.setAttribute('aria-hidden', 'false');
    setTimeout(function () {
      $input.focus();
      scrollToBottom(false);
    }, 350);
    log('Panel opened');
  }

  function closePanel() {
    isOpen = false;
    $panel.classList.remove('ns-visible');
    $launcher.classList.remove('ns-open');
    $launcher.setAttribute('aria-expanded', 'false');
    $panel.setAttribute('aria-hidden', 'true');
    $launcher.focus();
    log('Panel closed');
  }

  function togglePanel() {
    isOpen ? closePanel() : openPanel();
  }

  /* ── Scroll ──────────────────────────────────────────────────── */
  function scrollToBottom(smooth) {
    $messages.scrollTo({
      top     : $messages.scrollHeight,
      behavior: smooth ? 'smooth' : 'auto'
    });
  }

  /* ── Render welcome card + initial chips ─────────────────────── */
  function renderWelcome() {
    var card = document.createElement('div');
    card.className = 'ns-chatbot-welcome-card';
    card.innerHTML =
      '<span class="ns-wc-icon">🌰</span>' +
      '<div class="ns-wc-title">Namaste! I\'m Nutty Singh</div>' +
      '<div class="ns-wc-body">Your friendly <strong>Paradise Nuts</strong> assistant.<br>' +
      'Ask me about products, ordering, gifting, or anything else!</div>';
    $messages.appendChild(card);

    renderQuickReplies();
  }

  /* ── Render quick-reply chips ────────────────────────────────── */
  function renderQuickReplies() {
    var chips = window.NUTTY_QUICK_REPLIES || [];
    $quickReplies.innerHTML = '';

    chips.forEach(function (chip) {
      var btn = document.createElement('button');
      btn.className = 'ns-chatbot-chip';
      btn.textContent = chip.label;
      btn.setAttribute('aria-label', 'Quick reply: ' + chip.text);
      btn.addEventListener('click', function () {
        sendMessage(chip.text);
        clearQuickReplies();
      });
      $quickReplies.appendChild(btn);
    });
  }

  function clearQuickReplies() {
    $quickReplies.innerHTML = '';
  }

  /* ── Append a message bubble ─────────────────────────────────── */
  function appendMessage(html, role) {
    msgCount++;
    var row = document.createElement('div');
    row.className = 'ns-chatbot-msg-row ns-' + role;

    if (role === 'bot') {
      var miniAvatar = document.createElement('div');
      miniAvatar.className = 'ns-chatbot-msg-avatar';
      miniAvatar.setAttribute('aria-hidden', 'true');
      miniAvatar.innerHTML = SVG_ALMOND;
      row.appendChild(miniAvatar);
    }

    var bubble = document.createElement('div');
    bubble.className = 'ns-chatbot-bubble';
    if (role === 'bot') {
      bubble.innerHTML = html;
    } else {
      /* User text — escape HTML for safety */
      bubble.textContent = html;
    }

    var ts = document.createElement('div');
    ts.className = 'ns-chatbot-timestamp';
    ts.setAttribute('aria-label', 'Sent at ' + timeNow());
    ts.textContent = timeNow();

    var wrapper = document.createElement('div');
    wrapper.style.display = 'flex';
    wrapper.style.flexDirection = 'column';
    wrapper.style.maxWidth = '82%';
    wrapper.appendChild(bubble);
    wrapper.appendChild(ts);

    row.appendChild(wrapper);
    $messages.appendChild(row);

    requestAnimationFrame(function () { scrollToBottom(true); });
  }

  /* ── Show / hide typing indicator ───────────────────────────── */
  function showTyping() {
    if (isTyping) return;
    isTyping = true;

    var row = document.createElement('div');
    row.className  = 'ns-chatbot-typing';
    row.id         = 'ns-chatbot-typing-indicator';

    var miniAvatar = document.createElement('div');
    miniAvatar.className = 'ns-chatbot-msg-avatar';
    miniAvatar.setAttribute('aria-hidden', 'true');
    miniAvatar.innerHTML = SVG_ALMOND;

    var bubble = document.createElement('div');
    bubble.className = 'ns-chatbot-typing-bubble';
    bubble.setAttribute('aria-label', 'Nutty Singh is typing');
    bubble.setAttribute('role', 'status');
    for (var i = 0; i < 3; i++) {
      var dot = document.createElement('div');
      dot.className = 'ns-chatbot-typing-dot';
      bubble.appendChild(dot);
    }

    row.appendChild(miniAvatar);
    row.appendChild(bubble);
    $messages.appendChild(row);
    scrollToBottom(true);
  }

  function hideTyping() {
    var indicator = document.getElementById('ns-chatbot-typing-indicator');
    if (indicator) indicator.parentNode.removeChild(indicator);
    isTyping = false;
  }

  /* ── Core: send a message ────────────────────────────────────── */
  function sendMessage(text) {
    text = (text || '').trim();
    if (!text) return;

    /* Show user message */
    appendMessage(text, 'user');
    $input.value = '';
    $sendBtn.disabled = true;
    clearQuickReplies();

    log('User:', text);

    /* Show typing indicator after brief delay */
    var TYPING_DELAY = 650 + Math.random() * 450;

    setTimeout(function () {
      showTyping();

      /* Simulate reading time */
      var RESPONSE_DELAY = 700 + Math.min(text.length * 18, 900);

      if (typingTimer) clearTimeout(typingTimer);
      typingTimer = setTimeout(function () {
        hideTyping();

        var answer;

        /* Check if LLM API is configured */
        if (CFG.apiUrl) {
          callLLM(text,
            function (reply) { appendMessage(reply || FALLBACK_ANSWER, 'bot'); },
            function ()      { appendMessage(FALLBACK_ANSWER, 'bot'); }
          );
          return;
        }

        /* Rule-based matching */
        answer = findAnswer(text);
        if (!answer) { answer = FALLBACK_ANSWER; }

        appendMessage(answer, 'bot');
        log('Bot reply matched');

      }, RESPONSE_DELAY);

    }, TYPING_DELAY);
  }

  /* ── Input change handler ────────────────────────────────────── */
  function onInputChange() {
    $sendBtn.disabled = !$input.value.trim();
  }

  /* ── Keyboard navigation (trap focus inside panel) ───────────── */
  function trapFocus(e) {
    if (!isOpen || e.key !== 'Tab') return;

    var focusable = $panel.querySelectorAll(
      'button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
    );
    var arr  = Array.from(focusable);
    var first = arr[0];
    var last  = arr[arr.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  /* ── Init ────────────────────────────────────────────────────── */
  function init() {
    buildWidget();

    /* Cache DOM refs */
    $launcher     = document.getElementById('ns-chatbot-launcher');
    $panel        = document.getElementById('ns-chatbot-panel');
    $messages     = document.getElementById('ns-chatbot-messages');
    $quickReplies = document.getElementById('ns-chatbot-quick-replies');
    $input        = document.getElementById('ns-chatbot-input');
    $sendBtn      = document.getElementById('ns-chatbot-send');
    $closeBtn     = document.getElementById('ns-chatbot-close');
    $minimizeBtn  = document.getElementById('ns-chatbot-minimize');

    $panel.setAttribute('aria-hidden', 'true');

    /* Render welcome content */
    renderWelcome();

    /* ── Event listeners ── */
    $launcher.addEventListener('click', togglePanel);

    $launcher.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); togglePanel(); }
    });

    $closeBtn.addEventListener('click', closePanel);
    $minimizeBtn.addEventListener('click', closePanel);

    $sendBtn.addEventListener('click', function () {
      sendMessage($input.value);
    });

    $input.addEventListener('input', onInputChange);

    $input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        if ($input.value.trim()) sendMessage($input.value);
      }
    });

    document.addEventListener('keydown', function (e) {
      /* Escape closes chat */
      if (e.key === 'Escape' && isOpen) closePanel();
      /* Focus trap */
      trapFocus(e);
    });

    /* Close when clicking outside the panel on desktop */
    document.addEventListener('click', function (e) {
      if (!isOpen) return;
      var widget = document.getElementById('ns-chatbot-widget');
      if (widget && !widget.contains(e.target)) closePanel();
    });

    log('Nutty Singh initialised ✓', CFG);
  }

  /* ── Boot ────────────────────────────────────────────────────── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();

/*
 * ═══════════════════════════════════════════════════════════════════
 *  EMBED INSTRUCTIONS
 * ───────────────────────────────────────────────────────────────────
 *  1. Place these three files in your Vercel project:
 *       /public/chatbot/nutty-singh.css
 *       /public/chatbot/knowledge-base.js
 *       /public/chatbot/nutty-singh.js
 *
 *  2. Add the following before the closing </body> tag in your HTML
 *     (or in your layout file for Next.js / Vite etc.):
 *
 *     <link rel="stylesheet" href="/chatbot/nutty-singh.css" />
 *     <script src="/chatbot/knowledge-base.js" defer></script>
 *     <script src="/chatbot/nutty-singh.js"    defer></script>
 *
 *  3. Optional — configure before loading the script:
 *
 *     <script>
 *       window.NUTTY_SINGH_CONFIG = {
 *         brandName  : 'Paradise Nuts',
 *         shopUrl    : 'https://paradise-nuts.vercel.app/catalog.html',
 *         contactUrl : 'https://paradise-nuts.vercel.app/contact.html',
 *         apiUrl     : '',   // leave empty for rule-based mode
 *         debug      : false
 *       };
 *     </script>
 *
 *  4. To upgrade to LLM mode later, set apiUrl to your backend
 *     endpoint that accepts { message, brand, context } and returns
 *     { reply: "..." }.
 *
 *  Single-file CDN embed (same-domain Vercel):
 *     <script src="https://paradise-nuts.vercel.app/chatbot/nutty-singh.js" defer></script>
 *     (CSS and knowledge-base.js must still be present on the domain)
 * ═══════════════════════════════════════════════════════════════════
 */

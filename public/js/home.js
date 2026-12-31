// v5 homepage interactions. External file because the CSP allows no inline scripts or style
// attributes. Everything is wired through data attributes and ids that exist in the Astro
// components (src/components/v5/*) and src/pages/index.astro. The launch countdown lives in
// public/js/launch.js; the live chat widget is loaded by src/layouts/Base.astro.
(function () {
  'use strict';
  var root = document.documentElement;
  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function closest(el, selector) {
    while (el && el.nodeType === 1) {
      if (el.matches ? el.matches(selector) : false) return el;
      el = el.parentElement;
    }
    return null;
  }
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
  function withBreaks(str) { return esc(str).replace(/\n/g, '<br>'); }
  function bn(n) { return '৳' + Number(n).toLocaleString('en-IN'); }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function nowTime() { var d = new Date(); return pad2(d.getHours()) + ':' + pad2(d.getMinutes()); }
  function svgPaths(paths, size) {
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" aria-hidden="true">' + paths + '</svg>';
  }

  // ---- Inline brand marks (no external images; strict CSP) ------------------------------------------
  var WA_GLYPH = '<path fill="#fff" d="M17.3 14.4c-.3-.15-1.7-.85-2-.94-.26-.1-.46-.14-.65.14-.2.3-.75.94-.92 1.13-.17.2-.33.22-.62.08-1.4-.65-2.3-1.43-3.1-2.83-.15-.26.13-.44.4-.77.1-.14.13-.3.05-.46-.1-.15-.65-1.57-.9-2.15-.24-.56-.47-.48-.65-.49h-.55c-.2 0-.5.07-.77.36-.27.3-1 1-1 2.4 0 1.43 1.03 2.8 1.17 3 .15.2 2.04 3.1 4.94 4.36 1.83.79 2.55.85 3.47.72.56-.08 1.7-.7 1.95-1.37.24-.68.24-1.26.17-1.38-.07-.12-.27-.2-.55-.34Z"/>';
  var MSG_GLYPH = '<path fill="#fff" d="m6.24 14.37 2.94-4.66 2.17-.4 2.33 1.75 3.87-2.39-2.94 4.66-2.17.4-1.64-1.73-3.87 2.37Z"/>';
  var TG_GLYPH = '<path fill="#fff" d="M17.3 7.4 5.7 11c-.5.2-.5.5-.1.6l2.8.9 6.5-4.1c.3-.2.6-.1.4.1l-5.3 4.8-.2 2.9c.3 0 .4-.1.6-.3l1.4-1.3 2.9 2.1c.5.3.9.1 1-.5l1.6-8.8Z"/>';
  var CH_MARK = {
    whatsapp: '<path fill="#25D366" d="M12 2C6.48 2 2 6.48 2 12c0 1.89.52 3.66 1.43 5.17L2.05 22l4.98-1.31A9.96 9.96 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2Z"/>' + WA_GLYPH,
    messenger: '<path fill="#0084FF" d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.44 3.14 7.17l.05 2.35 1.98-.87c.91.25 1.87.38 2.88.38 5.64 0 10-4.13 10-9.7S17.64 2 12 2Z"/>' + MSG_GLYPH,
    instagram: '<rect x="2" y="2" width="20" height="20" rx="5.5" fill="#E1306C"/><rect x="5.5" y="5.5" width="13" height="13" rx="3.8" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="12" cy="12" r="3" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="16.1" cy="7.9" r="1" fill="#fff"/>',
    telegram: '<circle cx="12" cy="12" r="10" fill="#26A5E4"/>' + TG_GLYPH,
    webchat: '<rect x="2" y="2" width="20" height="20" rx="6" fill="#0B6B4F"/><g fill="none" stroke="#fff" stroke-width="1.4"><circle cx="12" cy="12" r="5.2"/><path d="M6.8 12h10.4M12 6.8a8.4 8.4 0 0 1 0 10.4M12 6.8a8.4 8.4 0 0 0 0 10.4"/></g>',
  };

  var ICON = {
    spark: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"></path></svg>',
    clock: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>',
    user: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="8" r="3.4"></circle><path d="M5 20c.8-3.4 3.4-5 7-5s6.2 1.6 7 5"></path></svg>',
    truck: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h11v10H3zM14 10h4l3 3v4h-7z"></path><circle cx="7" cy="18" r="1.7" fill="#fff"></circle><circle cx="17.5" cy="18" r="1.7" fill="#fff"></circle></svg>',
    check: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4.5 4.5L19 7"></path></svg>',
    bkash: '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" fill="#E2136E"/><path d="M11.6 6.2 6.8 11.4l5.8 1.5-1-6.7Z" fill="#fff"/><path d="M11.6 6.2 15.8 9.2l-3.2 3.7-1-6.7Z" fill="#FFD1E4"/><path d="m12.6 12.9-3.9 4.9 6.1-2.2-2.2-2.7Z" fill="#fff"/></svg>',
  };

  function channelSvg(ch, size) { return svgPaths(CH_MARK[ch] || CH_MARK.webchat, size); }

  // ---- 1. Mobile menu -------------------------------------------------------------------------------
  (function initMobileMenu() {
    var menu = $('details.v5-nav-menu');
    if (!menu) return;
    $$('.v5-nav-menu-panel a', menu).forEach(function (link) {
      link.addEventListener('click', function () { menu.removeAttribute('open'); });
    });
    document.addEventListener('click', function (e) {
      if (menu.hasAttribute('open') && !menu.contains(e.target)) menu.removeAttribute('open');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.hasAttribute('open')) {
        menu.removeAttribute('open');
        var summary = $('summary', menu);
        if (summary) summary.focus();
      }
    });
  })();

  // ---- 2. Live inbox demo ---------------------------------------------------------------------------
  (function initInbox() {
    var rootEl = document.getElementById('ib-root');
    var dataEl = document.getElementById('inbox-data');
    if (!rootEl || !dataEl) return;

    var initial;
    try { initial = JSON.parse(dataEl.textContent || '{}'); } catch (err) { return; }
    if (!initial || !Array.isArray(initial.threads) || !initial.threads.length) return;
    var pristine = JSON.stringify(initial);

    var listEl = document.getElementById('ib-list');
    var tabsEl = document.getElementById('ib-tabs');
    var searchEl = document.getElementById('ib-search');
    var liveCountEl = document.getElementById('ib-live-count');
    var liveEl = document.getElementById('ib-live');
    var headEl = document.getElementById('ib-center-head');
    var messagesEl = document.getElementById('ib-messages');
    var emptyEl = document.getElementById('ib-center-empty');
    var composerEl = document.getElementById('ib-composer');
    var copilotEl = document.getElementById('ib-copilot');
    var copilotLineEl = $('.ib-copilot-line', copilotEl);
    var inputEl = document.getElementById('ib-input');
    var sendBtn = document.getElementById('ib-send');
    var sendLabel = document.getElementById('ib-send-label');
    var tabReply = document.getElementById('ib-tab-reply');
    var tabNote = document.getElementById('ib-tab-note');
    var contextEl = document.getElementById('ib-context');
    var centerEl = messagesEl ? messagesEl.parentElement : null;
    var resetBtn = document.getElementById('ib-reset');
    if (!listEl || !tabsEl || !headEl || !messagesEl || !composerEl || !inputEl || !sendBtn || !contextEl) return;

    var state;
    function boot() {
      var data = JSON.parse(pristine);
      state = {
        threads: data.threads,
        couriers: data.couriers || [],
        activeId: data.threads[0].id,
        tab: 'all',
        search: '',
        mode: 'reply',
        nextId: 1,
      };
      if (searchEl) searchEl.value = '';
    }
    function activeThread() {
      for (var i = 0; i < state.threads.length; i++) {
        if (state.threads[i].id === state.activeId) return state.threads[i];
      }
      return null;
    }
    function announce(msg) { if (liveEl) liveEl.textContent = msg; }
    function messageId() { return 'm' + (state.nextId++) + '_' + Date.now(); }
    function addSystem(thread, text) {
      thread.messages.push({ id: messageId(), from: 'system', text: text, time: nowTime() });
    }
    function addLabel(thread, text, tone) {
      if (!thread.labels) thread.labels = [];
      for (var i = 0; i < thread.labels.length; i++) {
        if (thread.labels[i].text.toLowerCase() === text.toLowerCase()) return;
      }
      thread.labels.push({ text: text, tone: tone });
    }

    function matchesTab(thread, tab) {
      if (tab === 'mine') return thread.assignee === 'Rakib';
      if (tab === 'unassigned') return !thread.assignee;
      return true;
    }
    function threadHaystack(t) {
      var parts = [t.name, t.sub, t.channel, t.channelLabel, t.channelShort, t.preview, t.assignee || 'unassigned', 'bkash'];
      if (t.order) {
        var o = t.order;
        parts.push(o.id, o.item, o.sku, o.city, o.state, 'bkash payment');
      }
      (t.labels || []).forEach(function (l) { parts.push(l.text); });
      (t.messages || []).forEach(function (m) {
        if (m.text) parts.push(m.text);
        if (m.courier) parts.push(m.courier);
        if (m.tracking) parts.push(m.tracking);
        if (m.orderId) parts.push(m.orderId);
      });
      return parts.join(' ').toLowerCase();
    }
    function visibleThreads() {
      var q = state.search.trim().toLowerCase();
      var tokens = q ? q.split(/\s+/) : [];
      return state.threads.filter(function (t) {
        if (!matchesTab(t, state.tab)) return false;
        if (!tokens.length) return true;
        var hay = threadHaystack(t);
        for (var i = 0; i < tokens.length; i++) {
          if (hay.indexOf(tokens[i]) === -1) return false;
        }
        return true;
      });
    }
    function ensureActive(visible) {
      if (!visible.length) return;
      for (var i = 0; i < visible.length; i++) {
        if (visible[i].id === state.activeId) return;
      }
      state.activeId = visible[0].id;
    }

    function renderTabs() {
      var total = state.threads.length;
      var mine = state.threads.filter(function (t) { return t.assignee === 'Rakib'; }).length;
      var unassigned = state.threads.filter(function (t) { return !t.assignee; }).length;
      $$('.ib-tab', tabsEl).forEach(function (btn) {
        var tab = btn.getAttribute('data-tab');
        var on = tab === state.tab;
        btn.classList.toggle('active', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        var span = $('span', btn);
        if (span) span.textContent = '(' + (tab === 'mine' ? mine : tab === 'unassigned' ? unassigned : total) + ')';
      });
    }

    function renderList(visible) {
      if (!visible.length) {
        listEl.innerHTML = '<div class="ib-empty-list">No conversations match your search.</div>';
        return;
      }
      listEl.innerHTML = visible.map(function (t) {
        var active = t.id === state.activeId;
        return (
          '<button type="button" class="ib-row' + (active ? ' active' : '') + '" data-thread="' + esc(t.id) + '"' + (active ? ' aria-current="true"' : '') + '>' +
            '<span class="ib-avatar av-' + esc(t.avatar) + '">' +
              '<span class="ib-avatar-ini">' + esc(t.initials) + '</span>' +
              '<span class="ib-avatar-ch ch-' + esc(t.channel) + '">' + channelSvg(t.channel, 11) + '</span>' +
            '</span>' +
            '<span class="ib-row-main">' +
              '<span class="ib-row-top">' +
                '<strong class="ib-row-name">' + esc(t.name) + '</strong>' +
                '<time class="ib-row-time mono">' + esc(t.time) + '</time>' +
              '</span>' +
              '<span class="ib-row-prev">' + esc(t.preview) + '</span>' +
              '<span class="ib-row-meta tone-' + esc(t.metaTone) + '">' + esc(t.channelShort) + ' · ' + esc(t.meta) + '</span>' +
            '</span>' +
          '</button>'
        );
      }).join('');
    }

    function renderHead(t) {
      if (!t) { headEl.hidden = true; return; }
      headEl.hidden = false;
      var slaTone = t.sla && t.sla.tone === 'warn' ? 'warn' : 'ok';
      headEl.innerHTML =
        '<div class="ib-conv-who">' +
          '<span class="ib-ch-badge ch-' + esc(t.channel) + '">' + channelSvg(t.channel, 15) + '</span>' +
          '<div>' +
            '<strong class="ib-conv-name">' + esc(t.name) + ' · ' + esc(t.channelLabel) + '</strong>' +
            '<span class="ib-conv-sub">' + esc(t.sub) + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="ib-conv-tools">' +
          '<span class="ib-sla-pill tone-' + slaTone + '">' + ICON.clock + ' ' + esc(t.sla ? t.sla.label : '') + '</span>' +
          '<span class="ib-assignee-pill">' + ICON.user + ' ' + esc(t.assignee || 'Unassigned') + '</span>' +
        '</div>';
    }

    function payCardHtml(m) {
      var paid = m.payStatus === 'paid';
      return (
        '<div class="ib-msg out">' +
          '<div class="ib-bubble ib-pay-card">' +
            '<div class="ib-pay-head">' +
              '<span class="ib-pay-ico">' + ICON.bkash + '</span>' +
              '<div class="ib-pay-meta"><strong>bKash payment</strong><span>Order ' + esc(m.orderId) + '</span></div>' +
              '<strong class="ib-pay-amt mono">' + bn(m.amount) + '</strong>' +
            '</div>' +
            '<div class="ib-pay-status ' + (paid ? 'paid' : 'pending') + '"><span class="ib-pay-dot"></span>' + (paid ? 'Payment received' : 'Payment link sent · awaiting confirmation') + '</div>' +
          '</div>' +
          '<span class="ib-msg-time mono">' + esc(m.time) + '</span>' +
        '</div>'
      );
    }
    function parcelCardHtml(m) {
      return (
        '<div class="ib-msg out">' +
          '<div class="ib-bubble ib-parcel-card">' +
            '<div class="ib-parcel-head">' +
              '<span class="ib-parcel-ico">' + ICON.truck + '</span>' +
              '<div><strong>Parcel booked</strong><span>' + esc(m.courier) + ' pickup confirmed</span></div>' +
            '</div>' +
            '<div class="ib-parcel-id"><span>Tracking</span><strong class="mono">' + esc(m.tracking) + '</strong></div>' +
          '</div>' +
          '<span class="ib-msg-time mono">' + esc(m.time) + '</span>' +
        '</div>'
      );
    }

    function renderMessages(t) {
      if (!t) return;
      messagesEl.innerHTML = t.messages.map(function (m) {
        if (m.from === 'customer') {
          return '<div class="ib-msg in"><div class="ib-bubble in">' + withBreaks(m.text) + '</div><span class="ib-msg-time mono">' + esc(m.time) + '</span></div>';
        }
        if (m.from === 'ai') {
          return (
            '<div class="ib-msg out">' +
              '<div class="ib-bubble ai">' +
                '<div class="ib-bubble-head">' +
                  '<span class="ib-ai-tag">' + ICON.spark + ' AI reply</span>' +
                  '<span class="ib-confidence">' + esc(m.conf) + '% sure</span>' +
                '</div>' +
                '<p class="ib-ai-text bn">' + withBreaks(m.text) + '</p>' +
                '<span class="ib-ai-source">' + esc(m.meta || '') + ' · ' + esc(m.time) + '</span>' +
              '</div>' +
            '</div>'
          );
        }
        if (m.from === 'agent') {
          return (
            '<div class="ib-msg out">' +
              '<div class="ib-bubble agent">' +
                '<div class="ib-bubble-head">' + esc(m.author || 'Rakib') + ' · you</div>' +
                '<div>' + withBreaks(m.text) + '</div>' +
              '</div>' +
              '<span class="ib-msg-time mono">' + esc(m.time) + '</span>' +
            '</div>'
          );
        }
        if (m.from === 'note') {
          return (
            '<div class="ib-msg out">' +
              '<div class="ib-bubble note">' +
                '<div class="ib-bubble-head">Internal note · ' + esc(m.author || 'Rakib') + '</div>' +
                '<div>' + withBreaks(m.text) + '</div>' +
              '</div>' +
              '<span class="ib-msg-time mono">' + esc(m.time) + '</span>' +
            '</div>'
          );
        }
        if (m.from === 'system') {
          return '<div class="ib-msg out"><div class="ib-bubble system">' + withBreaks(m.text) + '</div></div>';
        }
        if (m.from === 'pay') return payCardHtml(m);
        if (m.from === 'parcel') return parcelCardHtml(m);
        return '';
      }).join('');
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function renderComposer(t) {
      if (!t) return;
      var note = state.mode === 'note';
      if (copilotEl) {
        copilotEl.hidden = !!t.copilotHidden;
        if (copilotLineEl) copilotLineEl.textContent = t.suggestion || '';
      }
      if (tabReply) {
        tabReply.textContent = 'Reply on ' + t.channelLabel;
        tabReply.classList.toggle('active', !note);
        tabReply.setAttribute('aria-selected', !note ? 'true' : 'false');
      }
      if (tabNote) {
        tabNote.classList.toggle('active', note);
        tabNote.setAttribute('aria-selected', note ? 'true' : 'false');
      }
      inputEl.value = note ? (t.noteDraft || '') : (t.draft || '');
      inputEl.placeholder = note ? 'Write an internal note. Only your team sees this...' : 'Write in Bangla, Banglish or English...';
      if (sendLabel) sendLabel.textContent = note ? 'Add note' : 'Send';
    }

    function courierOptions(t) {
      var o = t.order;
      var opts = state.couriers.length ? state.couriers : [
        { id: 'steadfast', name: 'Steadfast' }, { id: 'pathao', name: 'Pathao Courier' }, { id: 'redx', name: 'RedX' }
      ];
      return opts.map(function (c) {
        var checked = o.courierChoice === c.name ? ' checked' : '';
        return (
          '<label class="ib-courier-opt">' +
            '<input class="ib-radio" type="radio" name="ib-courier" value="' + esc(c.name) + '"' + checked + '>' +
            '<span class="ib-courier-opt-l">' + esc(c.name) + '</span>' +
          '</label>'
        );
      }).join('');
    }

    function renderOrder(t) {
      var o = t.order;
      if (!o) return '';
      var pill = { draft: ['Draft', 'pill-draft'], link_sent: ['Link sent', 'pill-link'], paid: ['Paid', 'pill-paid'], booked: ['Booked', 'pill-booked'] }[o.state] || ['Draft', 'pill-draft'];
      var html =
        '<div class="ib-order">' +
          '<div class="ib-order-head">' +
            '<strong class="ib-order-id">Order ' + esc(o.id) + '</strong>' +
            '<span class="ib-pill ' + pill[1] + '">' + pill[0] + '</span>' +
          '</div>' +
          '<div class="ib-order-prod"><strong>' + esc(o.qty) + ' × ' + esc(o.item) + '</strong><span>' + esc(o.sku) + ' · ' + esc(o.stock) + '</span></div>' +
          '<div class="ib-lines">' +
            '<div class="ib-line"><span>Subtotal</span><span class="mono">' + bn(o.subtotal) + '</span></div>' +
            (o.discount > 0 ? '<div class="ib-line disc"><span>Discount ' + esc(o.discountPct) + '%</span><span class="mono">−' + bn(o.discount) + '</span></div>' : '') +
            '<div class="ib-line"><span>Delivery <em class="ib-dest">' + esc(o.city) + '</em></span><span class="mono">' + bn(o.delivery) + '</span></div>' +
            '<div class="ib-line total"><span>Total</span><span class="mono">' + bn(o.total) + '</span></div>' +
          '</div>';

      if (o.state === 'paid' || o.state === 'booked') {
        html += '<div class="ib-order-paid">' + ICON.check + ' Paid ' + bn(o.linkAmount) + (o.paidAt ? ' · ' + esc(o.paidAt) : '') + '</div>';
      }
      if (o.state === 'draft') {
        html += '<button type="button" class="ib-order-btn" data-action="send_link">Send bKash link (' + bn(o.linkAmount) + ')</button>';
      } else if (o.state === 'link_sent') {
        html += '<button type="button" class="ib-order-btn" data-action="confirm_pay">Confirm payment received (' + bn(o.linkAmount) + ')</button>';
      } else if (o.state === 'paid') {
        html +=
          '<div class="ib-courier-label">Book pickup</div>' +
          '<div class="ib-courier-opts" role="radiogroup" aria-label="Courier">' + courierOptions(t) + '</div>' +
          '<button type="button" class="ib-order-btn" data-action="book_courier">Book pickup with ' + esc(o.courierChoice || 'Steadfast') + '</button>';
      } else if (o.state === 'booked') {
        html +=
          '<div class="ib-track">' +
            '<span class="ib-track-ico">' + ICON.truck + '</span>' +
            '<span>' + esc(o.courier || 'Courier') + ' · <strong>' + esc(o.tracking || '') + '</strong></span>' +
          '</div>';
      }
      html += '</div>';
      return html;
    }

    function renderContext(t) {
      if (!t) {
        contextEl.innerHTML = '<div class="ib-ctx-empty">Select a conversation to see its order, SLA and labels.</div>';
        return;
      }
      var slaTone = t.sla && t.sla.tone === 'warn' ? 'warn' : 'ok';
      var assignee;
      if (t.assignee) {
        assignee =
          '<div class="ib-ctx-person">' +
            '<span class="ib-ctx-avatar">' + esc(t.assignee.charAt(0)) + '</span>' +
            '<div><strong>' + esc(t.assignee) + '</strong><span>' + esc(t.assignedLine) + '</span></div>' +
          '</div>';
      } else {
        assignee =
          '<div class="ib-ctx-person">' +
            '<span class="ib-ctx-avatar">?</span>' +
            '<div><strong>Unassigned</strong><span>' + esc(t.assignedLine) + '</span></div>' +
          '</div>' +
          '<button type="button" class="ib-claim-btn" data-action="claim">Claim conversation</button>';
      }
      var labels = (t.labels || []).map(function (l) {
        return '<span class="ib-label lbl-' + esc(l.tone) + '">' + esc(l.text) + '</span>';
      }).join('');
      contextEl.innerHTML =
        '<div class="ib-ctx-block">' +
          '<span class="ib-ctx-label">Assignee</span>' + assignee +
        '</div>' +
        '<div class="ib-ctx-block">' +
          '<div class="ib-ctx-sla-row">' +
            '<span class="ib-ctx-label">First reply SLA</span>' +
            '<span class="ib-sla-pill tone-' + slaTone + '">' + esc(t.sla ? t.sla.label : '') + '</span>' +
          '</div>' +
          '<p class="ib-ctx-note">' + esc(t.sla ? t.sla.note : '') + '</p>' +
        '</div>' +
        '<div class="ib-ctx-block">' +
          '<span class="ib-ctx-label">Labels</span>' +
          '<div class="ib-labels">' + labels + '</div>' +
        '</div>' +
        renderOrder(t);
    }

    function renderAll(opts) {
      opts = opts || {};
      var visible = visibleThreads();
      ensureActive(visible);
      var t = null;
      for (var vi = 0; vi < visible.length; vi++) {
        if (visible[vi].id === state.activeId) { t = visible[vi]; break; }
      }
      renderTabs();
      renderList(visible);
      if (liveCountEl) {
        var total = state.threads.length;
        var filtered = state.tab !== 'all' || state.search.trim() !== '';
        liveCountEl.textContent = filtered ? (visible.length + ' of ' + total + ' threads') : (total + ' active threads');
      }
      if (!t) {
        renderHead(null);
        messagesEl.hidden = true;
        if (emptyEl) emptyEl.hidden = false;
        composerEl.hidden = true;
        renderContext(null);
        return;
      }
      messagesEl.hidden = false;
      if (emptyEl) emptyEl.hidden = true;
      composerEl.hidden = false;
      renderHead(t);
      renderMessages(t);
      renderComposer(t);
      renderContext(t);
      if (opts.focusInput && inputEl) inputEl.focus();
      if (opts.refocusThread) {
        var row = $('.ib-row[data-thread="' + String(t.id).replace(/"/g, '\\"') + '"]', listEl);
        if (row) row.focus({ preventScroll: true });
      }
    }

    // ---- Event wiring ----
    if (tabsEl) {
      tabsEl.addEventListener('click', function (e) {
        var btn = closest(e.target, '.ib-tab');
        if (!btn || !tabsEl.contains(btn)) return;
        state.tab = btn.getAttribute('data-tab') || 'all';
        renderAll();
      });
    }
    if (searchEl) {
      searchEl.addEventListener('input', function () {
        state.search = searchEl.value;
        renderAll();
      });
    }
    listEl.addEventListener('click', function (e) {
      var row = closest(e.target, '.ib-row');
      if (!row || !listEl.contains(row)) return;
      var id = row.getAttribute('data-thread');
      if (!id || id === state.activeId) return;
      state.activeId = id;
      renderAll({ refocusThread: true });
    });

    function switchMode(mode) {
      var t = activeThread();
      if (!t) return;
      // Persist the current draft before switching modes.
      if (state.mode === 'note') t.noteDraft = inputEl.value;
      else t.draft = inputEl.value;
      state.mode = mode === 'note' ? 'note' : 'reply';
      renderComposer(t);
      inputEl.focus();
    }
    if (tabReply) tabReply.addEventListener('click', function () { switchMode('reply'); });
    if (tabNote) tabNote.addEventListener('click', function () { switchMode('note'); });
    inputEl.addEventListener('input', function () {
      var t = activeThread();
      if (!t) return;
      if (state.mode === 'note') t.noteDraft = inputEl.value;
      else t.draft = inputEl.value;
    });
    inputEl.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
        e.preventDefault();
        sendMessage();
      }
    });
    sendBtn.addEventListener('click', sendMessage);

    function sendMessage() {
      var t = activeThread();
      if (!t) return;
      var text = inputEl.value.trim();
      if (!text) { inputEl.focus(); return; }
      var time = nowTime();
      if (state.mode === 'note') {
        t.noteDraft = '';
        t.messages.push({ id: messageId(), from: 'note', text: text, time: time, author: 'Rakib' });
        announce('Internal note added to ' + t.name);
      } else {
        var author = t.assignee || 'Rakib';
        t.draft = '';
        t.messages.push({ id: messageId(), from: 'agent', text: text, time: time, author: author });
        t.preview = text;
        t.time = time;
        t.meta = author + ' · ' + time;
        t.metaTone = 'neutral';
        t.copilotHidden = true;
        t.sla = { tone: 'ok', label: 'Met', note: 'Replied by ' + author + ' · within SLA' };
        announce('Reply sent to ' + t.name);
      }
      renderAll({ focusInput: true });
    }

    function useReply() {
      var t = activeThread();
      if (!t || !t.suggestion) return;
      if (state.mode === 'note') t.noteDraft = inputEl.value;
      state.mode = 'reply';
      t.draft = t.suggestion;
      t.copilotHidden = true;
      announce('Copilot reply added to the composer');
      renderAll({ focusInput: true });
    }

    function generateTracking(courierName) {
      var info = null;
      for (var i = 0; i < state.couriers.length; i++) {
        if (state.couriers[i].name === courierName) { info = state.couriers[i]; break; }
      }
      if (!info) info = { prefix: 'SF-', trackingLength: 5 };
      var digits = '';
      for (var j = 0; j < (info.trackingLength || 5); j++) digits += String(Math.floor(Math.random() * 10));
      return (info.prefix || 'SF-') + digits;
    }

    function handleAction(action) {
      var t = activeThread();
      if (!t) return;
      var o = t.order;
      if (action === 'use-reply') { useReply(); return; }
      if (action === 'claim') {
        if (t.assignee) return;
        t.assignee = 'Rakib';
        t.assignedLine = 'Sales team · round robin';
        t.meta = 'You · ' + nowTime();
        t.metaTone = 'neutral';
        addSystem(t, 'Conversation claimed by Rakib');
        announce('Conversation claimed by you');
        renderAll();
        return;
      }
      if (!o) return;
      var time = nowTime();
      if (action === 'send_link') {
        if (o.state !== 'draft') return;
        o.state = 'link_sent';
        t.messages.push({ id: messageId(), from: 'pay', payStatus: 'pending', amount: o.linkAmount, orderId: o.id, time: time });
        t.preview = 'bKash link sent · ' + bn(o.linkAmount);
        t.time = time;
        t.meta = 'Link sent';
        t.metaTone = 'warn';
        announce('bKash link for ' + bn(o.linkAmount) + ' sent to ' + t.name);
        renderAll();
        return;
      }
      if (action === 'confirm_pay') {
        if (o.state !== 'link_sent') return;
        o.state = 'paid';
        o.paidAt = time;
        for (var i = t.messages.length - 1; i >= 0; i--) {
          if (t.messages[i].from === 'pay') {
            t.messages[i].payStatus = 'paid';
            t.messages[i].time = time;
            t.messages[i].amount = o.linkAmount;
            break;
          }
        }
        addSystem(t, 'bKash payment of ' + bn(o.linkAmount) + ' received · receipt sent');
        t.preview = 'Payment received · ' + bn(o.linkAmount);
        t.time = time;
        t.meta = 'Paid';
        t.metaTone = 'ok';
        addLabel(t, 'Paid', 'green');
        announce('Payment of ' + bn(o.linkAmount) + ' confirmed for ' + t.name);
        renderAll();
        return;
      }
      if (action === 'book_courier') {
        if (o.state !== 'paid') return;
        var choice = o.courierChoice || 'Steadfast';
        var tracking = generateTracking(choice);
        o.state = 'booked';
        o.courier = choice;
        o.tracking = tracking;
        t.messages.push({ id: messageId(), from: 'parcel', courier: choice, tracking: tracking, time: time });
        addSystem(t, 'Pickup booked with ' + choice + ' · tracking ' + tracking);
        t.preview = choice + ' pickup booked';
        t.time = time;
        t.meta = 'Booked';
        t.metaTone = 'ok';
        addLabel(t, 'Parcel booked', 'green');
        announce('Pickup booked with ' + choice + ' · tracking ' + tracking);
        renderAll();
        return;
      }
    }

    rootEl.addEventListener('click', function (e) {
      var actionEl = closest(e.target, '[data-action]');
      if (!actionEl || !rootEl.contains(actionEl)) return;
      handleAction(actionEl.getAttribute('data-action'));
    });
    contextEl.addEventListener('change', function (e) {
      var target = e.target;
      if (!target || target.name !== 'ib-courier') return;
      var t = activeThread();
      if (!t || !t.order) return;
      t.order.courierChoice = target.value;
      var btn = $('[data-action="book_courier"]', contextEl);
      if (btn) btn.textContent = 'Book pickup with ' + target.value;
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        boot();
        state.mode = 'reply';
        announce('Inbox reset to its starting state');
        renderAll();
      });
    }

    boot();
    renderAll();
  })();

  // ---- 3. Support assignment SLA filter (All / Overdue) --------------------------------------------
  (function initSlaFilter() {
    var tbody = document.getElementById('sla-tbody');
    var buttons = $$('.sla-fbtn');
    if (!tbody || !buttons.length) return;

    function applyFilter(filter) {
      $$('tr', tbody).forEach(function (row) {
        var overdue = row.getAttribute('data-overdue') === 'true';
        row.hidden = filter === 'overdue' && !overdue;
      });
      buttons.forEach(function (b) {
        var on = b.getAttribute('data-filter') === filter;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyFilter(btn.getAttribute('data-filter') === 'overdue' ? 'overdue' : 'all');
      });
    });
  })();

  // ---- 4. Pricing currency toggle (BDT / USD) ------------------------------------------------------
  (function initCurrencyToggle() {
    var bdtBtn = document.getElementById('cur-bdt');
    var usdBtn = document.getElementById('cur-usd');
    if (!bdtBtn || !usdBtn) return;

    function setCurrency(cur) {
      var isUsd = cur === 'usd';
      bdtBtn.classList.toggle('active', !isUsd);
      usdBtn.classList.toggle('active', isUsd);
      bdtBtn.setAttribute('aria-pressed', !isUsd ? 'true' : 'false');
      usdBtn.setAttribute('aria-pressed', isUsd ? 'true' : 'false');
      $$('.p-price').forEach(function (el) {
        var next = el.getAttribute(isUsd ? 'data-usd' : 'data-bdt');
        if (next != null) el.textContent = next;
      });
    }

    bdtBtn.addEventListener('click', function () { setCurrency('bdt'); });
    usdBtn.addEventListener('click', function () { setCurrency('usd'); });
  })();

  // ---- 5. Deep-dive guide drawer (native <dialog>, templates cloned on open) -------------------------
  (function initGuideDrawer() {
    var dialog = document.getElementById('guide-dialog');
    if (!dialog || typeof dialog.showModal !== 'function') return;
    var lastTrigger = null;

    function fill(key) {
      var tpl = document.getElementById('guide-tpl-' + key) || document.getElementById('guide-tpl-arch');
      if (!tpl) return false;
      dialog.innerHTML = '';
      dialog.appendChild(tpl.content.cloneNode(true));
      return true;
    }
    function closeGuide() {
      if (dialog.open) dialog.close();
    }

    document.addEventListener('click', function (e) {
      var trigger = closest(e.target, '[data-guide-open]');
      if (!trigger) return;
      // Let modified clicks (new tab, download, etc.) follow the link's real href.
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (!fill(trigger.getAttribute('data-guide-open'))) return;
      e.preventDefault();
      lastTrigger = trigger;
      if (!dialog.open) dialog.showModal();
      var closeBtn = dialog.querySelector('[data-guide-close]');
      if (closeBtn) closeBtn.focus({ preventScroll: true });
      var scrollHost = dialog.querySelector('.guide-panel');
      if (scrollHost) scrollHost.scrollTop = 0;
    });

    dialog.addEventListener('click', function (e) {
      // Clicks on the backdrop land on the <dialog> element itself.
      if (e.target === dialog) { closeGuide(); return; }
      var closeBtn = closest(e.target, '[data-guide-close]');
      if (closeBtn && dialog.contains(closeBtn)) closeGuide();
    });

    dialog.addEventListener('close', function () {
      dialog.innerHTML = '';
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus({ preventScroll: true });
      }
      lastTrigger = null;
    });
  })();

  // ---- 6. Section reveal + stagger (only when motion is welcome) -----------------------------------
  (function initReveal() {
    if (reduceMotion || !('IntersectionObserver' in window)) return;
    var items = $$('[data-reveal]');
    if (!items.length) return;

    // Stagger delay is set through CSSOM so the strict CSP (no style attributes) stays intact.
    $$('[data-reveal-stagger]').forEach(function (group) {
      var kids = $$('[data-reveal]', group);
      kids.forEach(function (el, i) {
        el.style.transitionDelay = Math.min(i, 8) * 70 + 'ms';
      });
    });

    root.classList.add('v5-motion');

    var pending = items.slice();
    var fallbackRaf = 0;

    function reveal(el) {
      if (!el.classList.contains('is-in')) el.classList.add('is-in');
      observer.unobserve(el);
      var clear = function () {
        el.style.transitionDelay = '';
        el.removeEventListener('transitionend', clear);
      };
      el.addEventListener('transitionend', clear);
      setTimeout(clear, 1400);
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) reveal(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });

    items.forEach(function (el) { observer.observe(el); });

    // Fast anchor jumps or flicks can skip past a section between observer frames; catch anything
    // now at or above the bottom of the viewport so it never stays hidden.
    function sweep() {
      fallbackRaf = 0;
      var limit = window.innerHeight * 0.96;
      pending = pending.filter(function (el) {
        if (el.classList.contains('is-in')) return false;
        if (el.getBoundingClientRect().top < limit) {
          reveal(el);
          return false;
        }
        return true;
      });
      if (!pending.length) {
        window.removeEventListener('scroll', scheduleSweep);
        window.removeEventListener('resize', scheduleSweep);
      }
    }
    function scheduleSweep() {
      if (!fallbackRaf) fallbackRaf = requestAnimationFrame(sweep);
    }
    window.addEventListener('scroll', scheduleSweep, { passive: true });
    window.addEventListener('resize', scheduleSweep, { passive: true });
  })();

  // ---- 7. Scroll-linked floating letter journey ------------------------------------------------------
  (function initLetterJourney() {
    var main = document.querySelector('[data-journey-main]');
    var svg = document.getElementById('journey-svg');
    var guide = document.getElementById('j-guide');
    var trail = document.getElementById('j-trail');
    var nodes = document.getElementById('j-nodes');
    var env = document.getElementById('floating-env');
    if (!main || !svg || !guide || !trail || !nodes || !env) return;
    var isPage = main.hasAttribute('data-journey-page');
    var rail = document.querySelector('.stop-rail');

    function trimLabel(value) {
      var s = String(value || '').replace(/\s+/g, ' ').trim();
      if (s.length > 42) s = s.slice(0, 40).replace(/[\s,;:.-]+$/, '') + '...';
      return s;
    }
    function labelFor(el) {
      var label = (el.getAttribute('aria-label') || '').trim();
      if (label) return label;
      var labelledBy = el.getAttribute('aria-labelledby');
      if (labelledBy) {
        var ref = document.getElementById(labelledBy);
        if (ref && ref.textContent.trim()) return ref.textContent.trim();
      }
      if (/^H[1-3]$/.test(el.tagName) && el.textContent.trim()) return el.textContent;
      var heading = el.querySelector('h1, h2, h3');
      if (heading && heading.textContent.trim()) return heading.textContent;
      var eyebrow = el.querySelector('.eyebrow');
      if (eyebrow && eyebrow.textContent.trim()) return eyebrow.textContent;
      return '';
    }

    // Inner pages have no hard-coded stop list: build the rail from the page's own top-level sections.
    function buildPageStops() {
      if (!isPage || !rail || rail.querySelector('.stop-dot')) return;
      var selector = ':scope > .page-head, :scope > section, :scope > .section, :scope > .section-sand, :scope > .container-site, :scope > .v5-cta-sec';
      var scopes = [main];
      $$(':scope > .group\\/p', main).forEach(function (g) { scopes.push(g); });
      var landmarks = [];
      scopes.forEach(function (scope) {
        $$(selector, scope).forEach(function (el) {
          if (el.classList.contains('v5-section-bar') || landmarks.indexOf(el) !== -1) return;
          if (el.getBoundingClientRect().height < 80) return;
          landmarks.push(el);
        });
      });
      landmarks.sort(function (a, b) {
        return a.getBoundingClientRect().top - b.getBoundingClientRect().top;
      });
      // Long documents: offer stops on their own sections instead of one dot for the whole article.
      var expanded = [];
      landmarks.forEach(function (el) {
        var article = el.querySelector('.prose-legal');
        var heads = article ? $$('h2[id]', article) : [];
        if (heads.length >= 3) {
          var slots = Math.max(3, Math.min(5, 8 - (landmarks.length - 1)));
          var picked = [];
          for (var hi = 0; hi < slots; hi++) {
            var at = slots === 1 ? 0 : Math.round((heads.length - 1) * hi / (slots - 1));
            if (picked.indexOf(heads[at]) === -1) picked.push(heads[at]);
          }
          picked.forEach(function (h) { expanded.push(h); });
        } else {
          expanded.push(el);
        }
      });
      landmarks = expanded;
      landmarks.forEach(function (el, i) {
        var id = el.id;
        if (!id) {
          var n = i + 1;
          id = 'journey-stop-' + n;
          while (document.getElementById(id)) { n++; id = 'journey-stop-' + n; }
          el.id = id;
        }
        var label = trimLabel(labelFor(el)) || ('Section ' + (i + 1));
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'stop-dot';
        btn.setAttribute('data-target', id);
        btn.setAttribute('aria-label', 'Go to ' + label);
        btn.title = label;
        rail.appendChild(btn);
      });
      if (landmarks.length) rail.classList.add('is-ready');
    }
    buildPageStops();

    var stopDots = rail ? $$('.stop-dot', rail) : $$('.stop-dot');
    var stopEls = stopDots.map(function (dot) { return document.getElementById(dot.getAttribute('data-target')); });
    var stopsHaveTargets = stopEls.length > 0 && stopEls.every(Boolean);

    stopDots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        var el = document.getElementById(dot.getAttribute('data-target'));
        if (el) el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      });
    });

    var totalLen = 1;
    var envR = 21;
    var target = 0;
    var current = 0;
    var lastTrail = -1;
    var lastNode = -1;
    var lastActive = -1;
    var nodeEls = [];
    var stopY = [];
    var docH = 0;
    var rafId = 0;
    var rebuildRaf = 0;
    var moving = false;

    function setMoving(on) {
      if (on === moving) return;
      moving = on;
      env.classList.toggle('is-moving', on);
      root.classList.toggle('v5-journey-moving', on);
    }

    function apply(prog) {
      if (!totalLen) return;
      var clamped = Math.max(0, Math.min(1, prog));
      if (Math.abs(clamped - lastTrail) > 0.0004) {
        trail.style.strokeDashoffset = String(totalLen * (1 - clamped));
        lastTrail = clamped;
      }
      var dist = clamped * totalLen;
      var pt = trail.getPointAtLength(dist);
      var pt2 = trail.getPointAtLength(Math.min(totalLen, dist + 22));
      var dx = pt2.x - pt.x;
      var dy = pt2.y - pt.y;
      var angle = Math.max(-18, Math.min(18, Math.atan2(dx, Math.max(12, dy)) * 28));
      env.style.transform = 'translate3d(' + (pt.x - envR) + 'px, ' + (pt.y - envR) + 'px, 0) rotate(' + angle.toFixed(2) + 'deg)';

      var idx = -1;
      if (stopsHaveTargets && stopY.length === stopEls.length) {
        // Follow the real sections rather than an even split of the scroll range.
        // Positions are cached in build() so scrolling never forces a layout read.
        var refY = window.scrollY + window.innerHeight * 0.38;
        idx = 0;
        for (var si = 0; si < stopY.length; si++) {
          if (stopY[si] <= refY) idx = si;
        }
        if (window.scrollY + window.innerHeight >= docH - 2) idx = stopEls.length - 1;
      } else if (stopDots.length) {
        idx = Math.min(stopDots.length - 1, Math.round(clamped * (stopDots.length - 1)));
      }
      if (idx !== lastActive) {
        lastActive = idx;
        stopDots.forEach(function (d, i) { d.classList.toggle('active', i === idx); });
      }

      if (nodeEls.length) {
        var nodeIdx = Math.min(nodeEls.length - 1, Math.round(clamped * (nodeEls.length - 1)));
        if (nodeIdx !== lastNode) {
          lastNode = nodeIdx;
          nodeEls.forEach(function (c, i) {
            c.classList.toggle('is-passed', i < nodeIdx);
            c.classList.toggle('is-current', i === nodeIdx);
          });
        }
      }
    }

    function contentLeft(w) {
      var gut = Math.max(20, Math.min(56, w * 0.04));
      return Math.max(gut, (w - 1280) / 2);
    }

    function build() {
      var w = main.clientWidth;
      var h = main.scrollHeight;
      if (!w || !h) return;
      svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
      var minC, maxC;
      if (isPage) {
        // Keep the whole path and envelope inside the left gutter on inner pages, clear of the content.
        envR = w >= 1360 ? 21 : w <= 1100 ? 14 : 17;
        var left = contentLeft(w);
        maxC = left - envR - 4;
        if (left >= 96) maxC = Math.min(maxC, left - 28);
        maxC = Math.max(envR + 4, maxC);
        if (left >= 96) minC = Math.max(envR + 3, Math.min(maxC - 12, left - 58));
        else minC = Math.max(envR + 3, maxC - 10);
      } else {
        // Homepage keeps the approved path geometry, with a little room so the envelope never clips the edge.
        var start = w > 1392 ? (w - 1280) / 2 : Math.max(20, w * 0.04);
        envR = w >= 1360 ? 21 : 17;
        minC = Math.max(envR + 3, start - 58);
        maxC = Math.max(minC + 10, start - 28);
      }

      var ys;
      if (isPage) {
        // Long pages still start near the fold and finish near the end; short pages get fewer nodes.
        var firstY = Math.min(Math.round(h * 0.05), 460);
        var lastY = Math.min(h - 70, Math.max(Math.round(h * 0.94), h - 140));
        if (lastY < firstY + 120) lastY = Math.min(h - 40, firstY + 120);
        var count = Math.max(4, Math.min(8, Math.round((lastY - firstY) / 950) + 1));
        ys = [];
        for (var yi = 0; yi < count; yi++) ys.push(Math.round(firstY + ((lastY - firstY) * yi) / (count - 1)));
      } else {
        ys = [0.05, 0.16, 0.28, 0.41, 0.54, 0.67, 0.80, 0.92].map(function (r) { return Math.round(h * r); });
      }
      var stops = ys.map(function (y, i) {
        return { x: Math.round(i % 2 === 0 ? minC : maxC), y: y };
      });
      var d = 'M ' + stops[0].x + ' ' + stops[0].y;
      for (var i = 1; i < stops.length; i++) {
        var p = stops[i - 1];
        var c = stops[i];
        var midY = (p.y + c.y) / 2;
        d += ' C ' + p.x + ' ' + midY + ', ' + c.x + ' ' + midY + ', ' + c.x + ' ' + c.y;
      }
      guide.setAttribute('d', d);
      trail.setAttribute('d', d);
      nodes.innerHTML = stops.map(function (s) {
        return '<circle class="j-node" cx="' + s.x + '" cy="' + s.y + '" r="4.5" fill="#F7F4EE" stroke="#0B6B4F" stroke-width="2"/>';
      }).join('');
      nodeEls = $$('.j-node', nodes);
      totalLen = trail.getTotalLength() || 1;
      trail.style.strokeDasharray = totalLen + ' ' + totalLen;
      stopY = stopsHaveTargets ? stopEls.map(function (el) { return el.getBoundingClientRect().top + window.scrollY; }) : [];
      docH = document.documentElement.scrollHeight;
      lastTrail = -1;
      lastNode = -1;
      lastActive = -1;
      apply(current);
      root.classList.add('v5-journey');
    }

    function tick() {
      var diff = target - current;
      if (Math.abs(diff) < 0.0005) {
        current = target;
        apply(current);
        setMoving(false);
        rafId = 0;
        return;
      }
      current += diff * (reduceMotion ? 1 : 0.14);
      apply(current);
      rafId = requestAnimationFrame(tick);
    }

    function onScroll() {
      var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      target = Math.max(0, Math.min(1, window.scrollY / max));
      if (reduceMotion) {
        current = target;
        apply(current);
        return;
      }
      setMoving(true);
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    function scheduleRebuild() {
      if (rebuildRaf) return;
      rebuildRaf = requestAnimationFrame(function () {
        rebuildRaf = 0;
        build();
        onScroll();
      });
    }

    build();
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', scheduleRebuild, { passive: true });
    window.addEventListener('load', scheduleRebuild, { passive: true });
    if ('ResizeObserver' in window) {
      var ro = new ResizeObserver(scheduleRebuild);
      ro.observe(main);
    }
    if (document.fonts && document.fonts.ready && typeof document.fonts.ready.then === 'function') {
      document.fonts.ready.then(scheduleRebuild);
    }
  })();
})();

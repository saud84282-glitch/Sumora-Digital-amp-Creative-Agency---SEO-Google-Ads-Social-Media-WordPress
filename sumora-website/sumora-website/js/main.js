/* =========================================================
   Sumora - main.js
   - Central contact settings (change the phone number HERE)
   - WhatsApp links on every [data-wa] element
   - Mobile navigation and sticky header
   - Website chatbot (rule-based, no API key needed)
   ========================================================= */
(function () {
  'use strict';

  /* ---------- 1. CONTACT SETTINGS: change the number here later ---------- */
  var SUMORA = {
    countryCode: '91',          // India
    phone: '9625712858',        // TODO: update later
    email: 'sumora.digital@gmail.com',
    defaultMessage: 'Hi Sumora, I would like to know more about your services.'
  };

  var WA_NUMBER = SUMORA.countryCode + SUMORA.phone;

  function waLink(message) {
    var base = 'https://wa.me/' + WA_NUMBER;
    var text = message || SUMORA.defaultMessage;
    return base + '?text=' + encodeURIComponent(text);
  }

  // Set WhatsApp and phone links on any element that has data-wa or data-tel.
  // Called again by blog.js after it renders content.
  function bindContactLinks(root) {
    var scope = root || document;

    scope.querySelectorAll('[data-wa]').forEach(function (el) {
      var msg = el.getAttribute('data-msg');
      if (el.tagName === 'A') {
        el.setAttribute('href', waLink(msg));
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener');
      } else {
        // Buttons: open WhatsApp in a new tab on click
        el.addEventListener('click', function () {
          window.open(waLink(msg), '_blank', 'noopener');
        });
      }
    });

    scope.querySelectorAll('[data-tel]').forEach(function (el) {
      el.setAttribute('href', 'tel:+' + WA_NUMBER);
      el.textContent = '+' + SUMORA.countryCode + ' ' + SUMORA.phone;
    });
  }

  // Expose helpers for blog.js
  window.Sumora = {
    config: SUMORA,
    waLink: waLink,
    bindContactLinks: bindContactLinks
  };

  /* ---------- 2. Mobile navigation + sticky header ---------- */
  var header = document.getElementById('site-header');
  var navToggle = document.querySelector('.nav-toggle');

  if (header && navToggle) {
    navToggle.addEventListener('click', function () {
      var isOpen = header.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    // Close the menu when a link inside it is tapped
    header.querySelectorAll('.site-nav a').forEach(function (link) {
      link.addEventListener('click', function () {
        header.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Open menu');
      });
    });
  }

  function onScroll() {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 10);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 3. Chatbot ---------- */
  // Each rule has keywords and a reply. First match wins, so order matters.
  var RULES = [
    {
      keys: ['price', 'pricing', 'cost', 'charges', 'budget', 'quote', 'rate'],
      reply: 'Pricing depends on your goals and the scope of work. Message us on WhatsApp with your business type and what you need, and we will send a custom quote.'
    },
    {
      keys: ['google ads', 'adwords', 'ppc', 'search ads'],
      reply: 'We set up, manage and optimize Google Ads campaigns focused on qualified leads, clear tracking and a good return on ad spend.'
    },
    {
      keys: ['seo', 'ranking', 'rank', 'google ranking', 'search engine'],
      reply: 'Our SEO service covers technical audits, on-page optimization, local SEO, keyword research and monthly reporting.'
    },
    {
      keys: ['meta', 'facebook', 'instagram', 'meta ads'],
      reply: 'We run Meta Ads on Facebook and Instagram to reach the right people and turn attention into enquiries.'
    },
    {
      keys: ['social', 'reel', 'post', 'content', 'creative'],
      reply: 'We handle social media marketing, content creation and reels so your brand stays visible and consistent.'
    },
    {
      keys: ['logo', 'brand', 'branding', 'design'],
      reply: 'We design logos, visual identities and creative assets that make your business easy to recognise.'
    },
    {
      keys: ['website', 'wordpress', 'web', 'landing page', 'site'],
      reply: 'We build fast, responsive WordPress websites that look professional on every device and are designed to convert visitors.'
    },
    {
      keys: ['blog', 'article', 'writing'],
      reply: 'We write SEO-friendly blogs that bring steady organic traffic. You can read our latest articles on the Blog page.'
    },
    {
      keys: ['service', 'services', 'what do you do', 'offer'],
      reply: 'We offer SEO, Google Ads, Meta Ads, social media marketing, content creation, blog writing, WordPress development and branding.'
    },
    {
      keys: ['contact', 'call', 'phone', 'number', 'email', 'mail', 'whatsapp'],
      reply: 'You can reach us on WhatsApp at +' + SUMORA.countryCode + ' ' + SUMORA.phone + ' or email ' + SUMORA.email + '.'
    },
    {
      keys: ['hi', 'hello', 'hey', 'namaste'],
      reply: 'Hello, welcome to Sumora! Ask me about our services, pricing or how to get started.'
    }
  ];

  var FALLBACK =
    'I can help with our services, pricing and contact details. For anything specific, tap the WhatsApp button and our team will reply.';

  function escapeRegex(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  var compiledRules = RULES.map(function (rule) {
    return {
      pattern: new RegExp('\\b(' + rule.keys.map(escapeRegex).join('|') + ')\\b', 'i'),
      reply: rule.reply
    };
  });

  function getReply(text) {
    for (var i = 0; i < compiledRules.length; i++) {
      if (compiledRules[i].pattern.test(text)) {
        return compiledRules[i].reply;
      }
    }
    return FALLBACK;
  }

  var chatToggle = document.getElementById('chat-toggle');
  var chatPanel = document.getElementById('chat-panel');
  var chatClose = document.getElementById('chat-close');
  var chatLog = document.getElementById('chat-log');
  var chatForm = document.getElementById('chat-form');
  var chatInput = document.getElementById('chat-input');
  var chatChips = document.getElementById('chat-chips');

  function addMessage(text, who) {
    if (!chatLog) return;
    var div = document.createElement('div');
    div.className = 'msg ' + who;
    div.textContent = text; // textContent keeps user input safe
    chatLog.appendChild(div);
    chatLog.scrollTop = chatLog.scrollHeight;
  }

  var greeted = false;

  function openChat() {
    if (!chatPanel) return;
    chatPanel.hidden = false;
    chatToggle.setAttribute('aria-expanded', 'true');
    if (!greeted) {
      greeted = true;
      addMessage('Hi! I am the Sumora assistant. How can I help you today?', 'bot');
    }
    if (chatInput) chatInput.focus();
  }

  function closeChat() {
    if (!chatPanel) return;
    chatPanel.hidden = true;
    chatToggle.setAttribute('aria-expanded', 'false');
    chatToggle.focus();
  }

  function handleQuestion(question) {
    var clean = (question || '').trim();
    if (!clean) return;
    addMessage(clean, 'user');
    // Small delay so the reply feels like a conversation
    setTimeout(function () {
      addMessage(getReply(clean), 'bot');
    }, 350);
  }

  if (chatToggle && chatPanel) {
    chatToggle.addEventListener('click', function () {
      if (chatPanel.hidden) openChat();
      else closeChat();
    });
  }

  if (chatClose) {
    chatClose.addEventListener('click', closeChat);
  }

  if (chatForm && chatInput) {
    chatForm.addEventListener('submit', function (e) {
      e.preventDefault();
      handleQuestion(chatInput.value);
      chatInput.value = '';
    });
  }

  if (chatChips) {
    chatChips.addEventListener('click', function (e) {
      var chip = e.target.closest('.chip');
      if (chip) handleQuestion(chip.getAttribute('data-q'));
    });
  }

  // Close chat with Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && chatPanel && !chatPanel.hidden) closeChat();
  });

  /* ---------- 4. Initialise contact links ---------- */
  bindContactLinks(document);
})();

(function () {
  'use strict';

  var supportedLanguages = ['en', 'ht', 'es', 'pt'];

  function safeStorageGet() {
    try {
      return JSON.parse(window.localStorage.getItem('freclean_cookie_consent_v1') || 'null');
    } catch (error) {
      return null;
    }
  }

  function safeStorageSet(value) {
    try {
      window.localStorage.setItem('freclean_cookie_consent_v1', JSON.stringify(value));
      return true;
    } catch (error) {
      return false;
    }
  }

  function safeLanguageGet() {
    try {
      var language = window.localStorage.getItem('freclean_language');
      return supportedLanguages.indexOf(language) !== -1 ? language : 'en';
    } catch (error) {
      return 'en';
    }
  }

  function safeLanguageSet(language) {
    try {
      window.localStorage.setItem('freclean_language', language);
    } catch (error) {
      return false;
    }
    return true;
  }

  function setupSocialLinks() {
    var platforms = [
      { name: 'LinkedIn', ariaLabel: 'FreClean on LinkedIn', href: 'https://www.linkedin.com/company/freclean/', icon: 'linkedin' },
      { name: 'Facebook', ariaLabel: 'FreClean on Facebook', href: 'https://www.facebook.com/profile.php?id=61572058283204', icon: 'facebook' },
      { name: 'Instagram', ariaLabel: 'FreClean on Instagram', href: 'https://www.instagram.com/freclean7?mdxt=Y2RmNDV5NTZvcHRp', icon: 'instagram' },
      { name: 'TikTok', ariaLabel: 'FreClean on TikTok', href: 'https://www.tiktok.com/@freclean1?_r=1&_t=ZP-9BS3mpWikyU', icon: 'tiktok' }
    ];

    function createIcon(name) {
      var namespace = 'http://www.w3.org/2000/svg';
      var svg = document.createElementNS(namespace, 'svg');
      svg.setAttribute('class', 'social-links__icon social-links__icon--' + name);
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('focusable', 'false');

      if (name === 'linkedin') {
        var linkedInMark = document.createElementNS(namespace, 'path');
        linkedInMark.setAttribute('fill', 'currentColor');
        linkedInMark.setAttribute('d', 'M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z');
        svg.appendChild(linkedInMark);
      } else if (name === 'facebook') {
        var facebookBackground = document.createElementNS(namespace, 'circle');
        facebookBackground.setAttribute('cx', '12');
        facebookBackground.setAttribute('cy', '12');
        facebookBackground.setAttribute('r', '12');
        facebookBackground.setAttribute('fill', '#1877F2');
        var facebookMark = document.createElementNS(namespace, 'path');
        facebookMark.setAttribute('fill', '#fff');
        facebookMark.setAttribute('d', 'M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z');
        svg.append(facebookBackground, facebookMark);
      } else if (name === 'instagram') {
        var instagramFrame = document.createElementNS(namespace, 'rect');
        instagramFrame.setAttribute('x', '3');
        instagramFrame.setAttribute('y', '3');
        instagramFrame.setAttribute('width', '18');
        instagramFrame.setAttribute('height', '18');
        instagramFrame.setAttribute('rx', '5');
        instagramFrame.setAttribute('fill', 'none');
        instagramFrame.setAttribute('stroke', '#C13584');
        instagramFrame.setAttribute('stroke-width', '2');
        var instagramLens = document.createElementNS(namespace, 'circle');
        instagramLens.setAttribute('cx', '12');
        instagramLens.setAttribute('cy', '12');
        instagramLens.setAttribute('r', '4');
        instagramLens.setAttribute('fill', 'none');
        instagramLens.setAttribute('stroke', '#C13584');
        instagramLens.setAttribute('stroke-width', '2');
        var instagramDot = document.createElementNS(namespace, 'circle');
        instagramDot.setAttribute('cx', '17.5');
        instagramDot.setAttribute('cy', '6.5');
        instagramDot.setAttribute('r', '1.25');
        instagramDot.setAttribute('fill', '#C13584');
        svg.append(instagramFrame, instagramLens, instagramDot);
      } else {
        var tiktokMark = document.createElementNS(namespace, 'path');
        tiktokMark.setAttribute('fill', '#111');
        tiktokMark.setAttribute('d', 'M19.6 7.2a6.7 6.7 0 0 1-4-1.3v8.3a5.7 5.7 0 1 1-5.7-5.7c.4 0 .8 0 1.2.1v3.2a2.5 2.5 0 1 0 1.4 2.3V2h3.2c.2 1.8 1.7 3.3 3.9 3.5v1.7Z');
        svg.appendChild(tiktokMark);
      }

      return svg;
    }

    function createSocialGroup(location) {
      var group = document.createElement('div');
      group.className = 'social-links social-links--' + location;
      var title = document.createElement('p');
      title.className = location === 'footer' ? 'footer-title' : 'eyebrow';
      title.textContent = 'Follow FreClean';
      var items = document.createElement('div');
      items.className = 'social-links__items';

      platforms.forEach(function (platform) {
        var link = document.createElement('a');
        link.className = 'social-links__item';
        link.href = platform.href;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.setAttribute('aria-label', platform.ariaLabel);
        link.appendChild(createIcon(platform.icon));
        var label = document.createElement('span');
        label.textContent = platform.name;
        link.appendChild(label);
        items.appendChild(link);
      });

      group.append(title, items);
      return group;
    }

    function createFooterPartnership() {
      var partnership = document.createElement('div');
      partnership.className = 'footer-partner';

      var badge = document.createElement('img');
      badge.className = 'footer-partner__badge';
      badge.src = '/assets/celoht-logo.webp';
      badge.alt = 'CeloHT official logo';
      badge.width = 48;
      badge.height = 48;

      var copy = document.createElement('p');
      copy.className = 'footer-partner__copy';
      var label = document.createElement('span');
      label.className = 'footer-partner__label';
      label.textContent = 'Official partnership';
      var message = document.createElement('span');
      message.className = 'footer-partner__message';

      var link = document.createElement('a');
      link.href = 'https://celoht.com/';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.setAttribute('aria-label', 'Visit CeloHT website');
      link.textContent = 'CeloHT';
      message.appendChild(link);
      message.append(' is the official partner of FreClean.');
      copy.append(label, message);
      partnership.append(badge, copy);
      return partnership;
    }

    var footer = document.querySelector('.site-footer .footer-main');
    if (footer) {
      if (!footer.querySelector('.social-links--footer')) {
        footer.appendChild(createSocialGroup('footer'));
      }
      if (!footer.querySelector('.footer-partner')) {
        footer.appendChild(createFooterPartnership());
      }
    }

    var contactDetails = document.querySelector('.form-layout > div .contact-list');
    if (contactDetails && !contactDetails.parentElement.querySelector('.social-links--contact')) {
      contactDetails.insertAdjacentElement('afterend', createSocialGroup('contact'));
    }
  }

  function setupLanguage() {
    var navigation = document.querySelector('#primary-nav');
    if (!navigation || navigation.querySelector('[data-language-switcher]')) return;

    var language = safeLanguageGet();
    var dictionaries = { en: {}, ht: {}, es: {}, pt: {} };
    var sourceIndexes = { en: Object.create(null), ht: Object.create(null), es: Object.create(null), pt: Object.create(null) };
    var languageMetadata = {
      en: { html: 'en', openGraph: 'en_HT' },
      ht: { html: 'ht', openGraph: 'ht_HT' },
      es: { html: 'es-419', openGraph: 'es_419' },
      pt: { html: 'pt-BR', openGraph: 'pt_BR' }
    };
    var textRecords = new WeakMap();
    var attributeRecords = new WeakMap();
    var validationFields = new Set();
    var translationsReady = false;
    var translatableAttributes = ['alt', 'aria-label', 'placeholder', 'title', 'content'];

    function normalize(value) {
      return String(value || '').trim().replace(/\s+/g, ' ');
    }

    function flatten(value, prefix, output) {
      Object.keys(value || {}).forEach(function (key) {
        var path = prefix ? prefix + '.' + key : key;
        if (value[key] && typeof value[key] === 'object' && !Array.isArray(value[key])) flatten(value[key], path, output);
        else if (typeof value[key] === 'string') output[path] = value[key];
      });
      return output;
    }

    function t(key, locale) {
      if (!translationsReady) return '';
      var selected = locale || language;
      var value = dictionaries[selected][key] || dictionaries.en[key];
      if (!value) console.error('Missing FreClean translation key:', key);
      return value || '';
    }

    function indexDictionary(locale) {
      Object.keys(dictionaries[locale]).forEach(function (key) {
        var source = normalize(dictionaries[locale][key]);
        if (source && !sourceIndexes[locale][source]) sourceIndexes[locale][source] = key;
      });
    }

    function keyFor(value, locale) {
      var source = normalize(value);
      var localeKey = sourceIndexes[locale][source];
      if (localeKey) return localeKey;
      return sourceIndexes.en[source] || '';
    }

    function translateTextNode(node) {
      var previous = textRecords.get(node);
      var key = previous && node.nodeValue === previous.output ? previous.key : keyFor(node.nodeValue, language);
      if (!key) return;
      var value = node.nodeValue || '';
      var leading = value.match(/^\s*/)[0];
      var trailing = value.match(/\s*$/)[0];
      var output = leading + t(key) + trailing;
      textRecords.set(node, { key: key, output: output });
      if (node.nodeValue !== output) node.nodeValue = output;
    }

    function translateAttribute(element, attribute) {
      if (!element.hasAttribute(attribute)) return;
      var previous = attributeRecords.get(element) || {};
      var value = element.getAttribute(attribute) || '';
      var record = previous[attribute];
      var key = record && value === record.output ? record.key : keyFor(value, language);
      if (!key) return;
      var output = t(key);
      previous[attribute] = { key: key, output: output };
      attributeRecords.set(element, previous);
      if (value !== output) element.setAttribute(attribute, output);
    }

    function translateTree(root) {
      var options = [];
      if (root.nodeType === Node.ELEMENT_NODE && root.matches('option')) options.push(root);
      options.push.apply(options, root.querySelectorAll ? Array.from(root.querySelectorAll('option')) : []);
      options.forEach(function (option) {
        if (!option.hasAttribute('value')) option.setAttribute('value', option.textContent.trim().replace(/\s+/g, ' '));
      });
      var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      var node;
      while ((node = walker.nextNode())) {
        if (node.parentElement && !node.parentElement.closest('script, style, noscript, [data-i18n-skip]')) translateTextNode(node);
      }
      var elements = [];
      if (root.nodeType === Node.ELEMENT_NODE) elements.push(root);
      elements.push.apply(elements, root.querySelectorAll ? Array.from(root.querySelectorAll('*')) : []);
      elements.forEach(function (element) {
        if (element.closest('[data-i18n-skip]')) return;
        translatableAttributes.forEach(function (attribute) {
          if (attribute !== 'content' || element.matches('meta[name="description"], meta[property^="og:"], meta[name^="twitter:"]')) translateAttribute(element, attribute);
        });
      });
    }

    function updateSwitcher() {
      switcher.querySelectorAll('[data-language]').forEach(function (button) {
        button.setAttribute('aria-pressed', String(button.dataset.language === language));
      });
      var switcherLabel = t('common.nav.chooseLanguage');
      if (switcherLabel) switcher.setAttribute('aria-label', switcherLabel);
    }

    function translateStructuredData() {
      var textFields = ['name', 'description', 'serviceType', 'alternateName'];
      var translateValue = function (value, field) {
        if (Array.isArray(value)) return value.map(function (item) { return translateValue(item, field); });
        if (!value || typeof value !== 'object') {
          var key = typeof value === 'string' && textFields.indexOf(field) !== -1 ? keyFor(value, language) : '';
          return key ? t(key) : value;
        }
        Object.keys(value).forEach(function (key) {
          value[key] = translateValue(value[key], key);
        });
        return value;
      };

      document.querySelectorAll('script[type="application/ld+json"]').forEach(function (element) {
        try {
          element.textContent = JSON.stringify(translateValue(JSON.parse(element.textContent), ''));
        } catch (error) {
          console.error('FreClean structured metadata could not be translated.', error);
        }
      });
    }

    function activate(nextLanguage) {
      if (supportedLanguages.indexOf(nextLanguage) === -1) return;
      language = nextLanguage;
      safeLanguageSet(language);
      document.documentElement.lang = languageMetadata[language].html;
      var socialLocale = document.querySelector('meta[property="og:locale"]');
      if (socialLocale) socialLocale.content = languageMetadata[language].openGraph;
      if (translationsReady) translateStructuredData();
      translateTree(document.documentElement);
      validationFields.forEach(function (field) { field.setCustomValidity(t('common.forms.genericValidation')); });
      updateSwitcher();
      document.dispatchEvent(new CustomEvent('freclean:languagechange', { detail: { language: language } }));
    }

    var switcher = document.createElement('div');
    switcher.className = 'language-switcher';
    switcher.dataset.languageSwitcher = 'true';
    switcher.setAttribute('role', 'group');
    switcher.setAttribute('aria-label', 'Choose language');
    switcher.innerHTML = '<button type="button" data-language="en" aria-label="English">🇺🇸 EN</button><button type="button" data-language="ht" aria-label="Kreyòl">🇭🇹 Kreyòl</button><button type="button" data-language="es" aria-label="Español">🇪🇸 ES</button><button type="button" data-language="pt" aria-label="Português">🇧🇷 PT</button>';
    navigation.appendChild(switcher);
    switcher.addEventListener('click', function (event) {
      var button = event.target.closest('[data-language]');
      if (button) activate(button.dataset.language);
    });

    window.FRECLEAN_I18N = { t: t, ready: function () { return translationsReady; }, setLanguage: activate, getLanguage: function () { return language; } };
    Promise.all(supportedLanguages.map(function (locale) {
      return fetch('/locales/' + locale + '.json?v=site-copy-20261120').then(function (response) {
        if (!response.ok) throw new Error(locale + ' translation catalog unavailable');
        return response.json();
      });
    })).then(function (catalogs) {
      supportedLanguages.forEach(function (locale, index) {
        dictionaries[locale] = flatten(catalogs[index], '', {});
        indexDictionary(locale);
      });
      var englishKeys = Object.keys(dictionaries.en);
      supportedLanguages.slice(1).forEach(function (locale) {
        if (englishKeys.length !== Object.keys(dictionaries[locale]).length || englishKeys.some(function (key) { return !Object.prototype.hasOwnProperty.call(dictionaries[locale], key); })) {
          console.error('FreClean i18n catalog has different keys:', locale);
        }
      });
      translationsReady = true;
      document.addEventListener('invalid', function (event) {
        var field = event.target;
        if (!field || !field.matches('input, select, textarea')) return;
        field.setCustomValidity(t('common.forms.genericValidation'));
        validationFields.add(field);
      }, true);
      var clearValidation = function (event) {
        var field = event.target;
        if (!validationFields.has(field)) return;
        field.setCustomValidity('');
        validationFields.delete(field);
      };
      document.addEventListener('input', clearValidation, true);
      document.addEventListener('change', clearValidation, true);
      activate(language);
      var observer = new MutationObserver(function (records) {
        records.forEach(function (record) {
          if (record.type === 'characterData') translateTextNode(record.target);
          else if (record.type === 'attributes') translateAttribute(record.target, record.attributeName);
          else record.addedNodes.forEach(function (node) { if (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.DOCUMENT_FRAGMENT_NODE) translateTree(node); else if (node.nodeType === Node.TEXT_NODE) translateTextNode(node); });
        });
      });
      observer.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: translatableAttributes });
    }).catch(function (error) {
      console.error('FreClean language catalogs could not be loaded.', error);
      language = 'en';
      safeLanguageSet(language);
      document.documentElement.lang = languageMetadata[language].html;
      updateSwitcher();
    });
  }

  function setupCookieConsent() {
    var consent = safeStorageGet();
    var effectiveConsent = consent || {
      necessary: true,
      preferences: false,
      analytics: false,
      marketing: false,
      version: '2026-09-20'
    };
    window.FRECLEAN_COOKIE_CONSENT = effectiveConsent;

    var banner = document.querySelector('[data-cookie-banner]');
    if (!banner) {
      banner = document.createElement('div');
      banner.className = 'cookie-banner';
      banner.setAttribute('data-cookie-banner', 'true');
      banner.setAttribute('role', 'dialog');
      banner.setAttribute('aria-live', 'polite');
      banner.setAttribute('aria-label', 'Cookie preferences');
      banner.innerHTML = '<div class="cookie-banner__inner"><div class="cookie-banner__copy"><p class="cookie-banner__title">Your cookie choices</p><p>FreClean uses necessary cookies for the site to work. Optional preferences, analytics, and marketing cookies remain off until you choose otherwise.</p></div><div class="cookie-banner__controls"><label class="cookie-option"><input type="checkbox" checked disabled> <span>Necessary</span></label><label class="cookie-option"><input type="checkbox" name="preferences" ' + (effectiveConsent.preferences ? 'checked' : '') + '> <span>Preferences</span></label><label class="cookie-option"><input type="checkbox" name="analytics" ' + (effectiveConsent.analytics ? 'checked' : '') + '> <span>Analytics</span></label><label class="cookie-option"><input type="checkbox" name="marketing" ' + (effectiveConsent.marketing ? 'checked' : '') + '> <span>Marketing</span></label></div><div class="cookie-banner__actions"><button type="button" class="button button-outline cookie-accept-necessary">Only necessary cookies</button><button type="button" class="button button-primary cookie-save">Save preferences</button><button type="button" class="button button-dark cookie-accept-all">Accept all</button></div><p class="cookie-banner__meta"><a href="/legal/cookie-policy/" class="text-link">Cookie policy</a></p></div>';
      document.body.insertBefore(banner, document.body.firstChild);
    }

    var acceptAll = function () {
      var chosen = { necessary: true, preferences: true, analytics: true, marketing: true, version: '2026-09-20' };
      banner.querySelectorAll('input[name]').forEach(function (input) {
        input.checked = chosen[input.name] || false;
      });
      safeStorageSet(chosen);
      window.FRECLEAN_COOKIE_CONSENT = chosen;
      banner.setAttribute('hidden', 'hidden');
    };

    var savePreferences = function () {
      var chosen = {
        necessary: true,
        preferences: !!banner.querySelector('input[name="preferences"]').checked,
        analytics: !!banner.querySelector('input[name="analytics"]').checked,
        marketing: !!banner.querySelector('input[name="marketing"]').checked,
        version: '2026-09-20'
      };
      safeStorageSet(chosen);
      window.FRECLEAN_COOKIE_CONSENT = chosen;
      banner.setAttribute('hidden', 'hidden');
    };

    var necessaryOnly = function () {
      var chosen = { necessary: true, preferences: false, analytics: false, marketing: false, version: '2026-09-20' };
      banner.querySelectorAll('input[name]').forEach(function (input) {
        input.checked = false;
      });
      banner.querySelector('input[name="preferences"]').checked = false;
      banner.querySelector('input[name="analytics"]').checked = false;
      banner.querySelector('input[name="marketing"]').checked = false;
      safeStorageSet(chosen);
      window.FRECLEAN_COOKIE_CONSENT = chosen;
      banner.setAttribute('hidden', 'hidden');
    };

    banner.querySelector('.cookie-save').addEventListener('click', savePreferences);
    banner.querySelector('.cookie-accept-all').addEventListener('click', acceptAll);
    banner.querySelector('.cookie-accept-necessary').addEventListener('click', necessaryOnly);

    if (window.location.pathname.indexOf('/legal/') !== -1 || window.location.pathname.indexOf('/privacy/') !== -1 || window.location.pathname.indexOf('/terms/') !== -1) {
      banner.querySelector('.cookie-banner__meta a').href = '../cookie-policy/';
    }

    if (!window.localStorage.getItem('freclean_cookie_consent_v1')) {
      banner.removeAttribute('hidden');
    } else {
      banner.setAttribute('hidden', 'hidden');
    }
  }

  function setupWhatsAppChat() {
    if (!document.body || !document.querySelector('#primary-nav') || document.querySelector('[data-whatsapp-chat]')) return;

    var link = document.createElement('a');
    link.className = 'whatsapp-chat';
    link.href = 'https://wa.me/18294474881';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('data-whatsapp-chat', 'true');
    link.setAttribute('aria-label', 'Chat with FreClean on WhatsApp');
    link.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="M16 4a11.5 11.5 0 0 0-9.9 17.4L5 27l5.8-1.5A11.5 11.5 0 1 0 16 4Z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/><path d="M11 9.5c1-.7 2.2-.2 2.8 1l1 2.1c.4.8.2 1.7-.5 2.2l-.8.6a11.2 11.2 0 0 0 3.2 3.2l.6-.8c.5-.7 1.4-.9 2.2-.5l2.1 1c1.2.6 1.7 1.8 1 2.8l-.6.8c-.8 1.1-2.2 1.6-3.5 1.1-5.8-2.1-9.9-6.2-12-12-.5-1.3 0-2.7 1.1-3.5l.8-.6Z" fill="currentColor"/></svg><span>Chat with FreClean on WhatsApp</span>';
    document.body.appendChild(link);

    var cookieBanner = document.querySelector('[data-cookie-banner]');
    if (!cookieBanner) return;

    var updatePosition = function () {
      if (cookieBanner.hidden) {
        link.style.bottom = '';
        return;
      }
      var clearBottom = window.innerHeight - cookieBanner.getBoundingClientRect().top + 16;
      var visibleBottom = Math.max(16, window.innerHeight - link.offsetHeight - 16);
      link.style.bottom = Math.min(clearBottom, visibleBottom) + 'px';
    };

    window.addEventListener('resize', updatePosition);
    if (typeof MutationObserver === 'function') {
      new MutationObserver(updatePosition).observe(cookieBanner, {
        attributes: true,
        attributeFilter: ['hidden'],
        childList: true,
        characterData: true,
        subtree: true
      });
    }
    updatePosition();
  }

  function setupMenu() {
    var toggle = document.querySelector('.menu-toggle');
    var navigation = document.querySelector('#primary-nav');
    if (!toggle || !navigation) return;
    if (navigation.dataset.menuReady === 'true') return;
    navigation.dataset.menuReady = 'true';
    var desktopQuery = window.matchMedia('(min-width: 1101px)');
    var backdrop = document.createElement('button');
    backdrop.className = 'nav-backdrop';
    backdrop.type = 'button';
    backdrop.setAttribute('aria-label', 'Close navigation menu');
    backdrop.setAttribute('aria-hidden', 'true');
    backdrop.tabIndex = -1;
    navigation.parentNode.insertBefore(backdrop, navigation);
    navigation.querySelectorAll('.nav-close').forEach(function (button) { button.remove(); });
    var closeButton = document.createElement('button');
    closeButton.className = 'nav-close';
    closeButton.type = 'button';
    closeButton.setAttribute('aria-label', 'Close navigation');
    closeButton.dataset.navClose = 'true';
    closeButton.innerHTML = '<span aria-hidden="true">&times;</span>';
    navigation.insertBefore(closeButton, navigation.firstChild);
    var focusable = function () { return Array.from(navigation.querySelectorAll('a, button, summary')).filter(function (element) { return !element.hasAttribute('disabled'); }); };

    var close = function (restoreFocus) {
      navigation.classList.remove('is-open');
      toggle.classList.remove('is-open');
      backdrop.classList.remove('is-visible');
      backdrop.setAttribute('aria-hidden', 'true');
      navigation.inert = !desktopQuery.matches;
      navigation.setAttribute('aria-hidden', desktopQuery.matches ? 'false' : 'true');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation menu');
      var label = toggle.querySelector('b');
      if (label) label.textContent = 'Menu';
      document.body.classList.remove('menu-open');
      if (restoreFocus) toggle.focus();
    };
    var open = function () {
      navigation.classList.add('is-open');
      toggle.classList.add('is-open');
      backdrop.classList.add('is-visible');
      backdrop.setAttribute('aria-hidden', 'false');
      navigation.inert = false;
      navigation.setAttribute('aria-hidden', 'false');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close navigation menu');
      var label = toggle.querySelector('b');
      if (label) label.textContent = 'Close';
      document.body.classList.add('menu-open');
      var first = focusable()[0];
      if (first) first.focus();
    };

    var toggleMenu = function () {
      if (navigation.classList.contains('is-open')) close(true);
      else open();
    };
    toggle.addEventListener('click', function (event) {
      event.preventDefault();
      toggleMenu();
    });
    closeButton.addEventListener('click', function () { close(true); });
    navigation.addEventListener('click', function (event) {
      if (event.target.closest('a')) close(false);
    });
    backdrop.addEventListener('click', function () { close(true); });
    document.addEventListener('click', function (event) {
      if (navigation.classList.contains('is-open') && !navigation.contains(event.target) && !toggle.contains(event.target) && !backdrop.contains(event.target)) close(true);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
        close(true);
      }
      if (event.key === 'Tab' && navigation.classList.contains('is-open')) {
        var items = focusable();
        if (!items.length) return;
        if (event.shiftKey && document.activeElement === items[0]) {
          event.preventDefault();
          items[items.length - 1].focus();
        } else if (!event.shiftKey && document.activeElement === items[items.length - 1]) {
          event.preventDefault();
          items[0].focus();
        }
      }
    });
    close(false);
    var closeOnDesktop = function (event) {
      if (event.matches) close();
    };
    if (desktopQuery.addEventListener) desktopQuery.addEventListener('change', closeOnDesktop);
    else desktopQuery.addListener(closeOnDesktop);
  }

  function setupForms() {
    document.querySelectorAll('[data-request-form]').forEach(function (form) {
      var status = form.querySelector('.form-status');
      var submit = form.querySelector('button[type="submit"]');
      var isSubmitting = false;
      var isDirectContactForm = window.location.pathname.replace(/\/+$/, '') === '/contact';
      var orderQuery = new URLSearchParams(window.location.search || '');
      var productId = orderQuery.get('product');
      var productOrder = isDirectContactForm ? ({
        'all-purpose-cleaner-750ml': { nameKey: 'products.index.cleanerName', sizeKey: 'products.index.cleanerSize' },
        'room-freshener-jasmine-breeze-300ml': { nameKey: 'products.index.freshenerName', sizeKey: 'products.index.freshenerSize' }
      }[productId] || (productId === 'freclean-bracelet' && orderQuery.get('product_name') && orderQuery.get('product_size') ? {
        name: orderQuery.get('product_name'),
        size: orderQuery.get('product_size')
      } : null)) : null;
      var orderMessage = form.querySelector('textarea[name="message"]');
      if (productOrder && orderMessage && !orderMessage.value) {
        var requestedQuantity = Number(orderQuery.get('quantity'));
        if (!Number.isInteger(requestedQuantity) || requestedQuantity < 1 || requestedQuantity > 99) requestedQuantity = 1;
        var messageEdited = false;
        orderMessage.addEventListener('input', function () { messageEdited = true; });
        var fillOrderMessage = function () {
          var languageCatalog = window.FRECLEAN_I18N;
          if (messageEdited || !languageCatalog || !languageCatalog.ready()) return;
          var language = languageCatalog.getLanguage();
          var productName = productOrder.nameKey ? languageCatalog.t(productOrder.nameKey, language) : productOrder.name;
          var productSize = productOrder.sizeKey ? languageCatalog.t(productOrder.sizeKey, language) : productOrder.size;
          var messageTemplate = languageCatalog.t('products.index.orderMessage', language) || 'I’d like to order {product} ({size}). Quantity: {quantity}. Please confirm the exact total price, availability, pickup or delivery, and payment instructions by email.';
          orderMessage.value = messageTemplate
            .replace('{product}', productName)
            .replace('{size}', productSize)
            .replace('{quantity}', String(requestedQuantity));
        };
        document.addEventListener('freclean:languagechange', fillOrderMessage);
        fillOrderMessage();
      }
      var setStatus = function (message, state) {
        if (!status) return;
        status.textContent = message;
        status.dataset.state = state || '';
      };
      var submitLabel = function () {
        if (!submit || !submit.childNodes) return null;
        var label = Array.from(submit.childNodes).find(function (node) { return node.nodeType === Node.TEXT_NODE; });
        if (!label) {
          if (!submit.insertBefore) return null;
          label = document.createTextNode('');
          submit.insertBefore(label, submit.firstChild);
        }
        return label;
      };
      var showEmailFallback = function (message) {
        setStatus(message, 'fallback');
        if (!status) return;
        var details = [];
        new FormData(form).forEach(function (value, key) {
          if (value) details.push(key + ': ' + value);
        });
        var link = document.createElement('a');
        link.className = 'text-link';
        link.href = 'mailto:' + (isDirectContactForm ? 'contact@freclean.com' : 'freclean7@gmail.com') + '?subject=' + encodeURIComponent(isDirectContactForm ? 'New FreClean Contact Enquiry' : 'FreClean service enquiry') + '&body=' + encodeURIComponent(details.join('\n'));
        link.textContent = 'Draft an email to FreClean';
        status.append(document.createTextNode(' '), link);
      };

      form.addEventListener('submit', function (event) {
        event.preventDefault();
        if (isSubmitting) return;
        if (!form.checkValidity()) {
          form.reportValidity();
          setStatus('Please check the required fields before sending your enquiry.', 'error');
          return;
        }
        var values = Object.fromEntries(new FormData(form));
        var dataset = form.dataset || {};
        var requestType = dataset.requestType === 'SERVICE' ? 'SERVICE' : 'CONTACT';
        var bookingDetails = [values.service, values.property_type, values.date, values.time, values.location, values.notes].filter(Boolean);
        var message = (values.message || values.notes || bookingDetails.join('; ')).trim();
        var name = (values.name || values.fullName || '').trim();
        var email = (values.email || '').trim();
        var emailPattern = /^[A-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?\.)+[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?$/i;
        var emailParts = email.split('@');
        if (name.length < 2 || name.length > 120 || email.length > 254 || emailParts.length !== 2 || emailParts[0].length > 64 || !emailPattern.test(email) || message.length < 10 || message.length > 5000) {
          setStatus('Please check your name, email and message. Messages must be between 10 and 5,000 characters.', 'error');
          return;
        }
        if (dataset.emailRecipient) {
          var languageCatalog = window.FRECLEAN_I18N;
          var language = languageCatalog && languageCatalog.ready() ? languageCatalog.getLanguage() : 'en';
          var emailSubject = dataset.emailSubject || (languageCatalog && languageCatalog.ready()
            ? languageCatalog.t('common.forms.contactEmailSubject', language)
            : 'New FreClean Contact Enquiry');
          var emailBodyLines = ['Name: ' + name, 'Email: ' + email];
          Object.keys(values).forEach(function (key) {
            if (['name', 'fullName', 'email', 'message'].indexOf(key) !== -1 || !values[key]) return;
            var label = key.replace(/_/g, ' ').replace(/\b\w/g, function (character) { return character.toUpperCase(); });
            emailBodyLines.push(label + ': ' + values[key]);
          });
          emailBodyLines.push('', 'Message:', message);
          var emailBody = emailBodyLines.join('\n');
          var emailLink = document.createElement('a');
          emailLink.className = 'text-link';
          emailLink.href = 'mailto:' + dataset.emailRecipient + '?subject=' + encodeURIComponent(emailSubject) + '&body=' + encodeURIComponent(emailBody);
          emailLink.textContent = languageCatalog && languageCatalog.ready()
            ? languageCatalog.t('common.forms.draftEmail', language)
            : 'Draft an email to FreClean';
          var emailStatus = languageCatalog && languageCatalog.ready()
            ? languageCatalog.t('common.forms.emailDraftOpened', language)
            : 'Your email app should open with this message addressed to {email}. Review the draft and press Send to send your enquiry.';
          setStatus(emailStatus.replace('{email}', dataset.emailRecipient), 'email-draft');
          if (status) status.append(document.createTextNode(' '), emailLink);
          emailLink.click();
          return;
        }
        var requestUrl = window.FRECLEAN_PUBLIC_REQUEST_URL || 'https://api.freclean.com/api/public/requests';
        try {
          var parsedRequestUrl = new URL(requestUrl);
          if (parsedRequestUrl.protocol !== 'https:' || parsedRequestUrl.username || parsedRequestUrl.password || !parsedRequestUrl.hostname || parsedRequestUrl.hostname === 'localhost' || parsedRequestUrl.hostname.endsWith('.localhost') || parsedRequestUrl.hostname.endsWith('.local')) {
            throw new Error('The public request URL is not an approved HTTPS destination.');
          }
          requestUrl = parsedRequestUrl.href;
        } catch (error) {
          showEmailFallback('Online submission is unavailable. Your enquiry has not been sent; draft an email with these details and send it to FreClean.');
          return;
        }
        var payload = Object.assign({}, values, {
          type: requestType,
          name: name,
          fullName: (values.fullName || values.name || '').trim(),
          email: email,
          phone: (values.phone || '').trim(),
          service: (values.service || values.subject || '').trim(),
          message: message,
          website: ''
        });
        isSubmitting = true;
        if (submit) {
          submit.dataset = submit.dataset || {};
          var label = submitLabel();
          submit.dataset.originalLabel = label ? label.nodeValue : '';
          if (label) label.nodeValue = 'Sending...';
          submit.disabled = true;
          submit.setAttribute('aria-busy', 'true');
        }
        setStatus('Sending your enquiry...', 'pending');
        fetch(requestUrl, {
          method: 'POST',
          mode: 'cors',
          credentials: 'omit',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload)
        }).then(function (response) {
          if (response.status === 400) throw Object.assign(new Error('validation'), { status: 400 });
          if (response.status === 409) throw Object.assign(new Error('duplicate'), { status: 409 });
          if (response.status === 413) throw Object.assign(new Error('large'), { status: 413 });
          if (response.status === 429) throw Object.assign(new Error('rate-limit'), { status: 429 });
          if (response.status === 403) throw Object.assign(new Error('origin'), { status: 403 });
          if (response.status !== 201) throw new Error('The request service did not explicitly accept the enquiry.');
          if (!response.ok) throw new Error('The request service returned an error.');
          return response.json().then(function (receipt) {
            if (!receipt || receipt.received !== true) {
              throw new Error('The request service did not confirm receipt.');
            }
          });
        }).then(function () {
          form.reset();
          setStatus(isDirectContactForm
            ? 'FreClean has received your contact enquiry. The team will reply to the email address you provided.'
            : 'Your enquiry was received. FreClean will confirm availability and next steps directly; this is not an appointment confirmation.', 'success');
        }).catch(function (error) {
          if (error && error.status === 400) {
            setStatus('Please check your name, email, phone and message details before sending again.', 'error');
          } else if (error && error.status === 413) {
            setStatus('Your enquiry is too large. Please shorten your message and try again.', 'error');
          } else if (error && error.status === 409) {
            setStatus('This enquiry appears to have already been submitted. Please use the email option if you need to add information.', 'error');
          } else if (error && error.status === 429) {
            showEmailFallback('Too many submissions were received recently. Please wait before trying again or draft an email to FreClean.');
          } else if (error && error.status === 403) {
            showEmailFallback('This browser origin could not be verified. Your enquiry has not been sent; draft an email with these details and send it to FreClean.');
          } else {
            showEmailFallback('We could not confirm receipt of your enquiry. It has not been confirmed; draft an email with these details and send it to FreClean.');
          }
        }).finally(function () {
          isSubmitting = false;
          if (submit) {
            var label = submitLabel();
            if (label) label.nodeValue = submit.dataset.originalLabel || label.nodeValue;
            submit.disabled = false;
            submit.removeAttribute('aria-busy');
          }
        });
      });
    });
  }

  function setupPageMotion() {
    var reducedMotionQuery = typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null;
    if (reducedMotionQuery && reducedMotionQuery.matches) return;

    var selectors = '.hero-copy > *, .hero-media, .intro-grid > *, .services-intro > *, .service-feature, .service-row, .content-card, .service-card, .product-item, .proof-card, .testimonial-card, .about-card, .cash-pos-card, .contribution-method-card, .payment-choice, .catalog-highlight, .press-assets-grid figure, .metric-grid > div, .split-section > *, .business-heading, .business-copy, .entrepreneurship-grid > *, .payments-section > *, .process-grid > div, .journal-grid article, .partnership-cta-inner > *, .final-cta-inner > *, .affiliate-section .detail-layout > *, .donation-intro__copy, .donation-transparency__item, .donation-giving, .payment-address-card';
    var elements = Array.from(document.querySelectorAll(selectors));

    if (!('IntersectionObserver' in window)) {
      elements.forEach(function (element) { element.classList.add('is-visible'); });
      return;
    }

    elements.forEach(function (element, index) {
      element.classList.add('reveal');
      element.style.setProperty('--reveal-delay', Math.min(index % 4, 3) * 70 + 'ms');
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    elements.forEach(function (element) { observer.observe(element); });

    var heroMedia = document.querySelector('.hero-media');
    var hoverQuery = typeof window.matchMedia === 'function'
      ? window.matchMedia('(hover: none)')
      : null;
    if (!heroMedia || (hoverQuery && hoverQuery.matches)) return;

    var frameRequested = false;
    var pointerX = 0;
    var pointerY = 0;
    heroMedia.addEventListener('pointermove', function (event) {
      var bounds = heroMedia.getBoundingClientRect();
      pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 10;
      pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 10;
      if (frameRequested) return;
      frameRequested = true;
      window.requestAnimationFrame(function () {
        heroMedia.style.setProperty('--hero-shift-x', pointerX.toFixed(2) + 'px');
        heroMedia.style.setProperty('--hero-shift-y', pointerY.toFixed(2) + 'px');
        frameRequested = false;
      });
    });
    heroMedia.addEventListener('pointerleave', function () {
      heroMedia.style.setProperty('--hero-shift-x', '0px');
      heroMedia.style.setProperty('--hero-shift-y', '0px');
    });
  }

  function setupVerifiedPublications() {
    var container = document.querySelector('[data-verified-publications]');
    if (!container) return;

    fetch('../verified-publications.json')
      .then(function (response) { if (!response.ok) throw new Error('Publication data unavailable'); return response.json(); })
      .then(function (data) {
        var approved = (data.publications || []).filter(function (item) {
          return item && item.verifiedPublication === true && item.consent === true && item.quote && item.clientLabel;
        });
        if (!approved.length) return;

        container.textContent = '';
        approved.forEach(function (item) {
          var article = document.createElement('article');
          var quote = document.createElement('blockquote');
          var attribution = document.createElement('small');
          article.className = 'verified-publication';
          article.dataset.i18nSkip = 'true';
          quote.textContent = '“' + item.quote + '”';
          attribution.textContent = item.clientLabel + (item.service ? ' · ' + item.service : '') + (item.date ? ' · ' + item.date : '') + ' · Verified publication';
          article.append(quote, attribution);
          container.appendChild(article);
        });
      })
      .catch(function () {
        // Keep the truthful empty-state copy when the source is unavailable.
      });
  }

  function setupSiteSearch() {
    var navigation = document.querySelector('#primary-nav');
    if (!navigation || navigation.querySelector('[data-site-search-trigger]')) return;

    var pages = [
      ['common.nav.home', '/', 'common.search.homeDescription', 'Home', 'FreClean cleaning services and products in Leogane, Haiti'],
      ['common.nav.services', '/services/', 'common.search.servicesDescription', 'Services', 'Residential, commercial, hospitality and specialized cleaning'],
      ['common.search.residential', '/services/residential/', 'common.search.residentialDescription', 'Residential cleaning', 'Cleaning for homes and apartments'],
      ['common.search.commercial', '/services/commercial/', 'common.search.commercialDescription', 'Commercial cleaning', 'Cleaning for offices, retail and businesses'],
      ['common.search.hospitality', '/services/hospitality/', 'common.search.hospitalityDescription', 'Hospitality cleaning', 'Guest-ready hotels, Airbnb and hospitality spaces'],
      ['common.search.specialized', '/services/specialized/', 'common.search.specializedDescription', 'Specialized cleaning', 'Deep cleaning and tailored projects'],
      ['common.nav.products', '/products/', 'common.search.productsDescription', 'Products', 'Cleaning essentials and fragrance products'],
      ['common.nav.business', '/business/', 'common.search.businessDescription', 'Business', 'Cleaning plans for properties and working spaces'],
      ['common.search.bookService', '/book/', 'common.search.bookDescription', 'Book a service', 'Request a service and share your requirements'],
      ['common.search.contactFreclean', '/contact/', 'common.search.contactDescription', 'Contact FreClean', 'Send an enquiry to the FreClean team'],
      ['common.search.aboutFreclean', '/about/', 'common.search.aboutDescription', 'About FreClean', 'Company information and local roots'],
      ['common.nav.resources', '/resources/', 'common.search.resourcesDescription', 'Resources', 'Practical resources for cleaner spaces'],
      ['common.search.payments', '/payments/', 'common.search.paymentsDescription', 'Payments', 'Payment information and arrangements'],
      ['common.search.privacy', '/privacy/', 'common.search.privacyDescription', 'Privacy', 'Privacy and data practices'],
      ['common.search.terms', '/terms/', 'common.search.termsDescription', 'Terms', 'Terms and conditions']
    ];
    var text = function (key, fallback) {
      return window.FRECLEAN_I18N && window.FRECLEAN_I18N.ready() ? window.FRECLEAN_I18N.t(key) : fallback;
    };
    var trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'nav-search';
    trigger.dataset.siteSearchTrigger = 'true';
    trigger.setAttribute('aria-label', 'Search FreClean');
    trigger.innerHTML = '<span aria-hidden="true">⌕</span><span>Search</span>';
    navigation.appendChild(trigger);

    var dialog = document.createElement('dialog');
    dialog.className = 'site-search';
    dialog.setAttribute('aria-labelledby', 'site-search-title');
    dialog.innerHTML = '<div class="site-search__inner"><div class="site-search__top"><div><p class="eyebrow">Find your next step</p><h2 id="site-search-title">Search FreClean</h2></div><button type="button" class="site-search__close" aria-label="Close search">&times;</button></div><form class="site-search__form"><label for="site-search-input">Search the site<input id="site-search-input" type="search" autocomplete="off" placeholder="Try services, products or booking"></label></form><div class="site-search__results" aria-live="polite"></div></div>';
    document.body.appendChild(dialog);
    var input = dialog.querySelector('#site-search-input');
    var results = dialog.querySelector('.site-search__results');
    var closeButton = dialog.querySelector('.site-search__close');
    var render = function () {
      var query = input.value.trim().toLowerCase();
      var matches = pages.filter(function (page) { return !query || (text(page[0], page[3]) + ' ' + text(page[2], page[4])).toLowerCase().indexOf(query) !== -1; }).slice(0, 8);
      results.textContent = '';
      if (!matches.length) {
        results.innerHTML = '<p class="site-search__empty">No matching page found. Try a broader search.</p>';
        return;
      }
      matches.forEach(function (page) {
        var link = document.createElement('a');
        link.href = page[1];
        link.className = 'site-search__result';
        link.innerHTML = '<strong></strong><span></span>';
        link.querySelector('strong').textContent = text(page[0], page[3]);
        link.querySelector('span').textContent = text(page[2], page[4]);
        results.appendChild(link);
      });
    };
    var close = function () {
      if (dialog.open) dialog.close();
      trigger.focus();
    };
    trigger.addEventListener('click', function () { dialog.showModal(); render(); input.focus(); });
    closeButton.addEventListener('click', close);
    dialog.addEventListener('click', function (event) { if (event.target === dialog) close(); });
    dialog.addEventListener('keydown', function (event) { if (event.key === 'Escape') close(); });
    input.addEventListener('input', render);
    document.addEventListener('freclean:languagechange', function () { if (dialog.open) render(); });
    dialog.querySelector('form').addEventListener('submit', function (event) { event.preventDefault(); var first = results.querySelector('a'); if (first) first.click(); });
  }

  function setupPerformanceHints() {
    document.querySelectorAll('img:not([fetchpriority="high"])').forEach(function (image) {
      if (!image.hasAttribute('loading')) image.loading = 'lazy';
      if (!image.hasAttribute('decoding')) image.decoding = 'async';
    });
    document.querySelectorAll('a[href^="/"]').forEach(function (link) {
      link.addEventListener('mouseenter', function () {
        if (link.dataset.prefetched === 'true') return;
        var prefetch = document.createElement('link');
        prefetch.rel = 'prefetch';
        prefetch.href = link.href;
        document.head.appendChild(prefetch);
        link.dataset.prefetched = 'true';
      }, { once: true });
    });
  }

  function setupServiceEstimate() {
    var form = document.querySelector('[data-booking-form]');
    var output = document.querySelector('[data-service-estimate]');
    if (!form || !output) return;

    var update = function () {
      var service = form.querySelector('#booking-service');
      var property = form.querySelector('#booking-property');
      var size = form.querySelector('#booking-size');
      var translate = function (key, fallback) {
        return window.FRECLEAN_I18N && window.FRECLEAN_I18N.ready() ? window.FRECLEAN_I18N.t(key) : fallback;
      };
      var selectedText = function (field) {
        return field && field.value ? field.options[field.selectedIndex].text : '';
      };
      var serviceValue = selectedText(service);
      var propertyValue = selectedText(property);
      var sizeValue = selectedText(size);

      if (!serviceValue || !propertyValue || !sizeValue) {
        output.textContent = translate('common.booking.estimatePrompt', 'FreClean uses this size range to prepare the requested quote, availability and service details.');
        return;
      }

      output.textContent = translate('common.booking.estimatePrefix', 'Quote request prepared:') + ' ' + serviceValue + ' ' + translate('common.booking.estimateFor', 'for a') + ' ' + propertyValue.toLowerCase() + ', ' + sizeValue.toLowerCase() + translate('common.booking.estimateSuffix', '. FreClean will confirm the exact scope, availability and payment terms.');
    };

    ['booking-service', 'booking-property', 'booking-size'].forEach(function (id) {
      var field = form.querySelector('#' + id);
      if (field) field.addEventListener('change', update);
    });
    document.addEventListener('freclean:languagechange', update);
    update();
  }

  function setupBookingFlow() {
    var form = document.querySelector('[data-booking-form]');
    if (!form) return;
    var steps = Array.from(form.querySelectorAll('[data-booking-step]'));
    var progress = Array.from(document.querySelectorAll('[data-progress-step]'));
    var next = form.querySelector('[data-booking-next]');
    var back = form.querySelector('[data-booking-back]');
    var submit = form.querySelector('.booking-submit');
    var review = form.querySelector('[data-booking-review]');
    var status = form.querySelector('.form-status');
    var current = 0;

    var value = function (id) {
      var field = form.querySelector('#' + id);
      return field && field.tagName === 'SELECT' ? field.options[field.selectedIndex].text : field ? field.value : '';
    };
    var renderReview = function () {
      if (!review) return;
      review.textContent = '';
      [['Service', value('booking-service')], ['Property', value('booking-property')], ['Date', value('booking-date')], ['Time', value('booking-time')], ['Name', value('booking-name')], ['Email', value('booking-email')], ['Location', value('booking-location')], ['Payment', (form.querySelector('input[name="payment_method"]:checked') || {}).value || '']].forEach(function (entry) {
        var term = document.createElement('dt');
        var description = document.createElement('dd');
        description.dataset.i18nSkip = 'true';
        term.textContent = entry[0];
        description.textContent = entry[1] || 'Not provided';
        review.append(term, description);
      });
    };
    var showStep = function (index) {
      current = index;
      steps.forEach(function (step, stepIndex) {
        step.hidden = stepIndex !== current;
        step.classList.toggle('is-active', stepIndex === current);
      });
      progress.forEach(function (item, itemIndex) {
        item.classList.toggle('is-active', itemIndex === current);
        item.classList.toggle('is-complete', itemIndex < current);
        if (itemIndex === current) item.setAttribute('aria-current', 'step');
        else item.removeAttribute('aria-current');
      });
      if (back) back.hidden = current === 0;
      if (next) next.hidden = current === steps.length - 1;
      if (submit) submit.hidden = current !== steps.length - 1;
      if (current === steps.length - 1) renderReview();
      if (status) status.textContent = '';
      var first = steps[current].querySelector('input, select, textarea, button');
      if (first) first.focus();
    };
    var valid = function () {
      var fields = steps[current].querySelectorAll('input, select, textarea');
      for (var index = 0; index < fields.length; index += 1) {
        if (!fields[index].checkValidity()) {
          fields[index].reportValidity();
          return false;
        }
      }
      return true;
    };

    if (next) next.addEventListener('click', function () { if (valid()) showStep(Math.min(current + 1, steps.length - 1)); });
    if (back) back.addEventListener('click', function () { showStep(Math.max(current - 1, 0)); });
    form.querySelectorAll('input[name="payment_method"]').forEach(function (choice) {
      choice.addEventListener('change', function () {
        var link = form.querySelector('[data-celo-link]');
        if (!link) return;
        link.hidden = choice.value !== 'CELOHT_DAPP';
        var celoUrl = 'https://app.celoht.com/';
        try {
          var configuredCeloUrl = new URL(window.FRECLEAN_CELOHT_DAPP_URL || celoUrl);
          if (configuredCeloUrl.origin === 'https://app.celoht.com' && configuredCeloUrl.pathname === '/' && !configuredCeloUrl.search && !configuredCeloUrl.hash && !configuredCeloUrl.username && !configuredCeloUrl.password) {
            celoUrl = configuredCeloUrl.href;
          }
        } catch (error) {
          celoUrl = 'https://app.celoht.com/';
        }
        link.href = celoUrl;
      });
    });
    showStep(0);
  }

  setupCookieConsent();
  setupLanguage();
  setupSocialLinks();
  setupWhatsAppChat();
  setupMenu();
  setupForms();
  setupSiteSearch();
  setupPerformanceHints();
  setupPageMotion();
  setupVerifiedPublications();
  setupServiceEstimate();
  setupBookingFlow();
}());

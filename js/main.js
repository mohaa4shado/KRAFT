(function () {
  "use strict";
  var storageKey = "kraft-cart";
  var langKey = "kraft-language";
  var language = localStorage.getItem(langKey) || "en";
  if (!window.KRAFT_TRANSLATIONS || !window.KRAFT_TRANSLATIONS[language])
    language = "en";

  // Pages live either in the project root or in /pages/. Resolve every shared
  // link from the current location so the header/footer works on all pages.
  var inPagesDir = /\/pages\//.test(
    window.location.pathname.replace(/\\/g, "/"),
  );
  var routes = {
    home: inPagesDir ? "../index.html" : "index.html",
    menu: inPagesDir ? "menu.html" : "pages/menu.html",
    contact: inPagesDir ? "contact.html" : "pages/contact.html",
    cart: inPagesDir ? "cart.html" : "pages/cart.html",
    about: inPagesDir ? "../index.html#about" : "#about",
  };

  function t(key, vars) {
    var dictionary =
      window.KRAFT_TRANSLATIONS[language] || window.KRAFT_TRANSLATIONS.en;
    var value = dictionary[key] || window.KRAFT_TRANSLATIONS.en[key] || key;
    if (vars)
      Object.keys(vars).forEach(function (name) {
        value = value.replace(
          new RegExp("\\{" + name + "\\}", "g"),
          vars[name],
        );
      });
    return value;
  }

  function readCart() {
    try {
      var value = JSON.parse(localStorage.getItem(storageKey) || "[]");
      return Array.isArray(value) ? value : [];
    } catch (error) {
      console.error("Could not read the saved cart.", error);
      return [];
    }
  }

  function countCart() {
    return readCart().reduce(function (sum, item) {
      return sum + (Number(item.quantity) || 0);
    }, 0);
  }

  function renderHeader() {
    var currentPage = document.body.getAttribute("data-page");
    var header = document.getElementById("site-header");
    if (!header) return;
    var cartActive =
      currentPage === "cart" ||
      currentPage === "checkout" ||
      currentPage === "success";
    header.innerHTML =
      '<header class="site-header"><div class="header-inner">' +
      '<a class="brand" href="' +
      routes.home +
      '" aria-label="KRAFT BURGERS & CAFE home"><span><span class="brand-name">KRAFT BURGERS</span><span class="brand-sub">& CAFE</span></span></a>' +
      '<nav class="main-nav" id="main-nav" aria-label="Main navigation">' +
      '<a href="' +
      routes.home +
      '" ' +
      (currentPage === "home" ? 'aria-current="page"' : "") +
      ' data-i18n="home"></a>' +
      '<a href="' +
      routes.menu +
      '" ' +
      (currentPage === "menu" ? 'aria-current="page"' : "") +
      ' data-i18n="menu"></a>' +
      '<a href="' +
      routes.about +
      '" data-i18n="about"></a>' +
      '<a href="' +
      routes.contact +
      '" ' +
      (currentPage === "contact" ? 'aria-current="page"' : "") +
      ' data-i18n="contact"></a></nav>' +
      '<div class="header-tools"><label class="sr-only" for="language-select">Language</label><select class="language-select" id="language-select" aria-label="Language">' +
      '<option value="en">English</option><option value="ar">العربية</option><option value="ru">Русский</option></select>' +
      '<a class="cart-link" href="' +
      routes.cart +
      '" ' +
      (cartActive ? 'aria-current="page"' : "") +
      ' aria-label="Shopping cart" data-i18n-aria-label="cart"><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L22 8H6"/><circle cx="10" cy="21" r="1"/><circle cx="18" cy="21" r="1"/></svg><span class="cart-count" id="cart-count">0</span></a>' +
      '<button class="mobile-toggle" id="mobile-toggle" type="button" aria-label="Open menu" aria-expanded="false">☰</button></div></div></header><a class="mobile-cart-shortcut" href="' +
      routes.cart +
      '"' +
      (cartActive ? ' aria-current="page"' : "") +
      '><span data-i18n="cart"></span><span class="mobile-cart-count" id="mobile-cart-count">0</span><span aria-hidden="true">↗</span></a>';
    var selector = document.getElementById("language-select");
    selector.value = language;
    selector.addEventListener("change", function () {
      language = selector.value;
      localStorage.setItem(langKey, language);
      applyLanguage();
      renderHeader();
      renderFooter();
      window.dispatchEvent(
        new CustomEvent("kraft:languagechange", {
          detail: { language: language },
        }),
      );
    });
    var toggle = document.getElementById("mobile-toggle");
    function closeMobileNav() {
      var nav = document.getElementById("main-nav");
      if (!nav) return;
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    }
    toggle.addEventListener("click", function () {
      var nav = document.getElementById("main-nav");
      var isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });
    document
      .getElementById("main-nav")
      .querySelectorAll("a")
      .forEach(function (link) {
        link.addEventListener("click", closeMobileNav);
      });
    updateCartCount();
  }

  function renderFooter() {
    var currentPage = document.body.getAttribute("data-page");
    var footer = document.getElementById("site-footer");
    if (!footer) return;
    footer.innerHTML =
      '<footer class="site-footer"><div class="footer-top">' +
      '<a class="brand" href="' +
      routes.home +
      '"><span><span class="brand-name">Made By </span><span class="brand-sub">Mohammed Shadofa</span></span></a>' +
      '<nav class="footer-links" aria-label="Footer navigation">' +
      '<a href="' +
      routes.home +
      '" ' +
      (currentPage === "home" ? 'aria-current="page"' : "") +
      ' data-i18n="home"></a>' +
      '<a href="' +
      routes.menu +
      '" ' +
      (currentPage === "menu" ? 'aria-current="page"' : "") +
      ' data-i18n="menu"></a>' +
      '<a href="' +
      routes.about +
      '" data-i18n="about"></a>' +
      '<a href="' +
      routes.contact +
      '" ' +
      (currentPage === "contact" ? 'aria-current="page"' : "") +
      ' data-i18n="contact"></a>' +
      '<a href="' +
      routes.cart +
      '" ' +
      (currentPage === "cart" ||
      currentPage === "checkout" ||
      currentPage === "success"
        ? 'aria-current="page"'
        : "") +
      ' data-i18n="cart"></a>' +
      "</nav>" +
      '<div class="footer-contact"><a href="tel:01222105797">012 2210 5797</a><a href="tel:01272137292">012 7213 7292</a></div></div>' +
      '<div class="footer-bottom"><span data-i18n="footer_tagline"></span><span data-i18n="copyright"></span><span data-i18n="delivery_takeaway"></span></div></footer>';
    applyLanguage();
  }

  function renderWhatsAppFloat() {
    if (document.getElementById("whatsapp-float")) return;
    var link = document.createElement("a");
    link.id = "whatsapp-float";
    link.className = "whatsapp-float";
    link.href = "https://wa.me/201222105797";
    link.target = "_blank";
    link.rel = "noopener";
    link.setAttribute("aria-label", t("whatsapp_chat"));
    link.setAttribute("data-i18n-aria-label", "whatsapp_chat");
    link.setAttribute("aria-describedby", "whatsapp-float-tooltip");
    link.innerHTML =
      '<svg aria-hidden="true" focusable="false" viewBox="0 0 448 512" width="30" height="30" fill="currentColor"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg><span class="whatsapp-float-tooltip" id="whatsapp-float-tooltip" role="tooltip" data-i18n="whatsapp_chat"></span>';
    document.body.appendChild(link);
  }

  function applyLanguage() {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.body.dir = language === "ar" ? "rtl" : "ltr";
    document.body.setAttribute("data-lang", language);
    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      element.innerHTML = t(element.getAttribute("data-i18n"));
    });
    document
      .querySelectorAll("[data-i18n-placeholder]")
      .forEach(function (element) {
        element.setAttribute(
          "placeholder",
          t(element.getAttribute("data-i18n-placeholder")),
        );
      });
    document
      .querySelectorAll("[data-i18n-aria-label]")
      .forEach(function (element) {
        element.setAttribute(
          "aria-label",
          t(element.getAttribute("data-i18n-aria-label")),
        );
      });
  }

  function updateCartCount() {
    var node = document.getElementById("cart-count");
    if (node) node.textContent = String(countCart());
    var mobileNode = document.getElementById("mobile-cart-count");
    if (mobileNode) mobileNode.textContent = String(countCart());
  }

  function saveCart(cart) {
    localStorage.setItem(storageKey, JSON.stringify(cart));
    updateCartCount();
    window.dispatchEvent(new CustomEvent("kraft:cartchange"));
  }

  function formatMoney(amount) {
    return new Intl.NumberFormat(
      language === "ar" ? "ar-EG" : language === "ru" ? "ru-RU" : "en-EG",
      {
        style: "currency",
        currency: "EGP",
        maximumFractionDigits: 0,
      },
    ).format(amount);
  }
  function formatOption(label) {
    return String(label).replace(/^(\d+) Pieces$/, function (_, count) {
      return count + " " + t("pieces_word");
    });
  }

  function notify(message) {
    var previous = document.querySelector(".toast");
    if (previous) previous.remove();
    var toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.textContent = message;
    document.body.appendChild(toast);
    window.setTimeout(function () {
      toast.remove();
    }, 2600);
  }

  window.KRAFT = {
    t: t,
    get language() {
      return language;
    },
    getCart: readCart,
    saveCart: saveCart,
    updateCartCount: updateCartCount,
    formatMoney: formatMoney,
    formatOption: formatOption,
    notify: notify,
    applyLanguage: applyLanguage,
  };
  renderHeader();
  renderFooter();
  renderWhatsAppFloat();
  applyLanguage();
  window.addEventListener("storage", function (event) {
    if (event.key !== storageKey) return;
    updateCartCount();
    window.dispatchEvent(new CustomEvent("kraft:cartchange"));
  });
  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    var nav = document.getElementById("main-nav");
    var toggle = document.getElementById("mobile-toggle");
    if (!nav || !nav.classList.contains("is-open")) return;
    nav.classList.remove("is-open");
    if (toggle) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    }
  });
  window.addEventListener(
    "error",
    function (event) {
      if (event.target && event.target.tagName === "IMG") {
        event.target.setAttribute("data-image-failed", "true");
        console.warn(
          "A restaurant image could not be loaded:",
          event.target.currentSrc || event.target.src,
        );
      }
    },
    true,
  );
})();

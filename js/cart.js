(function () {
  "use strict";
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[char];
    });
  }
  function lineTotal(item) {
    return Number(item.price) * Number(item.quantity);
  }
  function subtotal(cart) {
    return cart.reduce(function (sum, item) {
      return sum + lineTotal(item);
    }, 0);
  }
  function itemCount(cart) {
    return cart.reduce(function (sum, item) {
      return sum + Number(item.quantity);
    }, 0);
  }
  function summaryMarkup(cart) {
    return (
      "<h2>" +
      window.KRAFT.t("order_summary") +
      '</h2><div class="summary-line"><span>' +
      window.KRAFT.t("items_label") +
      "</span><strong>" +
      itemCount(cart) +
      '</strong></div><div class="summary-line"><span>' +
      window.KRAFT.t("subtotal") +
      "</span><strong>" +
      window.KRAFT.formatMoney(subtotal(cart)) +
      '</strong></div><div class="summary-line"><span>' +
      window.KRAFT.t("delivery_fee") +
      "</span><strong>" +
      window.KRAFT.t("delivery_fee_unknown") +
      '</strong></div><p class="delivery-note">' +
      window.KRAFT.t("delivery_disclaimer") +
      '</p><div class="summary-line total"><span>' +
      window.KRAFT.t("total") +
      "</span><strong>" +
      window.KRAFT.formatMoney(subtotal(cart)) +
      '</strong></div><a class="button button-copper button-wide" href="checkout.html">' +
      window.KRAFT.t("proceed_checkout") +
      ' <span aria-hidden="true">↗</span></a>'
    );
  }
  function renderCart() {
    var container = document.getElementById("cart-items");
    var summary = document.getElementById("cart-summary");
    if (!container || !summary) return;
    var cart = window.KRAFT.getCart().filter(function (item) {
      return (
        item &&
        item.productId &&
        Number(item.price) > 0 &&
        Number(item.quantity) > 0
      );
    });
    if (!cart.length) {
      container.innerHTML =
        '<div class="empty-state"><h2>' +
        window.KRAFT.t("empty_cart_title") +
        "</h2><p>" +
        window.KRAFT.t("empty_cart_copy") +
        '</p><a class="button button-copper" href="menu.html">' +
        window.KRAFT.t("continue_shopping") +
        "</a></div>";
      summary.innerHTML = "";
      return;
    }
    container.innerHTML = cart
      .map(function (item, index) {
        var product = window.KRAFT_MENU.getProduct(item.productId);
        var variation = "";
        if (product && product.options) {
          variation =
            '<select class="cart-variation" data-cart-index="' +
            index +
            '" aria-label="' +
            escapeHtml(item.name) +
            '">' +
            product.options
              .map(function (option) {
                return (
                  '<option value="' +
                  escapeHtml(option.label) +
                  '" ' +
                  (option.label === item.optionLabel ? "selected" : "") +
                  ">" +
                  escapeHtml(window.KRAFT.formatOption(option.label)) +
                  " · " +
                  window.KRAFT.formatMoney(option.price) +
                  "</option>"
                );
              })
              .join("") +
            "</select>";
        }
        variation +=
          '<span class="cart-unit-price">' +
          window.KRAFT.formatMoney(item.price) +
          " " +
          window.KRAFT.t("each_item") +
          "</span>";
        return (
          '<article class="cart-row" data-cart-index="' +
          index +
          '"><img src="' +
          escapeHtml(item.image) +
          '" alt="' +
          escapeHtml(item.name) +
          '" loading="lazy"><div><h3>' +
          escapeHtml(item.name) +
          "</h3><p>" +
          variation +
          '</p><div class="cart-row-controls"><button type="button" data-cart-action="decrease" data-cart-index="' +
          index +
          '" aria-label="Decrease quantity">−</button><span>' +
          Number(item.quantity) +
          '</span><button type="button" data-cart-action="increase" data-cart-index="' +
          index +
          '" aria-label="Increase quantity">+</button><button type="button" class="remove-item" data-cart-action="remove" data-cart-index="' +
          index +
          '">' +
          window.KRAFT.t("remove") +
          '</button></div></div><strong class="cart-row-price">' +
          window.KRAFT.formatMoney(lineTotal(item)) +
          "</strong></article>"
        );
      })
      .join("");
    summary.innerHTML = summaryMarkup(cart);
  }
  function renderCheckoutSummary() {
    var container = document.getElementById("checkout-summary");
    if (!container) return;
    var cart = window.KRAFT.getCart();
    if (!cart.length) {
      container.innerHTML =
        "<h2>" +
        window.KRAFT.t("order_summary") +
        '</h2><p class="delivery-note">' +
        window.KRAFT.t("checkout_empty_error") +
        '</p><a class="button button-outline button-wide" href="menu.html">' +
        window.KRAFT.t("continue_shopping") +
        "</a>";
      return;
    }
    container.innerHTML =
      "<h2>" +
      window.KRAFT.t("order_summary") +
      "</h2>" +
      cart
        .map(function (item) {
          return (
            '<div class="summary-line"><span>' +
            escapeHtml(item.name) +
            (item.optionLabel
              ? " · " + escapeHtml(window.KRAFT.formatOption(item.optionLabel))
              : "") +
            " × " +
            Number(item.quantity) +
            "</span><strong>" +
            window.KRAFT.formatMoney(lineTotal(item)) +
            "</strong></div>"
          );
        })
        .join("") +
      '<div class="summary-line"><span>' +
      window.KRAFT.t("subtotal") +
      "</span><strong>" +
      window.KRAFT.formatMoney(subtotal(cart)) +
      '</strong></div><div class="summary-line"><span>' +
      window.KRAFT.t("delivery_fee") +
      "</span><strong>" +
      window.KRAFT.t("delivery_fee_unknown") +
      '</strong></div><p class="delivery-note">' +
      window.KRAFT.t("delivery_disclaimer") +
      '</p><div class="summary-line total"><span>' +
      window.KRAFT.t("total") +
      "</span><strong>" +
      window.KRAFT.formatMoney(subtotal(cart)) +
      "</strong></div>";
  }
  function updateVariation(index, label) {
    var cart = window.KRAFT.getCart();
    var item = cart[index];
    if (!item) return;
    var product = window.KRAFT_MENU.getProduct(item.productId);
    if (!product || !product.options) return;
    var option = product.options.find(function (entry) {
      return entry.label === label;
    });
    if (!option) return;
    item.optionLabel = option.label;
    item.price = option.price;
    var duplicate = cart.findIndex(function (entry, currentIndex) {
      return (
        currentIndex !== index &&
        entry.productId === item.productId &&
        entry.optionLabel === item.optionLabel
      );
    });
    if (duplicate !== -1) {
      cart[duplicate].quantity += item.quantity;
      cart.splice(index, 1);
    }
    window.KRAFT.saveCart(cart);
  }
  document.addEventListener("click", function (event) {
    var button = event.target.closest("[data-cart-action]");
    if (!button) return;
    var cart = window.KRAFT.getCart();
    var index = Number(button.getAttribute("data-cart-index"));
    var item = cart[index];
    if (!item) return;
    var action = button.getAttribute("data-cart-action");
    if (action === "remove") cart.splice(index, 1);
    else if (action === "increase") item.quantity += 1;
    else if (action === "decrease") {
      item.quantity -= 1;
      if (item.quantity <= 0) cart.splice(index, 1);
    }
    window.KRAFT.saveCart(cart);
    window.KRAFT.notify(window.KRAFT.t("cart_updated"));
  });
  document.addEventListener("change", function (event) {
    var select = event.target.closest(".cart-variation");
    if (select)
      updateVariation(
        Number(select.getAttribute("data-cart-index")),
        select.value,
      );
  });
  window.addEventListener("kraft:cartchange", function () {
    renderCart();
    renderCheckoutSummary();
  });
  window.addEventListener("kraft:languagechange", function () {
    renderCart();
    renderCheckoutSummary();
  });
  renderCart();
  renderCheckoutSummary();
  window.KRAFT_CART = { subtotal: subtotal, renderCart: renderCart };
})();

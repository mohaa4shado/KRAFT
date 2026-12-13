(function () {
  "use strict";
  var pendingKey = "kraft-pending-order";

  function buildMessage(order) {
    var lines = [
      window.KRAFT.t("whatsapp_order"),
      window.KRAFT.t("customer") + ": " + order.name,
      window.KRAFT.t("phone") + ": " + order.phone,
      window.KRAFT.t("address") + ": " + order.address,
    ];
    if (order.notes) lines.push(window.KRAFT.t("notes") + ": " + order.notes);
    lines.push("", "—");
    order.items.forEach(function (item) {
      lines.push(
        item.name +
          (item.optionLabel
            ? " (" + window.KRAFT.formatOption(item.optionLabel) + ")"
            : ""),
        window.KRAFT.t("qty") +
          ": " +
          item.quantity +
          " · " +
          window.KRAFT.formatMoney(item.price) +
          " / " +
          window.KRAFT.formatMoney(item.price * item.quantity),
      );
    });
    lines.push(
      "",
      window.KRAFT.t("subtotal") +
        ": " +
        window.KRAFT.formatMoney(order.subtotal),
    );
    lines.push(
      window.KRAFT.t("delivery_fee") +
        ": " +
        window.KRAFT.t("delivery_fee_unknown"),
    );
    lines.push(
      window.KRAFT.t("total") + ": " + window.KRAFT.formatMoney(order.subtotal),
    );
    lines.push(window.KRAFT.t("delivery_disclaimer"));
    return lines.join("\n");
  }

  function initializeCheckout() {
    var form = document.getElementById("checkout-form");
    if (!form) return;
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var cart = window.KRAFT.getCart().filter(function (item) {
        return item && Number(item.price) > 0 && Number(item.quantity) > 0;
      });
      var errorBox = document.getElementById("checkout-error");
      var name = form.elements.name.value.trim();
      var phone = form.elements.phone.value.trim();
      var address = form.elements.address.value.trim();
      var notes = form.elements.notes.value.trim();
      var digits = phone.replace(/\D/g, "");
      var validPhone =
        /^[+()\d\s.-]+$/.test(phone) &&
        digits.length >= 8 &&
        digits.length <= 15;
      if (!name || !validPhone || !address) {
        errorBox.textContent = window.KRAFT.t("validation_error");
        errorBox.hidden = false;
        if (!name) form.elements.name.focus();
        else if (!validPhone) form.elements.phone.focus();
        else form.elements.address.focus();
        return;
      }
      if (!cart.length) {
        errorBox.textContent = window.KRAFT.t("checkout_empty_error");
        errorBox.hidden = false;
        return;
      }
      errorBox.hidden = true;
      var total = cart.reduce(function (sum, item) {
        return sum + Number(item.price) * Number(item.quantity);
      }, 0);
      var order = {
        name: name,
        phone: phone,
        address: address,
        notes: notes,
        whatsapp: form.elements.whatsapp.value,
        items: cart,
        subtotal: total,
        createdAt: new Date().toISOString(),
      };
      sessionStorage.setItem(pendingKey, JSON.stringify(order));
      window.location.href = "order-success.html";
    });
  }

  function initializeSuccess() {
    if (document.body.getAttribute("data-page") !== "success") return;
    var destination = document.getElementById("send-whatsapp");
    var summary = document.getElementById("success-details");
    var raw = sessionStorage.getItem(pendingKey);
    if (!raw) {
      summary.textContent = window.KRAFT.t("checkout_empty_error");
      destination.href = "menu.html";
      destination.setAttribute("data-i18n", "back_to_menu");
      destination.textContent = window.KRAFT.t("back_to_menu");
      return;
    }
    var order;
    try {
      order = JSON.parse(raw);
    } catch (error) {
      console.error("Could not read the pending order.", error);
      summary.textContent = window.KRAFT.t("checkout_empty_error");
      destination.href = "menu.html";
      destination.setAttribute("data-i18n", "back_to_menu");
      destination.textContent = window.KRAFT.t("back_to_menu");
      return;
    }
    summary.textContent =
      order.items
        .map(function (item) {
          return (
            item.name +
            (item.optionLabel
              ? " · " + window.KRAFT.formatOption(item.optionLabel)
              : "") +
            " × " +
            item.quantity +
            " — " +
            window.KRAFT.formatMoney(item.price * item.quantity)
          );
        })
        .join("\n") +
      "\n\n" +
      window.KRAFT.t("total") +
      ": " +
      window.KRAFT.formatMoney(order.subtotal);
    destination.href =
      "https://wa.me/" +
      encodeURIComponent(order.whatsapp) +
      "?text=" +
      encodeURIComponent(buildMessage(order));
    destination.addEventListener(
      "click",
      function () {
        window.KRAFT.saveCart([]);
      },
      { once: true },
    );
  }

  initializeCheckout();
  initializeSuccess();
})();

(function () {
  "use strict";
  var image = {
    burger:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=78",
    bacon:
      "https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=900&q=78",
    double:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=78",
    mushroom:
      "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=900&q=78",
    chicken:
      "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=78",
    buffalo:
      "https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=900&q=78",
    honey:
      "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=900&q=78",
    wrap: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=78",
    strips:
      "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=900&q=78",
    shish:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=78",
    grill:
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=78",
    fillet:
      "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=78",
  };
  var descriptions = {
    en: {
      classic: "A familiar beef burger finished with classic cheese.",
      bbq: "A beef burger with barbecue flavor and bacon.",
      double: "A hearty double-patty beef burger.",
      mushroom: "A beef burger with mushroom and sausage.",
      chicken: "A classic chicken burger, KRAFT style.",
      buffalo: "Chicken with bold buffalo and ranch flavor.",
      honey: "Chicken with honey mustard flavor.",
      shishBurger: "A chicken shish-inspired burger.",
      chickenBbq: "Chicken with barbecue flavor.",
      twisterStrips: "Chicken strips served as a Twister favorite.",
      twisterWrap: "A chicken Twister wrap.",
      fillet: "Chicken fillet.",
      shish: "Grilled shish tawook, available in the listed weights.",
      mixed: "A mixed grill selection.",
      strips: "Crispy chicken strips, available in the listed piece counts.",
    },
    ar: {
      classic: "برجر لحم بقري مع الجبن الكلاسيكي.",
      bbq: "برجر لحم بقري بنكهة الباربكيو مع بيكون.",
      double: "برجر لحم بقري غني بقطعتين.",
      mushroom: "برجر لحم بقري مع المشروم والسجق.",
      chicken: "برجر دجاج كلاسيكي على طريقة كرافت.",
      buffalo: "دجاج بنكهة البافلو والرّانش.",
      honey: "دجاج بنكهة العسل والخردل.",
      shishBurger: "برجر مستوحى من شيش الدجاج.",
      chickenBbq: "دجاج بنكهة الباربكيو.",
      twisterStrips: "شرائح دجاج من اختيارات تويستر.",
      twisterWrap: "راب دجاج تويستر.",
      fillet: "فيليه دجاج.",
      shish: "شيش طاووق مشوي بالأوزان المذكورة.",
      mixed: "تشكيلة مشويات.",
      strips: "شرائح دجاج مقرمشة بالعدد المذكور.",
    },
    ru: {
      classic: "Говяжий бургер с классическим сыром.",
      bbq: "Говяжий бургер со вкусом барбекю и беконом.",
      double: "Сытный бургер с двумя говяжьими котлетами.",
      mushroom: "Говяжий бургер с грибами и колбасой.",
      chicken: "Классический куриный бургер в стиле KRAFT.",
      buffalo: "Курица с ярким вкусом баффало и ранч.",
      honey: "Курица с медово-горчичным вкусом.",
      shishBurger: "Бургер с курицей в стиле шиш-тавук.",
      chickenBbq: "Курица со вкусом барбекю.",
      twisterStrips: "Куриные стрипсы из линейки Twister.",
      twisterWrap: "Ролл Twister с курицей.",
      fillet: "Куриное филе.",
      shish: "Шиш-тавук на гриле в указанных весовых вариантах.",
      mixed: "Ассорти на гриле.",
      strips: "Хрустящие куриные стрипсы в указанном количестве.",
    },
  };
  // Menu prices are in EGP. Items with size/piece options use `options`;
  // every other item uses its single `price`.
  var categories = [
    {
      id: "beef-burgers",
      key: "beef_burgers",
      items: [
        {
          id: "classic-cheeseburger",
          name: "Classic Cheeseburger",
          desc: "classic",
          image: image.burger,
          price: 145,
        },
        {
          id: "bbq-bacon-burger",
          name: "BBQ Bacon Burger",
          desc: "bbq",
          image: image.bacon,
          price: 185,
        },
        {
          id: "smash-double-burger",
          name: "Smash Double Burger",
          desc: "double",
          image: image.double,
          price: 215,
        },
        {
          id: "mushroom-sausage-burger",
          name: "Mushroom Sausage Burger",
          desc: "mushroom",
          image: image.mushroom,
          price: 175,
        },
      ],
    },
    {
      id: "chicken-sandwiches",
      key: "chicken_sandwiches",
      items: [
        {
          id: "classic-chicken-burger",
          name: "Classic Chicken Burger",
          desc: "chicken",
          image: image.chicken,
          price: 140,
        },
        {
          id: "buffalo-ranch-chicken",
          name: "Buffalo Ranch Chicken",
          desc: "buffalo",
          image: image.buffalo,
          price: 165,
        },
        {
          id: "honey-mustard-chicken",
          name: "Honey Mustard Chicken",
          desc: "honey",
          image: image.honey,
          price: 165,
        },
        {
          id: "kraft-shish-burger",
          name: "Kraft Shish Burger",
          desc: "shishBurger",
          image: image.shish,
          price: 170,
        },
        {
          id: "chicken-barbecue",
          name: "Chicken Barbecue",
          desc: "chickenBbq",
          image: image.chicken,
          price: 160,
        },
      ],
    },
    {
      id: "twister",
      key: "twister",
      items: [
        {
          id: "twister-strips",
          name: "Twister Strips",
          desc: "twisterStrips",
          image: image.strips,
          price: 150,
        },
        {
          id: "twister-wrap",
          name: "Twister Wrap",
          desc: "twisterWrap",
          image: image.wrap,
          price: 140,
        },
        {
          id: "chicken-fillet",
          name: "Chicken Fillet",
          desc: "fillet",
          image: image.fillet,
          price: 160,
        },
      ],
    },
    {
      id: "meals",
      key: "meals",
      items: [
        {
          id: "shish-tawook",
          name: "Shish Tawook",
          desc: "shish",
          image: image.shish,
          price: 120,
          options: [
            { label: "250g", price: 120 },
            { label: "500g", price: 220 },
            { label: "1kg", price: 450 },
          ],
        },
        {
          id: "mixed-grill",
          name: "Mixed Grill",
          desc: "mixed",
          image: image.grill,
          price: 320,
        },
        {
          id: "strips",
          name: "Strips",
          desc: "strips",
          image: image.strips,
          price: 99,
          options: [
            { label: "3 Pieces", price: 99 },
            { label: "7 Pieces", price: 250 },
          ],
        },
      ],
    },
    {
      id: "drinks",
      key: "drinks",
      items: [],
      note: true,
      subcategories: ["hot_drinks", "cold_drinks_soda"],
    },
  ];
  var activeObserver = null;

  function getProduct(productId) {
    for (var c = 0; c < categories.length; c++) {
      for (var i = 0; i < categories[c].items.length; i++) {
        if (categories[c].items[i].id === productId)
          return categories[c].items[i];
      }
    }
    return null;
  }
  function description(product) {
    var dictionary = descriptions[window.KRAFT.language] || descriptions.en;
    return dictionary[product.desc] || descriptions.en[product.desc];
  }
  function hasOptions(product) {
    return !!(product && product.options && product.options.length);
  }
  function unitOption(product, optionIndex) {
    if (hasOptions(product)) return product.options[optionIndex] || null;
    if (!product || !(Number(product.price) > 0)) return null;
    return { label: "", price: Number(product.price) };
  }
  function optionsMarkup(product, selectedIndex) {
    if (!hasOptions(product)) {
      return (
        '<div class="price-list"><span class="product-price">' +
        window.KRAFT.formatMoney(product.price) +
        "</span></div>"
      );
    }
    return (
      '<div class="price-list">' +
      product.options
        .map(function (option, index) {
          return (
            '<button type="button" class="price-option ' +
            (index === selectedIndex ? "selected" : "") +
            '" data-option-index="' +
            index +
            '" aria-pressed="' +
            (index === selectedIndex) +
            '"><span>' +
            window.KRAFT.formatOption(option.label) +
            "</span><strong>" +
            window.KRAFT.formatMoney(option.price) +
            "</strong></button>"
          );
        })
        .join("") +
      "</div>"
    );
  }
  function productCard(product) {
    var category = categories.filter(function (entry) {
      return entry.items.indexOf(product) !== -1;
    })[0];
    return (
      '<article class="product-card" data-product-id="' +
      product.id +
      '" data-category="' +
      category.id +
      '">' +
      '<div class="product-image-wrap"><img src="' +
      product.image +
      '" alt="' +
      product.name +
      '" loading="lazy"><span class="product-label">' +
      window.KRAFT.t(category.key) +
      "</span></div>" +
      '<div class="product-body"><div class="product-title-row"><h3>' +
      product.name +
      "</h3></div>" +
      '<p class="product-description">' +
      description(product) +
      "</p>" +
      optionsMarkup(product, 0) +
      '<div class="product-actions"><button class="button button-copper add-product" type="button" data-product-id="' +
      product.id +
      '">' +
      window.KRAFT.t("add_to_cart") +
      '</button><button type="button" class="details-button product-details" data-product-id="' +
      product.id +
      '" aria-label="' +
      window.KRAFT.t("details") +
      '">i</button></div></div></article>'
    );
  }
  function renderMenu(searchTerm) {
    var content = document.getElementById("menu-content");
    var nav = document.getElementById("category-nav");
    if (!content || !nav) return;
    var query = (searchTerm || "").trim().toLowerCase();
    nav.innerHTML = categories
      .map(function (category) {
        return (
          '<a href="#' +
          category.id +
          '" data-category-link="' +
          category.id +
          '">' +
          window.KRAFT.t(category.key) +
          "</a>"
        );
      })
      .join("");
    var shown = 0;
    content.innerHTML = categories
      .map(function (category) {
        var products = category.items.filter(function (product) {
          return (
            !query ||
            (
              product.name +
              " " +
              description(product) +
              " " +
              window.KRAFT.t(category.key)
            )
              .toLowerCase()
              .indexOf(query) !== -1
          );
        });
        var hasCategoryMatch =
          !query ||
          window.KRAFT.t(category.key).toLowerCase().indexOf(query) !== -1;
        if (category.note && hasCategoryMatch) {
          shown += 1;
          return (
            '<section class="menu-category" id="' +
            category.id +
            '"><div class="menu-category-heading"><h2>' +
            window.KRAFT.t(category.key) +
            '</h2><span></span></div><div class="drink-categories">' +
            category.subcategories
              .map(function (key) {
                return "<span>" + window.KRAFT.t(key) + "</span>";
              })
              .join("") +
            '</div><p class="category-info">' +
            window.KRAFT.t("category_drinks_note") +
            "</p></section>"
          );
        }
        if (!products.length) return "";
        shown += products.length;
        return (
          '<section class="menu-category" id="' +
          category.id +
          '"><div class="menu-category-heading"><h2>' +
          window.KRAFT.t(category.key) +
          "</h2><span>" +
          window.KRAFT.t("category_count", { count: products.length }) +
          '</span></div><div class="product-grid grid grid-cols-2 lg:grid-cols-3 gap-4">' +
          products.map(productCard).join("") +
          "</div></section>"
        );
      })
      .join("");
    if (!shown && query)
      content.innerHTML =
        '<div class="no-results">' + window.KRAFT.t("empty_search") + "</div>";
    setupActiveCategory();
  }
  function setupActiveCategory() {
    var sections = document.querySelectorAll(".menu-category");
    if (!("IntersectionObserver" in window)) return;
    if (activeObserver) activeObserver.disconnect();
    var firstSection = sections[0];
    document.querySelectorAll("[data-category-link]").forEach(function (link) {
      link.classList.toggle(
        "active",
        !!firstSection && link.getAttribute("href") === "#" + firstSection.id,
      );
    });
    activeObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            document
              .querySelectorAll("[data-category-link]")
              .forEach(function (link) {
                link.classList.toggle(
                  "active",
                  link.getAttribute("href") === "#" + entry.target.id,
                );
              });
          }
        });
      },
      { rootMargin: "-175px 0px -65% 0px" },
    );
    sections.forEach(function (section) {
      activeObserver.observe(section);
    });
  }
  function scrollToHash(hash) {
    if (!hash || hash.length < 2) return;
    var target = document.getElementById(hash.slice(1));
    if (!target) return;
    window.requestAnimationFrame(function () {
      target.scrollIntoView({ block: "start" });
    });
  }
  function addProduct(product, optionIndex, quantity) {
    var option = unitOption(product, Number(optionIndex) || 0);
    if (!product || !option) return;
    var amount = Math.max(1, Number(quantity) || 1);
    var optionLabel = option.label || "";
    var cart = window.KRAFT.getCart();
    var existing = cart.find(function (item) {
      return (
        item.productId === product.id &&
        (item.optionLabel || "") === optionLabel
      );
    });
    if (existing) existing.quantity += amount;
    else
      cart.push({
        productId: product.id,
        name: product.name,
        image: product.image,
        optionLabel: optionLabel,
        price: option.price,
        quantity: amount,
      });
    window.KRAFT.saveCart(cart);
    window.KRAFT.notify(window.KRAFT.t("added_to_cart"));
  }
  function openModal(product) {
    var backdrop = document.getElementById("product-modal");
    var content = document.getElementById("modal-content");
    if (!backdrop || !content) return;
    content.innerHTML =
      '<img class="modal-product-image" src="' +
      product.image +
      '" alt="' +
      product.name +
      '">' +
      '<p class="eyebrow">' +
      window.KRAFT.t("details") +
      '</p><h2 id="modal-title" style="font:30px var(--serif);margin:0 0 12px">' +
      product.name +
      '</h2><p class="modal-description">' +
      description(product) +
      "</p>" +
      optionsMarkup(product, 0) +
      '<div class="modal-controls"><div class="quantity-control"><button type="button" data-qty="-1" aria-label="Decrease quantity">−</button><span id="modal-quantity">1</span><button type="button" data-qty="1" aria-label="Increase quantity">+</button></div><button class="button button-copper" type="button" id="modal-add">' +
      window.KRAFT.t("add_to_cart") +
      "</button></div>";
    content.setAttribute("data-product-id", product.id);
    content.setAttribute("data-option-index", "0");
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    var backdrop = document.getElementById("product-modal");
    if (backdrop) backdrop.hidden = true;
    document.body.style.overflow = "";
  }
  window.KRAFT_MENU = {
    categories: categories,
    getProduct: getProduct,
    addProduct: addProduct,
  };

  if (document.body.getAttribute("data-page") === "menu") {
    renderMenu("");
    scrollToHash(window.location.hash);
    window.addEventListener("load", function () {
      scrollToHash(window.location.hash);
    });
    document
      .getElementById("menu-search")
      .addEventListener("input", function (event) {
        renderMenu(event.target.value);
      });
    document
      .getElementById("menu-content")
      .addEventListener("click", function (event) {
        var optionButton = event.target.closest("[data-option-index]");
        if (optionButton) {
          var index = Number(optionButton.getAttribute("data-option-index"));
          optionButton
            .closest(".price-list")
            .querySelectorAll(".price-option")
            .forEach(function (button) {
              button.classList.toggle("selected", button === optionButton);
              button.setAttribute(
                "aria-pressed",
                String(button === optionButton),
              );
            });
          optionButton
            .closest(".product-card")
            .setAttribute("data-selected-option", String(index));
          return;
        }
        var addButton = event.target.closest(".add-product");
        if (addButton && !addButton.disabled) {
          var card = addButton.closest(".product-card");
          addProduct(
            getProduct(addButton.getAttribute("data-product-id")),
            Number(card.getAttribute("data-selected-option") || 0),
            1,
          );
          return;
        }
        var detailButton = event.target.closest(".product-details");
        if (detailButton)
          openModal(getProduct(detailButton.getAttribute("data-product-id")));
      });
    var modal = document.getElementById("product-modal");
    modal.addEventListener("click", function (event) {
      if (event.target === modal || event.target.closest(".modal-close")) {
        closeModal();
        return;
      }
      var option = event.target.closest("[data-option-index]");
      if (option) {
        var content = document.getElementById("modal-content");
        content.setAttribute(
          "data-option-index",
          option.getAttribute("data-option-index"),
        );
        option
          .closest(".price-list")
          .querySelectorAll(".price-option")
          .forEach(function (button) {
            button.classList.toggle("selected", button === option);
            button.setAttribute("aria-pressed", String(button === option));
          });
        return;
      }
      var quantity = event.target.closest("[data-qty]");
      if (quantity) {
        var node = document.getElementById("modal-quantity");
        node.textContent = String(
          Math.max(
            1,
            Number(node.textContent) +
              Number(quantity.getAttribute("data-qty")),
          ),
        );
        return;
      }
      if (event.target.id === "modal-add") {
        var product = getProduct(
          document
            .getElementById("modal-content")
            .getAttribute("data-product-id"),
        );
        addProduct(
          product,
          Number(
            document
              .getElementById("modal-content")
              .getAttribute("data-option-index"),
          ),
          Number(document.getElementById("modal-quantity").textContent),
        );
        closeModal();
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeModal();
    });
    window.addEventListener("kraft:languagechange", function () {
      renderMenu(document.getElementById("menu-search").value);
    });
  }
})();

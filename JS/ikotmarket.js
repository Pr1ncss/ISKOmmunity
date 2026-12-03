const products = marketProducts;

const formatPrice = new Intl.NumberFormat("en-PH", { style: "currency", currency: "PHP" });
const price = (cents) => formatPrice.format(cents / 100);
const byId = (id) => document.getElementById(id);

const productSearch = byId("product-search");
const savedToggle = byId("saved-toggle");
const cartDialog = byId("cart-dialog");
const cartItems = byId("cart-items");
const status = byId("market-status");

const storageKey = "iskommunity.ikotmarket";
let state = {};
try {
  state = JSON.parse(localStorage.getItem(storageKey)) || {};
} catch {
  // The market remains usable when browser storage is unavailable.
}

const saved = new Set(Array.isArray(state.saved) ? state.saved : []);
const cart = new Map(
  products.map((_, index) => [index, state.cart?.[index]])
    .filter(([, quantity]) => Number.isSafeInteger(quantity) && quantity > 0)
);
const selected = new Set();
let orders = Array.isArray(state.orders) ? state.orders : [];
let buyNowIndex = null;
let savedOnly = false;

function persist(nextCart = cart, nextOrders = orders) {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ saved: [...saved], cart: Object.fromEntries(nextCart), orders: nextOrders }));
    return true;
  } catch {
    return false;
  }
}

function updateCounts() {
  byId("saved-count").textContent = products.filter((_, index) => saved.has(index)).length;
  byId("cart-count").textContent = [...cart.values()].reduce((sum, quantity) => sum + quantity, 0);
}

function addToCart(index) {
  cart.set(index, (cart.get(index) || 0) + 1);
  persist();
  updateCounts();
  status.textContent = products[index].name + " added to cart.";
}

const cards = products.map((product, index) => {
  const card = byId("product-template").content.firstElementChild.cloneNode(true);
  card.id = "product-" + index;
  const photo = card.querySelector(".product-photo");
  if (product.image) {
    const image = document.createElement("img");
    image.src = "ikotmarket_assets/" + product.image;
    image.alt = "";
    image.loading = "lazy";
    photo.classList.add("is-photo");
    photo.append(image);
  } else {
    photo.style.setProperty("--photo-x", (index % 3) * 50 + "%");
    photo.style.setProperty("--photo-y", index < 3 ? "0%" : "100%");
  }

  const rating = card.querySelector(".product-rating");
  rating.textContent = "★".repeat(product.rating) + "☆".repeat(5 - product.rating);
  rating.setAttribute("role", "img");
  rating.setAttribute("aria-label", product.rating + " out of 5 stars");

  card.querySelector("h3").textContent = product.name;
  card.querySelector(".product-description").textContent = product.description;
  card.querySelector(".product-price").textContent = price(product.cents);

  const saveButton = card.querySelector(".save-product");
  saveButton.setAttribute("aria-label", "Save " + product.name);
  function updateSave() {
    saveButton.setAttribute("aria-pressed", String(saved.has(index)));
    saveButton.textContent = saved.has(index) ? "♥" : "♡";
  }
  updateSave();
  saveButton.addEventListener("click", () => {
    if (saved.has(index)) saved.delete(index);
    else saved.add(index);
    persist();
    updateSave();
    updateCounts();
    if (savedOnly) savedToggle.focus();
    filterProducts();
  });

  const addButton = card.querySelector(".add-product");
  addButton.setAttribute("aria-label", "Add " + product.name + " to cart");
  addButton.addEventListener("click", () => addToCart(index));
  card.querySelector(".buy-product").addEventListener("click", () => {
    openCart(index);
  });

  byId(index >= 3 && index < 6 ? "recent" : "featured").append(card);
  return card;
});

function filterProducts() {
  const query = productSearch.value.trim().toLowerCase();
  cards.forEach((card, index) => {
    const { name, description } = products[index];
    card.hidden = (savedOnly && !saved.has(index)) ||
      !(name + " " + description).toLowerCase().includes(query);
  });

  for (const section of ["featured", "recent"]) {
    byId(section + "-section").hidden = !byId(section).querySelector(".product-card:not([hidden])");
  }
  const sellerCards = [...byId("seller-listings").children];
  for (const card of sellerCards) {
    const details = [...card.querySelectorAll("h3, .product-description, .listing-condition")];
    card.hidden = savedOnly || !details.some((field) => field.textContent.toLowerCase().includes(query));
  }
  const hasSellerMatches = sellerCards.some((card) => !card.hidden);
  byId("seller-section").hidden = !hasSellerMatches;
  const empty = byId("empty-results");
  empty.hidden = hasSellerMatches || cards.some((card) => !card.hidden);
  empty.textContent = savedOnly && !query ? "You haven't saved any products yet." : "No products match your search.";
}

function checkoutItems() {
  if (buyNowIndex !== null) return [[buyNowIndex, 1]];
  return [...cart].filter(([index]) => selected.has(index));
}

function updateCheckoutTotal() {
  const items = checkoutItems();
  const total = items.reduce((sum, [index, quantity]) => sum + products[index].cents * quantity, 0);
  byId("cart-total").textContent = buyNowIndex === null && !cart.size
    ? "Your cart is empty."
    : interfaceText("Order total") + " " + price(total);
  byId("place-order").disabled = items.length === 0;
}

function renderCart() {
  cartItems.replaceChildren();
  const cartMode = buyNowIndex === null;
  const entries = cartMode ? [...cart] : checkoutItems();
  byId("cart-title").textContent = cartMode ? "Your cart" : "Buy now";
  byId("checkout-note").textContent = cartMode
    ? "Select the items you want to order. Orders are recorded in this browser."
    : "Review this item before placing your order. Orders are recorded in this browser.";
  for (const [index, quantity] of entries) {
    const product = products[index];
    const lineTotal = product.cents * quantity;
    const row = document.createElement("li");
    const label = document.createElement(cartMode ? "label" : "span");
    const description = document.createElement("span");
    description.textContent = product.name + " × " + quantity + " · " + price(lineTotal);
    if (!cartMode) {
      label.append(description);
      row.append(label);
      cartItems.append(row);
      continue;
    }
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = selected.has(index);
    checkbox.addEventListener("change", () => {
      if (checkbox.checked) selected.add(index);
      else selected.delete(index);
      updateCheckoutTotal();
    });
    label.append(checkbox, description);
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Remove";
    remove.setAttribute("aria-label", "Remove " + product.name + " from cart");
    remove.addEventListener("click", () => {
      cart.delete(index);
      selected.delete(index);
      persist();
      updateCounts();
      renderCart();
      (cartItems.querySelector("button") || cartDialog.querySelector("button")).focus();
    });
    row.append(label, remove);
    cartItems.append(row);
  }
  updateCheckoutTotal();
  byId("order-history").hidden = !orders.length;
  const history = byId("past-orders");
  history.replaceChildren();
  for (const { items, total } of orders) {
    const row = document.createElement("li");
    row.textContent = items.map(({ name, quantity }) => name + " × " + quantity).join(", ") + " · " + price(total);
    history.append(row);
  }
}

function openCart(index = null) {
  buyNowIndex = index;
  byId("order-status").textContent = "";
  renderCart();
  cartDialog.showModal();
}

byId("place-order").addEventListener("click", () => {
  const entries = checkoutItems();
  if (!entries.length) return;
  const nextCart = new Map(cart);
  const items = entries.map(([index, quantity]) => {
    const remaining = (nextCart.get(index) || 0) - quantity;
    if (remaining > 0) nextCart.set(index, remaining);
    else nextCart.delete(index);
    return { name: products[index].name, quantity, cents: products[index].cents };
  });
  const total = items.reduce((sum, item) => sum + item.cents * item.quantity, 0);
  const nextOrders = [{ items, total, placedAt: Date.now() }, ...orders];
  const notice = byId("order-status");
  if (!persist(nextCart, nextOrders)) {
    notice.textContent = "The order could not be saved. Your cart is unchanged.";
    return;
  }
  cart.clear();
  for (const [index, quantity] of nextCart) cart.set(index, quantity);
  for (const [index] of entries) selected.delete(index);
  orders = nextOrders;
  buyNowIndex = null;
  updateCounts();
  renderCart();
  notice.textContent = "Order placed. Your saved items are still available.";
  cartDialog.querySelector("button").focus();
});

productSearch.addEventListener("input", filterProducts);

savedToggle.addEventListener("click", () => {
  savedOnly = !savedOnly;
  savedToggle.setAttribute("aria-pressed", String(savedOnly));
  filterProducts();
});
byId("cart-toggle").addEventListener("click", () => openCart());
document.addEventListener("interface-language-change", () => { if (cartDialog.open) updateCheckoutTotal(); });
updateCounts();


const listingsKey = "iskommunity.marketListings";
const sellDialog = byId("sell-dialog");
const sellForm = byId("sell-form");
const fields = sellForm.elements;
const sellStatus = byId("sell-status");
const publishButton = byId("publish-listing");
const cancelButton = byId("cancel-listing");
const conditionLabels = { new: "New", "like-new": "Like new", used: "Used" };
let editingId = null;

function readListings() {
  const value = JSON.parse(localStorage.getItem(listingsKey));
  return Array.isArray(value) ? value : [];
}

function updateListings(change) {
  localStorage.setItem(listingsKey, JSON.stringify(change(readListings())));
  renderListings();
}

function renderListings() {
  let listings;
  try {
    listings = readListings();
  } catch {
    status.textContent = "Your listings could not be loaded.";
    return;
  }
  const grid = byId("seller-listings");
  grid.replaceChildren();
  for (const listing of listings) {
    const card = byId("seller-template").content.firstElementChild.cloneNode(true);
    card.id = "listing-" + listing.id;
    card.querySelector("h3").textContent = listing.name;
    card.querySelector(".product-description").textContent = listing.description;
    card.querySelector(".product-price").textContent = price(listing.cents);
    card.querySelector(".listing-condition").textContent = listing.sold ? "Sold" : conditionLabels[listing.condition];
    const seller = card.querySelector(".seller-name");
    seller.textContent = listing.seller || "";
    seller.hidden = !listing.seller;
    if (/^data:image\/(jpeg|png|webp);base64,/.test(listing.photo || "")) {
      const photo = card.querySelector(".product-photo");
      photo.querySelector("img").src = listing.photo;
      photo.hidden = false;
    }
    card.querySelector('[data-listing-action="edit"]').addEventListener("click", () => openListing(listing));
    const soldButton = card.querySelector('[data-listing-action="sold"]');
    soldButton.textContent = listing.sold ? "Relist item" : "Mark as sold";
    soldButton.addEventListener("click", () => {
      changeExistingListing((entries) => entries.map((entry) =>
        entry.id === listing.id ? { ...entry, sold: !entry.sold } : entry
      ));
    });
    card.querySelector('[data-listing-action="remove"]').addEventListener("click", () => {
      if (confirm(interfaceText("Remove this listing?"))) {
        changeExistingListing((entries) => entries.filter((entry) => entry.id !== listing.id));
      }
    });
    grid.append(card);
  }
  filterProducts();
}

function changeExistingListing(change) {
  try {
    updateListings(change);
    status.textContent = "Listings updated.";
    byId("sell-item").focus();
  } catch {
    status.textContent = "Couldn't save your listing. Check whether browser storage is available.";
  }
}

function openListing(listing) {
  editingId = listing?.id ?? null;
  sellForm.reset();
  fields.itemName.setCustomValidity("");
  fields.description.setCustomValidity("");
  sellStatus.textContent = "";
  byId("sell-title").textContent = listing ? "Edit listing" : "Sell an item";
  publishButton.textContent = listing ? "Save listing" : "Publish listing";
  byId("remove-photo-option").hidden = !listing?.photo;
  if (listing) {
    fields.itemName.value = listing.name;
    fields.price.value = (listing.cents / 100).toFixed(2);
    fields.condition.value = listing.condition;
    fields.description.value = listing.description;
  }
  sellDialog.showModal();
}

function readListingPhoto(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => resolve(reader.result), { once: true });
    reader.addEventListener("error", reject, { once: true });
    reader.readAsDataURL(file);
  });
}

byId("sell-item").addEventListener("click", () => openListing());
cancelButton.addEventListener("click", () => sellDialog.close());
sellDialog.addEventListener("cancel", (event) => {
  if (publishButton.disabled) event.preventDefault();
});
for (const field of [fields.itemName, fields.description]) {
  field.addEventListener("input", () => field.setCustomValidity(""));
}
sellForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (publishButton.disabled) return;
  const name = fields.itemName.value.trim();
  const description = fields.description.value.trim();
  if (!name) fields.itemName.setCustomValidity(interfaceText("Enter an item name."));
  if (!description) fields.description.setCustomValidity(interfaceText("Enter a description."));
  if (!sellForm.reportValidity()) return;
  const cents = Math.round(fields.price.valueAsNumber * 100);
  const condition = fields.condition.value;
  const file = fields.photo.files[0];
  const removePhoto = fields.removePhoto.checked;
  if (file && (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 1024 * 1024)) {
    sellStatus.textContent = "Choose a JPEG, PNG, or WebP photo up to 1 MB.";
    return;
  }
  sellStatus.textContent = "";
  publishButton.disabled = cancelButton.disabled = true;
  try {
    if (file) {
      try {
        const image = await createImageBitmap(file);
        image.close();
      } catch {
        sellStatus.textContent = "This photo could not be opened. Choose another photo.";
        return;
      }
    }
    const photo = file ? await readListingPhoto(file) : null;
    updateListings((entries) => {
      const existing = entries.find((entry) => entry.id === editingId);
      if (editingId && !existing) throw new Error("Listing removed");
      const listing = {
        id: existing?.id ?? Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-"),
        name, cents, condition, description,
        photo: photo ?? (removePhoto ? null : existing?.photo ?? null),
        seller: existing ? existing.seller : readLocalProfile().displayName,
        sold: existing?.sold ?? false
      };
      return existing ? entries.map((entry) => entry.id === editingId ? listing : entry) : [listing, ...entries];
    });
    status.textContent = editingId ? "Listing saved." : "Listing published.";
    if (!editingId) {
      productSearch.value = "";
      savedOnly = false;
      savedToggle.setAttribute("aria-pressed", "false");
      filterProducts();
      document.querySelector(".market-results").scrollTop = 0;
    }
    sellDialog.close();
    byId("sell-item").focus();
  } catch {
    sellStatus.textContent = "Couldn't save your listing. Try a smaller photo or check browser storage.";
  } finally {
    publishButton.disabled = cancelButton.disabled = false;
  }
});
window.addEventListener("storage", (event) => {
  if (event.key === listingsKey || event.key === null) renderListings();
});
renderListings();

function scrollToMarketResult() {
  const hash = location.hash.slice(1);
  if (/^(product-\d+|listing-[\d-]+)$/.test(hash)) byId(hash)?.scrollIntoView({ block: "nearest" });
}
window.addEventListener("hashchange", scrollToMarketResult);
scrollToMarketResult();

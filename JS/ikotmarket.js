const products = [
  { name: "RGB Mechanical Keyboard", cents: 44999, rating: 4, description: "Responsive mechanical keys with customizable RGB lighting for comfortable gaming." },
  { name: "Turbo Mini Fan", cents: 15999, rating: 4, description: "Rechargeable handheld fan with multiple airflow settings and a compact design." },
  { name: "Wireless Earbuds Pro", cents: 11999, rating: 4, description: "Compact Bluetooth earbuds with clear stereo sound, noise reduction, and a portable charging case." },
  { name: "Mini Photo Printer", cents: 51999, rating: 5, description: "Pocket-sized Bluetooth printer for photos and stickers straight from your phone." },
  { name: "Smart Key Organizer", cents: 17999, rating: 5, description: "Slim key holder with smart tracking to help find misplaced keys using your phone." },
  { name: "Rechargeable Mini Screwdriver", cents: 23999, rating: 5, description: "Compact USB-C electric screwdriver with interchangeable bits for quick repairs." },
  { name: "Casio Scientific Calculator", cents: 65000, rating: 5, description: "Casio fx-991ES for math and science coursework.", image: "scientific-calculator.jpg" },
  { name: "Logitech Wireless Mouse", cents: 35000, rating: 4, description: "Compact M185 mouse for a laptop or desktop.", image: "wireless-mouse.jpg" },
  { name: "SanDisk USB Flash Drive", cents: 15000, rating: 4, description: "Portable storage for notes and project files.", image: "usb-flash-drive.jpg" },
  { name: "Black Campus Backpack", cents: 45000, rating: 4, description: "An everyday bag for books and class essentials.", image: "campus-backpack.jpg" },
  { name: "Sony Wired Headphones", cents: 180000, rating: 5, description: "Over-ear MDR-7506 headphones for editing and listening.", image: "wired-headphones.jpg" },
  { name: "3×3 Puzzle Cube", cents: 12000, rating: 4, description: "A classic cube for practicing solves between classes.", image: "puzzle-cube.jpg" },
];

const formatPrice = new Intl.NumberFormat("en-PH", { style: "currency", currency: "PHP" });
const price = (cents) => formatPrice.format(cents / 100);
const byId = (id) => document.getElementById(id);

const searches = [byId("header-search"), byId("product-search")];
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
let savedOnly = false;

function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ saved: [...saved], cart: Object.fromEntries(cart) }));
  } catch {
    // Keep the current session usable if saving fails.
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
    addToCart(index);
    openCart();
  });

  byId(index >= 3 && index < 6 ? "recent" : "featured").append(card);
  return card;
});

function filterProducts() {
  const query = searches[1].value.trim().toLowerCase();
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

function renderCart() {
  cartItems.replaceChildren();
  let total = 0;
  for (const [index, quantity] of cart) {
    const product = products[index];
    const lineTotal = product.cents * quantity;
    total += lineTotal;
    const row = document.createElement("li");
    const label = document.createElement("span");
    label.textContent = product.name + " × " + quantity + " · " + price(lineTotal);
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Remove";
    remove.setAttribute("aria-label", "Remove " + product.name + " from cart");
    remove.addEventListener("click", () => {
      cart.delete(index);
      persist();
      updateCounts();
      renderCart();
      (cartItems.querySelector("button") || cartDialog.querySelector("button")).focus();
    });
    row.append(label, remove);
    cartItems.append(row);
  }
  byId("cart-total").textContent = cart.size ? "Subtotal " + price(total) : "Your cart is empty.";
}

function openCart() {
  renderCart();
  cartDialog.showModal();
}

searches.forEach((input) => {
  input.addEventListener("input", () => {
    searches.forEach((other) => { other.value = input.value; });
    filterProducts();
  });
});

savedToggle.addEventListener("click", () => {
  savedOnly = !savedOnly;
  savedToggle.setAttribute("aria-pressed", String(savedOnly));
  filterProducts();
});
byId("cart-toggle").addEventListener("click", openCart);
updateCounts();

document.getElementById("header-search").form.addEventListener("submit", (event) => {
  event.preventDefault();
});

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
      searches.forEach((input) => { input.value = ""; });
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

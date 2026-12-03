const search = document.getElementById("header-search");
const searchStatus = document.getElementById("hub-search-status");
const shareToggle = document.getElementById("share-toggle");
const shareForm = document.getElementById("share-form");
const materialDialog = document.getElementById("material-composer-dialog");
const materialFormStatus = document.getElementById("material-form-status");
const materialList = document.getElementById("material-list");
const materialsStatus = document.getElementById("materials-status");
const submitButton = shareForm.querySelector("button[type=submit]");
const directories = Array.from(document.querySelectorAll("[data-directory-search]"), (input) => {
  const panel = input.closest("section");
  const status = panel.querySelector(".directory-status");
  const navigation = document.createElement("div");
  navigation.className = "directory-pagination";
  navigation.hidden = true;
  const previous = document.createElement("button");
  const next = document.createElement("button");
  for (const [button, label] of [[previous, "Previous"], [next, "Next"]]) {
    button.type = "button";
    button.className = "hub-button";
    button.textContent = label;
    navigation.append(button);
  }
  status.after(navigation);
  const directory = {
    input,
    items: Array.from(panel.querySelectorAll("[data-search-item]")),
    status,
    navigation,
    previous,
    next,
    page: 0,
  };
  previous.addEventListener("click", () => {
    directory.page -= 1;
    filterListings();
  });
  next.addEventListener("click", () => {
    directory.page += 1;
    filterListings();
  });
  return directory;
});

function searchTerms(value) {
  return value.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
}

function matchesTerms(text, terms) {
  const words = searchTerms(text);
  return terms.every((term) => words.some((word) => word.startsWith(term)));
}

function filterListings() {
  const query = searchTerms(search.value);
  const localQueries = new Map();
  for (const directory of directories) {
    const terms = searchTerms(directory.input.value);
    for (const item of directory.items) localQueries.set(item, terms);
  }
  let matches = 0;

  document.querySelectorAll("[data-search-item]").forEach((item) => {
    const terms = [...query, ...(localQueries.get(item) || [])];
    item.hidden = (!terms.length && item.hasAttribute("data-search-only"))
      || !matchesTerms(item.textContent, terms);
    if (!item.hidden) matches += 1;
  });

  searchStatus.hidden = !query.length;
  searchStatus.textContent = matches === 0
    ? "No materials, study groups, or tutors match your search."
    : matches + (matches === 1 ? " result" : " results");

  for (const directory of directories) {
    const { input, items, status, navigation, previous, next } = directory;
    const results = items.filter((item) => !item.hidden);
    const count = results.length;
    directory.page = Math.max(0, Math.min(directory.page, count - 1));
    results.forEach((item, index) => { item.hidden = index !== directory.page; });
    status.hidden = !query.length && !searchTerms(input.value).length;
    status.textContent = count === 0 ? "No matching listings." : `Result ${directory.page + 1} of ${count}`;
    navigation.hidden = count <= 1;
    previous.disabled = directory.page === 0;
    next.disabled = directory.page >= count - 1;
  }
}

search.addEventListener("input", () => {
  directories.forEach((directory) => { directory.page = 0; });
  filterListings();
});
for (const directory of directories) {
  directory.input.addEventListener("input", () => {
    directory.page = 0;
    filterListings();
  });
}
search.form.addEventListener("submit", (event) => {
  event.preventDefault();
  filterListings();
});

shareToggle.addEventListener("click", () => materialDialog.showModal());
materialDialog.querySelector(".post-dialog-close").addEventListener("click", () => materialDialog.close());

const groupStatus = document.getElementById("group-status");
document.querySelectorAll("[data-join-group]").forEach((button) => {
  const key = "iskommunity.aralhub.group." + button.dataset.joinGroup;

  function render(joined) {
    button.textContent = joined ? "Leave group" : "Join group";
    button.setAttribute("aria-pressed", String(joined));
  }

  render(false);
  try {
    render(localStorage.getItem(key) === "joined");
  } catch {
    groupStatus.textContent = "Group membership storage is unavailable in this browser.";
  }

  button.addEventListener("click", () => {
    try {
      const joining = localStorage.getItem(key) !== "joined";
      if (joining) {
        localStorage.setItem(key, "joined");
      } else {
        localStorage.removeItem(key);
      }
      render(joining);
      const name = button.closest("article").querySelector("h3").textContent;
      groupStatus.textContent = (joining ? "Joined " : "Left ") + name + " in this browser.";
    } catch {
      groupStatus.textContent = "Your group membership could not be saved.";
    }
  });
});

function openMaterials() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("iskommunity.aralhub", 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore("materials", { autoIncrement: true });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function accessMaterials(mode, action) {
  const database = await openMaterials();
  try {
    return await new Promise((resolve, reject) => {
      const transaction = database.transaction("materials", mode);
      const request = action(transaction.objectStore("materials"));
      transaction.oncomplete = () => resolve(request.result);
      transaction.onabort = () => reject(transaction.error);
    });
  } finally {
    database.close();
  }
}

function addMaterialRow(material) {
  const row = document.createElement("li");
  row.className = "listing";
  row.dataset.searchItem = "";
  const copy = document.createElement("div");
  const author = document.createElement("p");
  author.className = material.author ? "listing-meta account-name" : "listing-meta";
  author.textContent = material.author || "Your material";
  const title = document.createElement("h3");
  title.textContent = material.title;
  const metadata = document.createElement("p");
  metadata.className = "listing-meta";
  metadata.textContent = material.course + " · " + material.file.name;
  copy.append(author, title, metadata);
  if (material.caption) {
    const caption = document.createElement("p");
    caption.className = "post-caption";
    caption.textContent = material.caption;
    copy.append(caption);
  }
  if (["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"].includes(material.file.type)) {
    const preview = document.createElement("img");
    preview.className = "material-preview";
    preview.alt = "Attachment for " + material.title;
    preview.loading = "lazy";
    preview.src = URL.createObjectURL(material.file);
    copy.append(preview);
  }

  const download = document.createElement("button");
  download.type = "button";
  download.className = "hub-button";
  download.textContent = "Download";
  download.setAttribute("aria-label", "Download " + material.title);
  download.addEventListener("click", () => {
    const link = document.createElement("a");
    const url = URL.createObjectURL(material.file);
    link.href = url;
    link.download = material.file.name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  const actions = document.createElement("div");
  actions.className = "listing-actions";
  actions.append(download);
  const shareData = { files: [material.file], title: material.title };
  if (navigator.canShare?.(shareData)) {
    const share = document.createElement("button");
    share.type = "button";
    share.className = "hub-button";
    share.textContent = "Share file";
    share.setAttribute("aria-label", "Share " + material.title);
    share.addEventListener("click", async () => {
      try {
        await navigator.share(shareData);
      } catch (error) {
        if (error.name !== "AbortError") {
          materialsStatus.textContent = "File sharing failed. You can download the file and share it from your device.";
        }
      }
    });
    actions.append(share);
  }
  row.append(copy, actions);
  materialList.prepend(row);
}

async function loadMaterials() {
  submitButton.disabled = true;
  try {
    const materials = await accessMaterials("readonly", (store) => store.getAll());
    materials.forEach(addMaterialRow);
    filterListings();
  } catch {
    materialsStatus.textContent = "Saved materials could not be loaded. You can try adding a file again.";
  } finally {
    submitButton.disabled = false;
  }
}

shareForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const { title, course, caption, file } = shareForm.elements;
  const material = {
    title: title.value.trim(),
    course: course.value.trim(),
    caption: caption.value.trim(),
    author: readLocalProfile().displayName,
    file: file.files[0],
  };
  if (!material.title || !material.course || !material.file) {
    materialFormStatus.textContent = "Enter a title and course, and choose a file.";
    return;
  }

  submitButton.disabled = true;
  try {
    await accessMaterials("readwrite", (store) => store.add(material));
    addMaterialRow(material);
    shareForm.reset();
    materialFormStatus.textContent = "";
    materialDialog.close();
    materialsStatus.textContent = "Material added.";
    filterListings();
  } catch {
    materialFormStatus.textContent = "The file could not be saved. Try again.";
  } finally {
    submitButton.disabled = false;
  }
});

loadMaterials();

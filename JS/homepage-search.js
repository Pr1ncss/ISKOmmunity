(() => {
  const input = document.getElementById("header-search");
  const form = input.form;
  const results = document.createElement("section");
  results.id = "home-search-results";
  results.className = "home-search-results";
  results.setAttribute("aria-label", "Search results");
  const status = document.createElement("p");
  status.id = "home-search-status";
  status.setAttribute("role", "status");
  const list = document.createElement("ul");
  list.id = "home-search-list";
  results.append(status, list);
  results.hidden = true;
  form.append(results);

  const pages = [
    ["Home", "homepage.html", "Community feed", ".feed .post", ".post-header h3", ""],
    ["Aral Hub", "aralhub.html", "Learning materials, study groups, peer tutors, and Saliktroniko", ".hub .listing", "h3", ""],
    ["ISKomunidad", "iskomunidad.html", "Announcements from your joined groups and an organization directory", "[data-org]", "h3", "#org-dialog"],
    ["Ikot Market", "ikotmarket.html", "Marketplace, products, and shopping"],
    ["ISKonektado", "iskonektado.html", "Messages, chat, and conversations", ".conversation", null, ""],
    ["UPdates", "updates.html", "Notifications and activity", ".updates-list > li", "h2", ""],
    ["ISKaganapan", "iskaganapan.html", "Events, calendar, schedule, and to-do list", ".agenda .day li", null, "#events"],
    ["Sentro", "sentro.html", "Your profile and settings", ".settings-group [data-settings], #open-logout", null, "#settings"],
    ["Campus Press", "press.html", "Campus Balita, news, and full articles"]
  ];
  const currentPage = location.pathname.split("/").pop();
  const pageEntries = pages.map(([title, href, description]) => ({ title, href, description, type: "Page" }));
  const newsEntries = campusNews.map((item) => ({
    title: item.title, href: "press.html#" + item.id, description: item.lead, keywords: item.body.join(" "), type: "News"
  }));
  const marketEntries = marketProducts.map((item, index) => ({
    title: item.name, href: "ikotmarket.html#product-" + index, description: item.description, type: "Product"
  }));

  function contentWords(node) {
    const walker = node.ownerDocument.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    const parts = [];
    while (walker.nextNode()) {
      const text = walker.currentNode.textContent.trim();
      if (text) parts.push(text);
    }
    return parts.join(" ").replace(/\s+/g, " ");
  }

  function pageContent(page, source) {
    const [type, route, , selector, titleSelector, fallback] = page;
    if (!selector) return [];
    return [...source.querySelectorAll(selector)].map((node) => {
      const anchor = node.closest("[id]")?.id;
      const href = node.matches(".conversation") ? node.getAttribute("href") : anchor ? "#" + anchor : fallback;
      const title = (titleSelector && node.querySelector(titleSelector) || node).textContent.trim().replace(/\s+/g, " ");
      const description = contentWords(node);
      const organization = node.dataset.org;
      const tutor = node.querySelector('a[href^="iskonektado.html#"]');
      const destination = organization ? route + "?org=" + encodeURIComponent(organization) + "#org-dialog"
        : tutor?.getAttribute("href") || route + (href || "");
      return { title, href: destination, description: description === title ? "" : description.slice(0, 140), keywords: description, type };
    });
  }

  function sellerContent() {
    try {
      const items = JSON.parse(localStorage.getItem("iskommunity.marketListings"));
      if (!Array.isArray(items)) return [];
      return items.filter((item) => !item.sold).map((item) => ({
        title: item.name, href: "ikotmarket.html#listing-" + encodeURIComponent(item.id),
        description: item.description, keywords: item.seller, type: "Product"
      }));
    } catch {
      return [];
    }
  }

  function readSavedRows(database, store) {
    return new Promise((resolve) => {
      if (!window.indexedDB) { resolve([]); return; }
      const request = indexedDB.open(database);
      request.addEventListener("upgradeneeded", () => request.transaction.abort(), { once: true });
      request.addEventListener("error", () => resolve([]), { once: true });
      request.addEventListener("blocked", () => resolve([]), { once: true });
      request.addEventListener("success", () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(store)) {
          db.close();
          resolve([]);
          return;
        }
        const rows = db.transaction(store).objectStore(store).getAll();
        rows.addEventListener("success", () => resolve(rows.result), { once: true });
        rows.addEventListener("error", () => resolve([]), { once: true });
        db.close();
      }, { once: true });
    }).catch(() => []);
  }

  async function loadLocalContent() {
    let textPosts = [];
    try {
      const saved = JSON.parse(localStorage.getItem("iskommunity.personalPosts"));
      if (Array.isArray(saved)) textPosts = saved;
    } catch {
      // Media posts and learning materials can still be indexed.
    }
    const [mediaPosts, materials] = await Promise.all([
      readSavedRows("iskommunity.feed", "posts"),
      readSavedRows("iskommunity.aralhub", "materials")
    ]);
    const entries = [];
    if (currentPage !== "homepage.html") {
      for (const post of [...textPosts, ...mediaPosts]) {
        if (typeof post?.id !== "string") continue;
        const description = post.text || post.repost?.text || "";
        const author = post.author || readLocalProfile(sampleEmail).displayName;
        entries.push({
          title: (document.documentElement.lang === "fil" ? "Post ni " : "Post by ") + author,
          href: "homepage.html#" + encodeURIComponent(post.id),
          description: description.slice(0, 140),
          keywords: [description, ...(post.files || []).map((file) => file.name)].join(" "),
          type: "Feed post"
        });
      }
    }
    if (currentPage !== "aralhub.html") {
      for (const item of materials) {
        if (typeof item?.title !== "string") continue;
        entries.push({
          title: item.title,
          href: "aralhub.html?material=" + encodeURIComponent(item.title) + "#materials",
          description: item.course || "",
          keywords: [item.caption, item.author, item.file?.name].join(" "),
          type: "Aral Hub"
        });
      }
    }
    return entries;
  }

  let remoteIndex;
  function loadOtherPages() {
    remoteIndex ??= Promise.all(pages.filter((page) => page[1] !== currentPage && page[3]).map(async (page) => {
      try {
        const response = await fetch(page[1]);
        if (!response.ok) return [];
        const html = new DOMParser().parseFromString(await response.text(), "text/html");
        return pageContent(page, html);
      } catch {
        return [];
      }
    })).then((entries) => entries.flat());
    return remoteIndex;
  }

  function searchText(entry) {
    return [entry.title, entry.description, entry.keywords, entry.type]
      .flatMap((part) => [part, interfaceText(part)]).join(" ").toLowerCase();
  }

  function render(query, otherPages, localContent) {
    const current = pages.find((page) => page[1] === currentPage);
    const entries = [...pageEntries, ...newsEntries, ...marketEntries, ...sellerContent(), ...otherPages, ...localContent];
    if (current) entries.push(...pageContent(current, document));
    const terms = query.split(/\s+/);
    const matches = entries.filter((entry) => {
      const searchable = searchText(entry);
      return terms.every((term) => searchable.includes(term));
    });
    matches.sort((a, b) => Number(b.title.toLowerCase().includes(query)) - Number(a.title.toLowerCase().includes(query)));
    status.textContent = matches.length
      ? matches.length + (document.documentElement.lang === "fil" ? " na resulta" : matches.length === 1 ? " result" : " results")
      : "No matches. Try a name, topic, or page.";
    list.replaceChildren();
    for (const match of matches.slice(0, 30)) {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = match.href;
      const title = document.createElement("strong");
      title.textContent = match.title;
      const type = document.createElement("span");
      type.className = "search-result-type";
      type.textContent = match.type;
      link.append(title, type);
      if (match.description) {
        const description = document.createElement("small");
        description.textContent = match.description;
        link.append(description);
      }
      link.addEventListener("click", () => {
        results.hidden = true;
      });
      item.append(link);
      list.append(item);
    }
  }

  let revision = 0;
  async function search(focusResult = false) {
    const query = input.value.trim().toLowerCase();
    const request = ++revision;
    results.hidden = !query;
    if (!query) return;
    status.textContent = "Searching…";
    list.replaceChildren();
    const [otherPages, localContent] = await Promise.all([loadOtherPages(), loadLocalContent()]);
    if (request !== revision || results.hidden) return;
    render(query, otherPages, localContent);
    if (focusResult) list.querySelector("a")?.focus();
  }

  input.addEventListener("input", () => search());
  input.addEventListener("focus", () => { if (results.hidden) search(); });
  document.addEventListener("interface-language-change", () => { if (!results.hidden) search(); });
  form.addEventListener("submit", (event) => { event.preventDefault(); search(true); });
  form.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || results.hidden) return;
    event.preventDefault();
    input.focus();
    results.hidden = true;
  });
  form.addEventListener("focusout", (event) => {
    if (!form.contains(event.relatedTarget)) results.hidden = true;
  });
})();

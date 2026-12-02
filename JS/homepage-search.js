const searchInput = document.getElementById("header-search");
const searchResults = document.getElementById("home-search-results");
const searchStatus = document.getElementById("home-search-status");
const searchList = document.getElementById("home-search-list");

const searchablePages = [
  ["Home", "homepage.html", "Community feed"],
  ["Aral Hub", "aralhub.html", "Learning materials, study groups, peer tutors, and Saliktroniko"],
  ["ISKomunidad", "iskomunidad.html", "Announcements from your joined groups and an organization directory"],
  ["Ikot Market", "ikotmarket.html", "Marketplace, products, and shopping"],
  ["ISKonektado", "iskonektado.html", "Messages, chat, and conversations"],
  ["UPdates", "updates.html", "Notifications and activity"],
  ["ISKaganapan", "iskaganapan.html", "Events, calendar, schedule, and to-do list"],
  ["Sentro", "sentro.html", "Your profile and settings"],
  ["Campus Press", "press.html", "Campus Balita, news, and full articles"],
].map(([title, href, description]) => ({ title, href, description, type: "Page" }));

const searchableNews = campusNews.map((article) => ({
  title: article.title,
  href: "press.html#" + article.id,
  description: article.lead,
  keywords: article.body.join(" "),
  type: "News",
}));

function renderSearch() {
  const query = searchInput.value.trim().toLowerCase();
  searchList.replaceChildren();
  searchResults.hidden = !query;
  if (!query) {
    searchStatus.textContent = "";
    return;
  }

  const posts = [...document.querySelectorAll(".feed > .post")].map((post) => {
    const author = post.querySelector(".post-header h3").textContent;
    const content = post.querySelector(".post-copy, .repost-card p")?.textContent.trim() || "";
    const filenames = [...post.querySelectorAll(".media-download")].map((link) => link.textContent);
    const imageDescriptions = [...post.querySelectorAll(".gallery img")].map((image) => image.alt);
    return {
      title: (document.documentElement.lang === "fil" ? "Post ni " : "Post by ") + author,
      href: "#" + post.id,
      description: content || (filenames.length ? "Photos or videos: " + filenames.join(", ") : ""),
      keywords: [...filenames, ...imageDescriptions].join(" "),
      type: "Feed post",
      post,
    };
  });

  const terms = query.split(/\s+/);
  const matches = [...searchablePages, ...searchableNews, ...posts].filter((entry) => {
    const text = [entry.title, entry.description, entry.keywords, entry.type]
      .flatMap((value) => [value, interfaceText(value)]).join(" ").toLowerCase();
    return terms.every((term) => text.includes(term));
  });
  matches.sort((a, b) => Number(b.title.toLowerCase().includes(query)) - Number(a.title.toLowerCase().includes(query)));
  searchStatus.textContent = matches.length
    ? matches.length + (document.documentElement.lang === "fil" ? " na resulta" : matches.length === 1 ? " result" : " results")
    : "No matches. Try a name, topic, or page.";

  for (const result of matches) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = result.href;
    link.append(
      createTextElement("strong", result.title),
      createTextElement("span", result.type, "search-result-type"),
      createTextElement("small", result.description.slice(0, 140) + (result.description.length > 140 ? "…" : ""))
    );
    if (result.post) {
      link.addEventListener("click", () => {
        result.post.tabIndex = -1;
        result.post.focus({ preventScroll: true });
        result.post.scrollIntoView({ block: "center" });
        searchResults.hidden = true;
      });
    }
    item.append(link);
    searchList.append(item);
  }
}

searchInput.addEventListener("input", renderSearch);
document.addEventListener("interface-language-change", renderSearch);
searchInput.addEventListener("focus", renderSearch);
searchInput.addEventListener("click", () => {
  if (searchResults.hidden) renderSearch();
});
searchInput.form.addEventListener("submit", (event) => {
  event.preventDefault();
  renderSearch();
  searchList.querySelector("a")?.focus();
});
searchInput.form.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || searchResults.hidden) return;
  event.preventDefault();
  if (document.activeElement !== searchInput) searchInput.focus();
  searchResults.hidden = true;
});
searchInput.form.addEventListener("focusout", (event) => {
  if (!searchInput.form.contains(event.relatedTarget)) searchResults.hidden = true;
});

const articles = document.getElementById("articles");
const articleIndex = document.getElementById("article-index");
const search = document.getElementById("section-search");
const empty = document.getElementById("article-empty");

function renderArticles() {
  const query = search.value.trim().toLowerCase();
  articles.replaceChildren();
  articleIndex.replaceChildren();
  for (const entry of campusNews) {
    if (![entry.title, entry.lead, ...entry.body].join(" ").toLowerCase().includes(query)) continue;
    const article = document.createElement("article");
    article.id = entry.id;
    article.className = "press-article";
    article.tabIndex = -1;
    article.append(
      createTextElement("h2", entry.title),
      createTextElement("p", "Campus Media Team", "byline"),
      createTextElement("p", entry.lead, "lead")
    );
    if (entry.image) {
      const figure = document.createElement("figure");
      figure.className = "press-photo";
      const image = document.createElement("img");
      image.src = entry.image;
      image.alt = entry.alt;
      image.loading = entry === campusNews[0] ? "eager" : "lazy";
      figure.append(image);
      if (entry.photoCredit) {
        const { author, source, license, licenseUrl } = entry.photoCredit;
        const caption = createTextElement("figcaption", "Reference photo by ");
        const credit = createTextElement("a", author);
        credit.href = source;
        const terms = createTextElement("a", license);
        terms.href = licenseUrl;
        caption.append(credit, " · ", terms, " · Cropped for display");
        figure.append(caption);
      }
      article.append(figure);
    }
    for (const paragraph of entry.body) article.append(createTextElement("p", paragraph));
    const link = createTextElement("a", entry.title);
    link.href = "#" + encodeURIComponent(entry.id);
    articles.append(article);
    articleIndex.append(link);
  }
  empty.hidden = articles.childElementCount > 0;
}

function revealArticle() {
  const id = location.hash.slice(1);
  if (!id) return;
  const article = document.getElementById(id);
  if (article && articles.contains(article)) {
    article.scrollIntoView();
    article.focus({ preventScroll: true });
  }
}

search.addEventListener("input", renderArticles);
search.form.addEventListener("submit", (event) => {
  event.preventDefault();
  renderArticles();
});
renderArticles();
window.addEventListener("hashchange", revealArticle);
revealArticle();

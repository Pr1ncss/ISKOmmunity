const search = document.getElementById("header-search");
const updates = [...document.querySelectorAll(".updates-list > li")];
const empty = document.querySelector(".updates-empty");

function filterUpdates() {
  const query = search.value.trim().toLowerCase();
  for (const update of updates) {
    update.hidden = !update.textContent.toLowerCase().includes(query);
  }
  empty.hidden = updates.some((update) => !update.hidden);
}

search.addEventListener("input", filterUpdates);
search.form.addEventListener("submit", (event) => {
  event.preventDefault();
  filterUpdates();
});

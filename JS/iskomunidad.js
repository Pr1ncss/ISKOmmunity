const directory = document.getElementById("org-dialog");
const category = document.getElementById("group-category");
const groupSearch = document.getElementById("group-search");
const headerSearch = document.getElementById("header-search");
const discoverySearch = document.getElementById("discovery-search");
const directoryStatus = document.getElementById("directory-status");
const applicationStatus = document.getElementById("application-status");
const groupFilter = document.getElementById("announcement-group");
const announcementsFeed = document.getElementById("announcement-posts");
const joinedList = document.getElementById("joined-list");

const groups = new Map([...directory.querySelectorAll("[data-org]")].map((card) => [
  card.dataset.org,
  {
    card,
    name: card.querySelector("h3").textContent,
    shortName: memberOrganizations[card.dataset.org] || card.querySelector("h3").textContent,
    searchable: card.textContent.toLowerCase(),
  },
]));

const membership = readOrganizationMembership(groups.keys());

const announcements = [
  { org: "sparcs", title: "Python Workshop", body: "Bring a laptop and your UP Mail account. We’ll build a small Python project together, and beginners are welcome.", label: "Workshop · October 14, 2026", href: "iskaganapan.html#python-workshop", link: "View event" },
  { org: "koro", title: "Open rehearsal for the campus showcase", body: "Members can bring their sheet music and a pencil to the next choir rehearsal.", label: "Rehearsal" },
  { org: "sparcs", title: "Peer code review circle", body: "Bring a small program or a bug you’re working on. We’ll pair up to review code and talk through possible fixes.", label: "Member activity" },
  { org: "koro", title: "Song suggestions for the next set", body: "Bring a choral piece you would like the group to try at the next rehearsal.", label: "Repertoire planning" },
];

function element(tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

function renderAnnouncements() {
  const selected = groupFilter.value;
  const posts = announcements.filter(({ org }) =>
    membership[org] === "joined" && (selected === "all" || org === selected)
  );
  announcementsFeed.replaceChildren();
  for (const post of posts) {
    const card = element("article", "", "announcement-post");
    const author = element("header", "", "announcement-author");
    const icon = document.createElement("img");
    icon.src = "homepage_assets/icon-groups.png";
    icon.alt = "";
    author.append(icon, element("strong", groups.get(post.org).shortName));
    card.append(author, element("p", post.label + " · Sample announcement", "announcement-meta"),
      element("h3", post.title), element("p", post.body));
    if (post.href) {
      const link = element("a", post.link, "community-button secondary");
      link.href = post.href;
      card.append(link);
    }
    announcementsFeed.append(card);
  }
  if (!posts.length) {
    announcementsFeed.append(element("p",
      selected === "all" ? "Announcements from your joined groups will appear here." : "This group has no announcements yet.",
      "announcement-post"));
  }
  announcementsFeed.scrollTop = 0;
}

function renderMembership() {
  const selection = groupFilter.value;
  joinedList.replaceChildren();
  groupFilter.replaceChildren(new Option("All joined groups", "all"));
  for (const [id, { shortName }] of groups) {
    if (membership[id] !== "joined") continue;
    groupFilter.add(new Option(shortName, id));
    const row = document.createElement("li");
    const button = element("button", shortName, "joined-group");
    button.type = "button";
    button.dataset.orgFilter = id;
    row.append(button);
    joinedList.append(row);
  }
  groupFilter.value = membership[selection] === "joined" ? selection : "all";
  renderSelection();
}

function renderSelection() {
  for (const button of joinedList.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(groupFilter.value === button.dataset.orgFilter));
  }
  renderAnnouncements();
}

function updateDirectory() {
  const terms = groupSearch.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  for (const { card, searchable } of groups.values()) {
    const matchesCategory = [card.dataset.group, card.dataset.alsoGroup].includes(category.value);
    card.hidden = (category.value !== "all" && !matchesCategory) ||
      !terms.every((term) => searchable.includes(term));
  }
  directoryStatus.hidden = [...groups.values()].some(({ card }) => !card.hidden);
}

function openDirectory(query) {
  category.value = "all";
  groupSearch.value = query;
  applicationStatus.textContent = "";
  updateDirectory();
  if (!directory.open) directory.showModal();
}

for (const [id, { card, name }] of groups) {
  const action = element("button", "", "community-button group-action");
  action.type = "button";
  function updateAction() {
    action.textContent = {
      joined: "Leave organization",
      pending: "Cancel application",
      left: "Rejoin organization"
    }[membership[id]] || "Apply to join";
    action.setAttribute("aria-label", action.textContent + " · " + name);
  }
  updateAction();
  card.append(action);
  action.addEventListener("click", () => {
    const previous = membership[id];
    if (previous === "pending") delete membership[id];
    else membership[id] = { joined: "left", left: "joined" }[previous] || "pending";
    const change = {
      joined: "Left " + name,
      pending: "Cancelled the application for " + name,
      left: "Rejoined " + name
    }[previous] || "Recorded an application for " + name;
    try {
      localStorage.setItem(organizationMembershipKey, JSON.stringify(membership));
      applicationStatus.textContent = change + " in this browser.";
    } catch {
      applicationStatus.textContent = change + " for this session.";
    }
    updateAction();
    renderMembership();
  });
}

joinedList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-org-filter]");
  if (button) {
    groupFilter.value = groupFilter.value === button.dataset.orgFilter ? "all" : button.dataset.orgFilter;
    renderSelection();
  }
});
groupFilter.addEventListener("change", renderSelection);
groupSearch.addEventListener("input", updateDirectory);
category.addEventListener("change", updateDirectory);
document.getElementById("browse-groups").addEventListener("click", () => openDirectory(""));
document.getElementById("org-discovery").addEventListener("submit", (event) => {
  event.preventDefault();
  openDirectory(discoverySearch.value);
});
headerSearch.form.addEventListener("submit", (event) => {
  event.preventDefault();
  openDirectory(headerSearch.value);
});

renderMembership();
if (location.hash === "#org-dialog") openDirectory("");

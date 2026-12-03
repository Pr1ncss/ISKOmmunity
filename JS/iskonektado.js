const conversations = [...document.querySelectorAll(".conversation")];
const contactSearches = [document.getElementById("contact-search"), document.getElementById("header-search")];
const contactSearchStatus = document.getElementById("conversation-search-status");
function filterConversations(value) {
  const query = value.trim().toLowerCase().replace(/^@/, "");
  const matches = [];
  for (const link of conversations) {
    const name = link.getAttribute("aria-label").toLowerCase();
    const username = link.hash.slice(1).toLowerCase();
    const matchesQuery = name.includes(query) || username.includes(query);
    link.parentElement.hidden = !matchesQuery;
    if (matchesQuery) matches.push(link);
  }
  contactSearchStatus.hidden = matches.length > 0;
  if (!query) return;
  return matches.find((link) => link.hash.slice(1).toLowerCase() === query) || matches[0];
}
for (const field of contactSearches) {
  field.addEventListener("input", () => {
    for (const other of contactSearches) {
      if (other !== field) other.value = field.value;
    }
    filterConversations(field.value);
  });
  field.form.addEventListener("submit", (event) => {
    event.preventDefault();
    const match = filterConversations(field.value);
    if (match) {
      match.click();
      heading.focus();
    }
  });
}
const chat = document.querySelector(".chat-shell");
const heading = document.querySelector(".chat-header h2");
const messages = document.querySelector(".messages");
const examples = [...messages.children];
const sampleThreads = {
  george63: ["Want to review binary conversions before CMSC 3?", "Yes, let’s try a few practice problems before class.", "I’ll bring the worksheet from Aral Hub."],
  lewis44: ["How did you get the answer to the coin toss question?", "I worked out the chance of getting no heads first, then subtracted it from one.", "That makes sense. Thanks!"],
  lando1: ["I made a short worksheet on dilution if you want to practice.", "Could we start with the molarity example?", "Sure. Bring your calculator and we can work through it together."],
  charles16: ["Our physics group is starting with velocity graphs this week.", "Can I bring the problem about average acceleration?", "Please do. We can compare two ways to solve it."],
  max3: ["Do you have a good way to remember what each organelle does?", "I drew a cell and labeled each part with one sentence about its job.", "I’ll try that with the cell structure reviewer."],
  oscar81: ["Could you take a look at my research outline?", "Sure. Send your research question and the headings you have so far.", "I’ll send those after I finish the first draft."],
  isack6: ["Did you figure out why that Python loop skips the last item?", "Yes, the stop value in range is excluded.", "Got it. I’ll update my practice notes."],
  liam30: ["Are you heading to the SPARCS workshop?", "Yes. I’m bringing my laptop and charger.", "I’ll meet you before the workshop starts."],
  pierre10: ["I found the reading through Saliktroniko.", "Thanks! Which search terms did you use?", "I searched for the article title and the first author’s surname."],
  arvid41: ["Can we trade feedback on our presentation slides?", "Yes. I’d especially like feedback on the opening slide.", "I’ll check that first and send you a few notes."],
  franco43: ["Do you know where the campus photo walk starts?", "Let’s meet by the main gate and walk over together.", "Sounds good. I’ll bring my camera."],
  ollie87: ["I’m making a study schedule for the week. Want to review together?", "Yes. I can do a short session after my last class.", "Great. Let’s pick two topics to cover."],
  gabriel5: ["Are you still looking for a calculator for the review session?", "I found one on Ikot Market. Thanks for checking!", "Nice. Remember to bring it to practice."],
  nico27: ["I’m putting together a list of volunteers for the campus cleanup.", "I can help with sign-in at the start.", "Thanks! I’ll add your name to the sign-in team."],
  carlos55: ["The group project draft is ready for feedback.", "I’ll check the introduction and references.", "Perfect. I’ll review the figures while you do that."],
  alex23: ["I missed the last rehearsal. What should I practice?", "Start with the first two songs and mark any difficult passages.", "Thanks. I’ll bring my notes to the next rehearsal."],
};
const composer = document.querySelector(".composer");
const input = composer.elements.message;
const draftBox = document.getElementById("chat-share-draft");
const draftPreview = document.getElementById("chat-share-preview");
const params = new URLSearchParams(location.hash.slice(1));
const sourceId = params.get("post");
let draft = /^[a-z0-9-]{1,100}$/i.test(sourceId || "") ? {
  sourceId,
  author: (params.get("author") || "Community member").slice(0, 80),
  text: (params.get("preview") || "View the shared post.").slice(0, 180),
} : null;

const storageKey = "iskommunity.localConversations";
let log = {};
try {
  log = JSON.parse(localStorage.getItem(storageKey)) || {};
} catch {
  // Keep the current session usable when storage is unavailable.
}

let current = conversations.find((link) => link.hash.slice(1) === (params.get("contact") || location.hash.slice(1))) || conversations[0];

function updateAddress() {
  let hash = current.hash;
  if (draft) hash = "#" + new URLSearchParams({
    contact: current.hash.slice(1),
    post: draft.sourceId,
    author: draft.author,
    preview: draft.text,
  });
  if (location.hash !== hash) {
    try {
      history.replaceState(null, "", hash);
    } catch {
      location.hash = hash;
    }
  }
}

function renderSampleMessage(text, index) {
  const incoming = index % 2 === 0;
  const row = document.createElement("div");
  row.className = "message-row " + (incoming ? "incoming" : "outgoing");
  const avatar = document.createElement("img");
  avatar.src = "homepage_assets/icon-account.png";
  avatar.alt = "";
  const message = document.createElement("p");
  message.className = "message";
  message.textContent = text;
  row.append(...(incoming ? [avatar, message] : [message, avatar]));
  return row;
}

function renderChat() {
  const name = current.getAttribute("aria-label");
  const contact = current.hash.slice(1);
  chat.setAttribute("aria-label", "Chat with " + name);
  heading.textContent = name;
  input.setAttribute("aria-label", "Message " + name);
  for (const link of conversations) {
    if (link === current) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  }
  const blocked = blockedMessagingUsers().includes(contact);
  composer.hidden = blocked;
  if (blocked) {
    const status = document.createElement("p");
    status.textContent = "This conversation is blocked. Manage blocked users in Sentro Settings.";
    messages.replaceChildren(status);
    return;
  }

  const history = Array.isArray(log[contact]) ? log[contact] : [];
  const sample = contact === "kimi12" ? examples : (sampleThreads[contact] || []).map(renderSampleMessage);
  messages.replaceChildren(...sample);
  for (const entry of history) {
    const row = document.createElement("div");
    row.className = "message-row outgoing";
    const bubble = document.createElement("div");
    bubble.className = "message sent-message";
    if (entry.author) {
      const author = document.createElement("strong");
      author.textContent = entry.author;
      bubble.append(author);
    }
    if (entry.text) {
      const text = document.createElement("p");
      text.textContent = entry.text;
      bubble.append(text);
    }
    if (entry.post && /^[a-z0-9-]{1,100}$/i.test(entry.post.sourceId)) {
      const link = document.createElement("a");
      link.className = "shared-chat-post";
      link.href = "homepage.html#" + entry.post.sourceId;
      const author = document.createElement("strong");
      author.textContent = "Post by " + entry.post.author;
      const preview = document.createElement("span");
      preview.textContent = entry.post.text;
      link.append(author, preview);
      bubble.append(link);
    }
    row.append(bubble);
    messages.append(row);
  }
  draftBox.hidden = !draft;
  draftPreview.textContent = draft ? "Send " + draft.author + "’s post to " + name + " · " + draft.text : "";
  messages.scrollTop = history.length ? messages.scrollHeight : 0;
}

for (const link of conversations) {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    current = link;
    updateAddress();
    renderChat();
  });
}
document.getElementById("discard-share").addEventListener("click", () => {
  draft = null;
  updateAddress();
  renderChat();
  input.focus();
});
function recordMessage(text, post = null) {
  const contact = current.hash.slice(1);
  if (blockedMessagingUsers().includes(contact)) return;
  const history = Array.isArray(log[contact]) ? log[contact] : [];
  log[contact] = [...history, { text, post, author: readLocalProfile().displayName }];
  try {
    localStorage.setItem(storageKey, JSON.stringify(log));
  } catch {
    // Keep sent messages visible in this session.
  }
  renderChat();
}

composer.addEventListener("submit", (event) => {
  event.preventDefault();
  if (blockedMessagingUsers().includes(current.hash.slice(1))) return;
  const text = input.value.trim();
  if (!text && !draft) return;
  const post = draft;
  draft = null;
  input.value = "";
  updateAddress();
  recordMessage(text, post);
  input.focus();
});

composer.querySelector(".like-tool").addEventListener("click", () => recordMessage("👍"));

window.addEventListener("storage", (event) => {
  if (event.key === sitePreferencesKey || event.key === null) renderChat();
});

renderChat();

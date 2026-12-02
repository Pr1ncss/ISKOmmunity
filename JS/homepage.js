const previews = document.getElementById("news-previews");
for (const article of campusNews.slice(0, 2)) {
  const link = document.createElement("a");
  link.className = "news-item";
  link.href = "press.html#" + encodeURIComponent(article.id);
  if (article.image) {
    const image = document.createElement("img");
    image.src = article.image;
    image.alt = article.alt;
    link.append(image);
  }
  const copy = document.createElement("div");
  copy.className = "news-copy";
  copy.append(createTextElement("h3", article.title), createTextElement("p", article.lead));
  link.append(copy);
  previews.append(link);
}

const feedKey = "iskommunity.homeInteractions";
let displayName = "Elliot56";
try {
  const storedName = JSON.parse(localStorage.getItem("iskommunity.profile"))?.displayName;
  if (typeof storedName === "string" && storedName.trim()) displayName = storedName.trim();
} catch {
  // Use the sample profile name when storage is unavailable.
}
const interactions = new Map();
try {
  const stored = JSON.parse(localStorage.getItem(feedKey));
  if (stored && typeof stored === "object") {
    for (const [id, state] of Object.entries(stored)) {
      if (Array.isArray(state?.comments)) interactions.set(id, state);
    }
  }
} catch {
  // The feed remains interactive for the current page when storage is unavailable.
}

function saveInteractions() {
  try {
    localStorage.setItem(feedKey, JSON.stringify(Object.fromEntries(interactions)));
  } catch {
    // Keep changes in memory.
  }
}

const starterComments = {
  "campus-walk": [
    { author: "Bea17", text: "Try the benches past the garden. There’s good shade in the afternoon.", replies: [] },
    { author: "Rafael18", text: "Could you include directions from the main gate? That would help visitors, too.", replies: [] },
  ],
  "python-study": [
    { author: "Kenji24", text: "I can bring my practice questions on nested loops.", replies: [] },
  ],
};

function commentForm(placeholder, buttonLabel, onSubmit) {
  const form = document.createElement("form");
  form.className = "comment-form";
  const input = document.createElement("input");
  input.type = "text";
  input.className = "comment-box";
  input.placeholder = placeholder;
  input.setAttribute("aria-label", placeholder);
  input.required = true;
  input.maxLength = 500;
  const button = createTextElement("button", buttonLabel);
  form.append(input, button);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    input.value = "";
    onSubmit({ author: displayName, text, replies: [] });
  });
  return { form, input };
}

function wirePost(post, sharedPost) {
  const stats = post.querySelector(".stats");
  const state = interactions.get(post.id) || { liked: false, comments: starterComments[post.id] || [] };
  interactions.set(post.id, state);

  const like = iconAction("Like post", likeIcon);
  const likeCount = createTextElement("span", "");
  like.append(likeCount);
  function updateLike() {
    like.setAttribute("aria-pressed", String(Boolean(state.liked)));
    like.classList.toggle("is-liked", Boolean(state.liked));
    likeCount.textContent = Number(stats.dataset.likes) + Number(Boolean(state.liked));
    like.setAttribute("aria-label", "Like post, " + likeCount.textContent + " likes");
  }
  like.addEventListener("click", () => {
    state.liked = !state.liked;
    updateLike();
    saveInteractions();
  });
  updateLike();

  const thread = document.createElement("details");
  thread.className = "comment-thread";
  const summary = createTextElement("summary", "", "feed-action");
  const comments = document.createElement("ul");
  comments.className = "comment-list";
  comments.setAttribute("aria-label", "Comments");
  thread.append(summary, comments);

  function updateCount() {
    const count = state.comments.reduce((total, comment) => total + 1 + (comment.replies?.length || 0), 0);
    summary.textContent = count === 1 ? "1 comment" : count + " comments";
  }

  function createComment(comment, canReply) {
    const row = document.createElement("li");
    const bubble = document.createElement("div");
    bubble.className = "comment-bubble";
    bubble.append(createTextElement("strong", comment.author), createTextElement("p", comment.text));
    const actions = document.createElement("div");
    actions.className = "comment-actions";
    const react = createTextElement("button", "", "comment-action");
    react.type = "button";
    const renderReaction = () => {
      react.textContent = comment.liked ? "Liked · 1" : "Like";
      react.setAttribute("aria-pressed", String(Boolean(comment.liked)));
    };
    renderReaction();
    react.addEventListener("click", () => {
      comment.liked = !comment.liked;
      renderReaction();
      saveInteractions();
    });
    actions.append(react);
    row.append(bubble, actions);
    if (canReply) {
      const button = createTextElement("button", "Reply", "comment-action");
      button.type = "button";
      button.setAttribute("aria-expanded", "false");
      actions.append(button);
      const replies = document.createElement("ul");
      replies.className = "comment-list replies";
      comment.replies ??= [];
      for (const reply of comment.replies) replies.append(createComment(reply, false));
      const { form, input } = commentForm("Write a reply to " + comment.author, "Reply", (reply) => {
        comment.replies.push(reply);
        replies.append(createComment(reply, false));
        updateCount();
        saveInteractions();
        form.hidden = true;
        button.setAttribute("aria-expanded", "false");
        button.focus();
      });
      form.hidden = true;
      button.addEventListener("click", () => {
        form.hidden = !form.hidden;
        button.setAttribute("aria-expanded", String(!form.hidden));
        if (!form.hidden) input.focus();
      });
      row.append(form, replies);
    }
    return row;
  }

  for (const comment of state.comments) comments.append(createComment(comment, true));
  const { form, input } = commentForm("Write a comment", "Post", (comment) => {
    state.comments.push(comment);
    comments.append(createComment(comment, true));
    updateCount();
    saveInteractions();
  });
  thread.append(form);
  updateCount();

  const open = createTextElement("button", "Write a comment", "feed-action");
  open.type = "button";
  open.addEventListener("click", () => {
    thread.open = true;
    input.focus();
  });
  stats.append(like, open, sharePostButton(post, sharedPost));
  post.append(thread);
}

const likeIcon = '<path d="M7 10v10H4V10h3Zm0 10h10.2a2 2 0 0 0 1.95-1.55l1.5-6A2 2 0 0 0 18.7 10H14l.7-3.1A2.4 2.4 0 0 0 12.4 4L8 10H7"/>';
const shareIcon = '<circle cx="18" cy="5" r="2"/><circle cx="6" cy="12" r="2"/><circle cx="18" cy="19" r="2"/><path d="m8 11 8-5m-8 7 8 5"/>';

function iconAction(label, icon) {
  const button = createTextElement("button", "", "icon-button");
  button.type = "button";
  button.setAttribute("aria-label", label);
  button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + icon + '</svg>';
  return button;
}

const composer = document.getElementById("post-composer");
const composerDialog = document.getElementById("post-composer-dialog");
const composerLauncher = document.getElementById("home-post-launcher");
const feedPostStatus = document.getElementById("feed-post-status");
document.getElementById("open-post-composer").addEventListener("click", () => composerDialog.showModal());
composerDialog.querySelector(".post-dialog-close").addEventListener("click", () => composerDialog.close());
const postInput = composer.elements.post;
const postStatus = document.getElementById("post-status");
const mediaInput = document.getElementById("post-media-input");
const attachButton = document.getElementById("attach-media");
const attachmentGrid = document.getElementById("post-attachments");
const publishButton = composer.querySelector(".publish-post");
const attachments = [];

function showPostStatus(message) {
  const status = composerDialog.open ? postStatus : feedPostStatus;
  status.hidden = !message;
  status.textContent = message;
}

const shareDialog = document.getElementById("share-dialog");
const sharePreview = document.getElementById("share-preview");
const shareChat = document.getElementById("share-chat");
let currentShare;

function sharePostButton(post, sharedPost) {
  const button = iconAction("Share post", shareIcon);
  button.append(createTextElement("span", "Share"));
  button.addEventListener("click", () => {
    currentShare = sharedPost || {
      sourceId: post.id,
      author: post.querySelector(".post-header h3").textContent,
      text: post.querySelector(".post-copy")?.textContent.trim() || "Photo or video post",
    };
    sharePreview.textContent = currentShare.author + ": " + currentShare.text.slice(0, 180);
    const draft = new URLSearchParams({
      post: currentShare.sourceId,
      author: currentShare.author,
      preview: currentShare.text.slice(0, 180),
    });
    shareChat.href = "iskonektado.html#" + draft;
    shareDialog.showModal();
  });
  return button;
}

const postsKey = "iskommunity.personalPosts";
let personalPosts = [];
try {
  const stored = JSON.parse(localStorage.getItem(postsKey));
  if (Array.isArray(stored)) {
    personalPosts = stored.filter((post) =>
      typeof post?.id === "string" && post.id.startsWith("my-post-") && typeof post.text === "string"
    );
  }
} catch {
  // The composer still works for the current page.
}

function mediaTile(file, url) {
  const tile = document.createElement("figure");
  const isVideo = file.type.startsWith("video/");
  const media = document.createElement(isVideo ? "video" : "img");
  if (isVideo) {
    media.controls = true;
    media.playsInline = true;
    media.preload = "metadata";
    media.setAttribute("aria-label", file.name);
  } else {
    media.alt = file.name;
  }
  const download = createTextElement("a", file.name, "media-download");
  download.href = url;
  download.download = file.name;
  download.title = "Download " + file.name;
  media.addEventListener("error", () => {
    media.hidden = true;
    tile.prepend(createTextElement("p", "Preview unavailable."));
  }, { once: true });
  media.src = url;
  tile.append(media, download);
  return tile;
}

function renderAttachments() {
  attachmentGrid.replaceChildren();
  attachmentGrid.hidden = attachments.length === 0;
  for (const attachment of attachments) {
    const tile = mediaTile(attachment.file, attachment.url);
    const remove = createTextElement("button", "Remove", "feed-action");
    remove.type = "button";
    remove.disabled = publishButton.disabled;
    remove.setAttribute("aria-label", "Remove " + attachment.file.name);
    remove.addEventListener("click", () => {
      attachments.splice(attachments.indexOf(attachment), 1);
      URL.revokeObjectURL(attachment.url);
      renderAttachments();
      attachButton.focus();
    });
    tile.append(remove);
    attachmentGrid.append(tile);
  }
}

function renderPersonalPost({ id, text, files = [], repost }, after) {
  const post = document.createElement("article");
  post.className = "post text-post personal-post";
  post.id = id;
  const header = createTextElement("header", "", "post-header");
  const avatar = document.createElement("img");
  avatar.className = "avatar";
  avatar.src = "homepage_assets/icon-account.png";
  avatar.alt = "";
  header.append(avatar, createTextElement("h3", displayName));
  const stats = createTextElement("div", "", "stats");
  stats.dataset.likes = "0";
  post.append(header);
  if (text) post.append(createTextElement("p", text, "post-copy"));
  if (files.length) {
    const gallery = document.createElement("div");
    gallery.className = "post-media-grid";
    gallery.setAttribute("aria-label", "Post attachments");
    for (const file of files) gallery.append(mediaTile(file, URL.createObjectURL(file)));
    post.append(gallery);
  }
  if (repost) {
    const original = createTextElement("blockquote", "", "repost-card");
    original.append(createTextElement("strong", repost.author));
    original.append(createTextElement("p", repost.text));
    const gallery = document.getElementById(repost.sourceId)?.querySelector(".gallery, .post-media-grid");
    if (gallery) original.append(gallery.cloneNode(true));
    const link = createTextElement("a", "View original post");
    link.href = "#" + repost.sourceId;
    original.append(link);
    post.append(original);
  }
  post.append(stats);
  after.after(post);
  wirePost(post, repost);
  return post;
}

for (const post of document.querySelectorAll(".post")) wirePost(post);

let mediaDatabase;
function openMediaDatabase() {
  mediaDatabase ??= new Promise((resolve, reject) => {
    const request = indexedDB.open("iskommunity.feed", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("posts", { keyPath: "id" });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(new Error("The media database is busy."));
  });
  return mediaDatabase;
}

async function mediaPostTransaction(mode, operation) {
  const db = await openMediaDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction("posts", mode);
    const request = operation(transaction.objectStore("posts"));
    transaction.oncomplete = () => resolve(request.result);
    transaction.onabort = () => reject(transaction.error);
  });
}

const initialPosts = mediaPostTransaction("readonly", (store) => store.getAll())
  .catch(() => [])
  .then((mediaPosts) => {
    const posts = [...personalPosts, ...mediaPosts].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    for (const post of posts.reverse()) renderPersonalPost(post, composerLauncher);
    const linkedPost = document.getElementById(location.hash.slice(1));
    if (linkedPost?.classList.contains("post")) linkedPost.scrollIntoView({ block: "center" });
  });

function saveTextPost(post) {
  personalPosts.unshift(post);
  try {
    localStorage.setItem(postsKey, JSON.stringify(personalPosts));
    return true;
  } catch {
    return false;
  }
}

document.getElementById("share-repost").addEventListener("click", async () => {
  const repost = currentShare;
  if (!repost) return;
  currentShare = undefined;
  shareDialog.close();
  await initialPosts;
  const post = { id: "my-post-" + crypto.randomUUID(), text: "", repost, createdAt: Date.now() };
  const saved = saveTextPost(post);
  const card = renderPersonalPost(post, composerLauncher);
  showPostStatus(saved ? "Reposted to your feed." : "Reposted for this session.");
  card.scrollIntoView({ block: "nearest" });
});

attachButton.addEventListener("click", () => mediaInput.click());
mediaInput.addEventListener("change", () => {
  const files = [...mediaInput.files];
  const supported = files.filter((file) => file.size && /^(image|video)\//.test(file.type));
  for (const file of supported) attachments.push({ file, url: URL.createObjectURL(file) });
  mediaInput.value = "";
  renderAttachments();
  showPostStatus(supported.length === files.length ? "" : "Some files were skipped. Choose a photo or video.");
});

composer.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (publishButton.disabled) return;
  const text = postInput.value.trim();
  const files = attachments.map(({ file }) => file);
  if (!text && !files.length) {
    showPostStatus("Write something or attach a photo or video.");
    postInput.focus();
    return;
  }
  const post = { id: "my-post-" + crypto.randomUUID(), text, files, createdAt: Date.now() };
  publishButton.disabled = attachButton.disabled = true;
  postInput.readOnly = true;
  renderAttachments();
  showPostStatus(files.length ? "Saving attachments…" : "");
  try {
    await initialPosts;
    if (files.length) {
      try {
        await mediaPostTransaction("readwrite", (store) => store.add(post));
      } catch {
        showPostStatus("Your attachments couldn’t be saved in this browser. Your draft is still here.");
        return;
      }
    }
    const saved = files.length || saveTextPost(post);
    renderPersonalPost(post, composerLauncher);
    for (const attachment of attachments) URL.revokeObjectURL(attachment.url);
    attachments.length = 0;
    composer.reset();
    postStatus.textContent = "";
    postStatus.hidden = true;
    composerDialog.close();
    showPostStatus(saved ? "Your post was added to the feed." : "Your text post was added for this session.");
  } finally {
    publishButton.disabled = attachButton.disabled = false;
    postInput.readOnly = false;
    renderAttachments();
    postInput.focus();
  }
});
postInput.addEventListener("input", () => showPostStatus(""));

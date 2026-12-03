(() => {
  const topics = [
    ["Account and preferences", [
      ["How do I create an account?", "Select Sign-Up on the Log-in page. After registering, log in with the email and password you chose. Use the same browser and site address."],
      ["Can I manage my account?", "You can register and log in on this browser. Password recovery and two-factor authentication require a connected account service."],
      ["How do I change my nickname or bio?", "In Sentro, select Edit profile and save your changes. Your new nickname appears on future posts and activity."],
      ["How do I change the language or theme?", "Open Settings in Sentro. Use Theme to switch between Light and Dark, or Language Selection to choose English or Filipino."],
      ["Can I turn off animations?", "In Sentro, open Accessibility Options and turn on Reduce interface motion. The site also respects your device's reduced-motion setting."],
      ["Where are my changes saved?", "Profile edits and planner entries are saved in this browser. You can export saved browser settings from Data & Storage before clearing site data."],
      ["How do I log out?", "In Sentro, find Log out under Account in Settings. Choose Log out in the confirmation dialog, or Cancel to stay signed in."]
    ]],
    ["Search and community", [
      ["How do I search the site?", "Use Search in the header to find pages, campus news, events, products, and conversations."],
      ["How do I post a photo or video?", "On the homepage, select What's on your mind? Open the attachment picker, choose your files, and select Post."],
      ["How do I find a conversation?", "In ISKonektado, type part of a name or username into Search by name. Select a match or press Enter to open the best match."],
      ["How do I block or unblock someone?", "In Sentro, open Block or Report Users. Enter their messaging username and choose Block user. Select Unblock beside their name to restore the conversation."],
      ["How do I find a student organization?", "In ISKomunidad, select Browse all groups and search by name or interest. You can also filter by category and choose Apply to join on an organization card."],
      ["How do I see which UPdates are unread?", "Open Notification Settings in Sentro and turn on the unread indicator. Visiting UPdates clears the indicator."]
    ]],
    ["Ikot Market", [
      ["How do I sell an item?", "In Ikot Market, select Sell an item. Enter a name, price, condition, and description. After publishing, manage it under Your listings."],
      ["How do I edit or relist an item?", "Find the item under Your listings. Select Edit to change its details, Mark as sold to close the listing, or Relist item to make it available again."],
      ["How do I order only some items?", "Open Cart, select the items you want, then choose Place order. Unselected items stay in your cart. Orders are recorded in this browser."],
      ["Where can I see my orders and saved items?", "Open Cart and expand Order history to review orders. Choose Saved to see bookmarked products. Placing an order leaves your bookmarks in place."],
      ["Will my order reach the seller?", "Your order is recorded in this browser. Sending orders to sellers and collecting payments require a connected service."]
    ]],
    ["Study and planning", [
      ["How do I share a learning material?", "In Aral Hub, select Share a learning material. Enter a title and course, attach your file, and select Post material."],
      ["How do I find a study group or tutor?", "Use the search field in the study group or peer tutor section in Aral Hub. Select Join group on a group card or use the message link beside a tutor's name."],
      ["How do I add a class or task?", "In ISKaganapan, select Add class to enter a class name, date, and times. Under To-do list, type a task and select Add task."],
      ["What date does the calendar show?", "The calendar in ISKaganapan highlights today's date in Philippine time. The event agenda and your class schedule are shown separately."]
    ]]
  ];

  function element(tag, text) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    return node;
  }

  const launcher = element("button");
  launcher.type = "button";
  launcher.className = "isko-help-launcher";
  launcher.setAttribute("aria-label", "Open Help Center");
  launcher.setAttribute("aria-haspopup", "dialog");
  launcher.setAttribute("aria-controls", "help-dialog");
  launcher.setAttribute("aria-expanded", "false");
  const portrait = element("canvas");
  portrait.width = 640;
  portrait.height = 560;
  portrait.setAttribute("aria-hidden", "true");
  launcher.append(portrait, element("span", "Help"));

  const dialog = element("dialog");
  dialog.id = "help-dialog";
  dialog.className = "post-dialog isko-help-dialog";
  dialog.setAttribute("aria-labelledby", "help-title");
  const header = element("div");
  header.className = "isko-help-header";
  const title = element("h2", "Help Center & FAQs");
  title.id = "help-title";
  const closeForm = element("form");
  closeForm.method = "dialog";
  const close = element("button", "Close");
  close.type = "submit";
  close.autofocus = true;
  closeForm.append(close);
  header.append(title, closeForm);
  dialog.append(header);
  for (const [topic, questions] of topics) {
    const group = element("section");
    group.className = "isko-help-topic";
    group.append(element("h3", topic));
    for (const [question, answer] of questions) {
      const row = element("details");
      row.append(element("summary", question), element("p", answer));
      group.append(row);
    }
    dialog.append(group);
  }
  document.body.append(launcher, dialog);

  const settingsHelp = document.getElementById("open-help");
  const triggers = [launcher, settingsHelp].filter(Boolean);
  let opener;
  for (const button of triggers) {
    button.setAttribute("aria-haspopup", "dialog");
    button.setAttribute("aria-controls", dialog.id);
    button.setAttribute("aria-expanded", "false");
    button.addEventListener("click", () => {
      opener = button;
      triggers.forEach((trigger) => trigger.setAttribute("aria-expanded", "true"));
      dialog.showModal();
    });
  }
  dialog.addEventListener("close", () => {
    triggers.forEach((trigger) => trigger.setAttribute("aria-expanded", "false"));
    opener?.focus();
  });

  const context = portrait.getContext("2d");
  if (!context) return;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let frame;
  let hovered = false;
  let focused = false;
  let greeting = false;
  drawWelcomeIsko(context, 0, false);

  function updatePortrait() {
    const active = hovered || focused;
    if (active === greeting) return;
    greeting = active;
    cancelAnimationFrame(frame);
    drawWelcomeIsko(context, 0, active);
    if (!active || reduceMotion.matches || readSitePreferences().reduceMotion) return;
    const start = performance.now();
    function wave(now) {
      const elapsed = now - start;
      drawWelcomeIsko(context, elapsed, true);
      if (elapsed < 1300) frame = requestAnimationFrame(wave);
    }
    frame = requestAnimationFrame(wave);
  }

  launcher.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "touch") return;
    hovered = true;
    updatePortrait();
  });
  launcher.addEventListener("pointerleave", () => {
    hovered = false;
    updatePortrait();
  });
  launcher.addEventListener("focus", () => {
    focused = launcher.matches(":focus-visible");
    updatePortrait();
  });
  launcher.addEventListener("blur", () => {
    focused = false;
    updatePortrait();
  });
})();

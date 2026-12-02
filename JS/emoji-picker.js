const emojiChoices = [
  ["😊", "Smiling face"], ["😂", "Laughing face"], ["❤️", "Red heart"],
  ["👍", "Thumbs up"], ["🙌", "Raised hands"], ["🎉", "Party popper"],
  ["👋", "Waving hand"], ["🔥", "Fire"], ["✨", "Sparkles"],
  ["💯", "Hundred points"], ["📚", "Books"], ["📝", "Memo"],
  ["💡", "Light bulb"], ["💻", "Laptop"], ["📌", "Pushpin"],
  ["✅", "Check mark"], ["💪", "Flexed biceps"], ["🙏", "Folded hands"],
];

document.querySelectorAll("[data-emoji-field]").forEach((toggle, index) => {
  const form = toggle.form;
  const field = form.elements.namedItem(toggle.dataset.emojiField);
  const picker = document.createElement("div");
  picker.className = "emoji-picker";
  picker.id = "emoji-picker-" + index;
  picker.setAttribute("role", "group");
  picker.setAttribute("aria-label", "Choose an emoji");
  picker.hidden = true;
  toggle.setAttribute("aria-controls", picker.id);
  toggle.setAttribute("aria-expanded", "false");
  if (toggle.parentElement === form) form.append(picker);
  else toggle.parentElement.after(picker);

  function closePicker() {
    picker.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
  }

  for (const [emoji, name] of emojiChoices) {
    const option = document.createElement("button");
    option.type = "button";
    option.textContent = emoji;
    option.setAttribute("aria-label", name);
    option.addEventListener("click", () => {
      const start = field.selectionStart;
      const end = field.selectionEnd;
      const fits = field.maxLength < 0 || field.value.length - (end - start) + emoji.length <= field.maxLength;
      if (!field.readOnly && !field.disabled && fits) {
        field.setRangeText(emoji, start, end, "end");
        field.dispatchEvent(new Event("input", { bubbles: true }));
      }
      closePicker();
      field.focus();
    });
    picker.append(option);
  }

  toggle.addEventListener("click", () => {
    if (!picker.hidden) {
      closePicker();
      return;
    }
    picker.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
    picker.firstElementChild.focus();
  });
  form.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !picker.hidden) {
      event.preventDefault();
      closePicker();
      toggle.focus();
    }
  });
  form.addEventListener("reset", closePicker);
  form.addEventListener("submit", closePicker);
  form.closest("dialog")?.addEventListener("close", closePicker);
});

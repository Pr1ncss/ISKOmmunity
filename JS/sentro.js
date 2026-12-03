const search = document.getElementById("section-search");
const settingsTitle = document.getElementById("settings-title");
const groups = [...document.querySelectorAll(".settings-group")];
const empty = document.getElementById("settings-empty");
const profileName = document.getElementById("profile-name");
const profileBio = document.getElementById("profile-bio");
const profileDialog = document.getElementById("profile-dialog");
const profileForm = document.getElementById("profile-form");
const nameInput = profileForm.elements.namedItem("displayName");
const bioInput = profileForm.elements.namedItem("bio");
const feedback = document.getElementById("profile-feedback");
const saveError = document.getElementById("profile-save-error");
const profileKey = localProfileKey();
const settingsDialog = document.getElementById("settings-dialog");
const settingTitle = document.getElementById("setting-title");
const settingContent = document.getElementById("setting-content");
const settingStatus = document.getElementById("setting-status");
const profileDetails = document.querySelector(".profile-details");
const profileOrganizations = document.getElementById("profile-organizations");
const logoutDialog = document.getElementById("logout-dialog");

document.getElementById("open-logout").addEventListener("click", () => {
  logoutDialog.returnValue = "";
  logoutDialog.showModal();
});
logoutDialog.addEventListener("close", () => {
  if (logoutDialog.returnValue !== "logout") return;
  sessionStorage.removeItem(activeAccountKey);
  sessionStorage.removeItem(registeredEmailKey);
  sessionStorage.removeItem("iskommunity.loginTransition");
  window.location.replace("lisupage.html");
});

function renderProfileOrganizations() {
  const membership = readOrganizationMembership();
  const names = Object.keys(memberOrganizations)
    .filter((id) => membership[id] === "joined")
    .map((id) => memberOrganizations[id]);
  profileOrganizations.textContent = names.join(", ") || "No organizations listed.";
}
renderProfileOrganizations();

function applyProfilePrivacy() {
  const hidden = readSitePreferences().hideProfileDetails;
  profileBio.hidden = hidden || !profileBio.textContent;
  profileDetails.hidden = hidden;
}

function renderProfile({ displayName, bio }) {
  profileName.textContent = displayName;
  profileBio.textContent = bio;
  applyProfilePrivacy();
}

const initialProfile = readLocalProfile();
renderProfile(initialProfile);
if (readActiveAccountEmail() !== sampleEmail) {
  const education = document.getElementById("profile-education");
  education.textContent = initialProfile.education || "";
  education.hidden = !initialProfile.education;
}
window.addEventListener("storage", (event) => {
  if (event.key === sitePreferencesKey || event.key === null) applyProfilePrivacy();
  if (event.key === organizationMembershipKey || event.key === null) renderProfileOrganizations();
});

document.getElementById("edit-profile").addEventListener("click", () => {
  nameInput.value = profileName.textContent;
  bioInput.value = profileBio.textContent;
  nameInput.setCustomValidity("");
  feedback.textContent = "";
  saveError.textContent = "";
  profileDialog.showModal();
});
document.getElementById("cancel-profile").addEventListener("click", () => profileDialog.close());
document.getElementById("open-help").addEventListener("click", () => {
  document.getElementById("help-dialog").showModal();
});

function changePreferences(changes, message = "Preference saved.") {
  try {
    saveSitePreferences(changes);
  } catch {
    settingStatus.textContent = "Couldn't save. Check whether browser storage is enabled.";
    return false;
  }
  applyProfilePrivacy();
  settingStatus.textContent = message;
  return true;
}

function renderBlockedUsers() {
  const list = settingContent.querySelector("#blocked-users");
  list.replaceChildren();
  for (const username of blockedMessagingUsers()) {
    const row = document.createElement("li");
    const unblock = document.createElement("button");
    unblock.type = "button";
    unblock.textContent = "Unblock";
    unblock.setAttribute("aria-label", "Unblock " + username);
    unblock.addEventListener("click", () => {
      const names = blockedMessagingUsers().filter((name) => name !== username);
      if (changePreferences({ blockedUsers: names }, "User unblocked.")) {
        renderBlockedUsers();
        settingContent.querySelector('[name="username"]').focus();
      }
    });
    row.append(username, unblock);
    list.append(row);
  }
}

function downloadBrowserData() {
  const data = {};
  try {
    for (let index = 0; index < localStorage.length; index += 1) {
      const key = localStorage.key(index);
      if (key?.startsWith("iskommunity.") && !key.startsWith("iskommunity.account.")) {
        data[key] = localStorage.getItem(key);
      }
    }
  } catch {
    settingStatus.textContent = "Browser data is currently unavailable.";
    return;
  }
  const file = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = "iskommunity-browser-data.json";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

for (const button of document.querySelectorAll("[data-settings]")) {
  button.addEventListener("click", () => {
    const template = document.getElementById("setting-" + button.dataset.settings);
    settingTitle.textContent = interfaceSource(button);
    settingStatus.textContent = "";
    settingContent.replaceChildren(template.content.cloneNode(true));
    for (const field of settingContent.querySelectorAll("[data-preference]")) {
      const key = field.dataset.preference;
      const property = field.type === "checkbox" ? "checked" : "value";
      field[property] = readSitePreferences()[key];
      field.addEventListener("change", () => {
        if (!changePreferences({ [key]: field[property] })) field[property] = readSitePreferences()[key];
      });
    }
    const blockForm = settingContent.querySelector("#block-form");
    if (blockForm) {
      renderBlockedUsers();
      blockForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const username = blockForm.elements.namedItem("username").value.trim().toLowerCase();
        if (!username) return;
        const names = blockedMessagingUsers();
        if (names.includes(username)) {
          settingStatus.textContent = "This user is already blocked.";
          return;
        }
        if (changePreferences({ blockedUsers: [...names, username] }, "User blocked.")) {
          blockForm.reset();
          renderBlockedUsers();
        }
      });
    }
    settingContent.querySelector("#export-settings")?.addEventListener("click", downloadBrowserData);
    settingsDialog.showModal();
  });
}

nameInput.addEventListener("input", () => nameInput.setCustomValidity(""));
profileForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const displayName = nameInput.value.trim();
  if (!displayName) {
    nameInput.setCustomValidity(interfaceText("Enter a display name."));
    nameInput.reportValidity();
    return;
  }
  const profile = { displayName, bio: bioInput.value.trim() };
  try {
    localStorage.setItem(profileKey, JSON.stringify(profile));
  } catch {
    saveError.textContent = "Couldn't save your profile. Check whether browser storage is enabled and try again.";
    return;
  }
  renderProfile(profile);
  applyProfileLabel();
  profileDialog.close();
  feedback.textContent = "Profile saved.";
});

function filterSettings() {
  const query = search.value.trim().toLowerCase();
  for (const group of groups) {
    const groupMatches = group.querySelector("h3").textContent.toLowerCase().includes(query);
    const items = [...group.querySelectorAll("li")];
    for (const item of items) {
      const label = item.querySelector("button, a");
      const searchable = [item.textContent, interfaceSource(label), item.dataset.search].join(" ").toLowerCase();
      item.hidden = !groupMatches && !searchable.includes(query);
    }
    group.hidden = items.every((item) => item.hidden);
  }
  empty.hidden = groups.some((group) => !group.hidden);
}

search.addEventListener("input", filterSettings);
search.form.addEventListener("submit", (event) => {
  event.preventDefault();
  filterSettings();
  settingsTitle.focus();
});

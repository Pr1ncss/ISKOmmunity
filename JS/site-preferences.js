const sitePreferencesKey = "iskommunity.preferences";
const sitePreferencesDefaults = {
  theme: "light",
  language: "en",
  updateIndicator: true,
  updatesRead: false,
  hideProfileDetails: false,
  reduceMotion: false,
  clearFocus: false,
  blockedUsers: []
};

function readSitePreferences() {
  try {
    const preferences = { ...sitePreferencesDefaults, ...JSON.parse(localStorage.getItem(sitePreferencesKey)) };
    preferences.theme = preferences.theme === "dark" ? "dark" : "light";
    preferences.language = preferences.language === "fil" ? "fil" : "en";
    return preferences;
  } catch {
    return { ...sitePreferencesDefaults };
  }
}

function saveSitePreferences(changes) {
  localStorage.setItem(sitePreferencesKey, JSON.stringify({ ...readSitePreferences(), ...changes }));
  applySitePreferences();
}

function applySitePreferences() {
  const preferences = readSitePreferences();
  const root = document.documentElement;
  root.classList.toggle("dark-theme", preferences.theme === "dark");
  root.classList.toggle("reduce-motion", preferences.reduceMotion === true);
  root.classList.toggle("clear-focus", preferences.clearFocus === true);
  const updatesLink = document.querySelector('.site-navigation a[href="updates.html"]');
  if (updatesLink) {
    const unread = preferences.updateIndicator === true && !preferences.updatesRead;
    updatesLink.classList.toggle("has-unread-updates", unread);
    updatesLink.setAttribute("aria-label", unread ? "UPdates, unread items" : "UPdates");
  }
  setInterfaceLanguage(preferences.language);
}

function applyProfileLabel() {
  const link = document.querySelector('.site-navigation a[href="sentro.html"]');
  if (link && readActiveAccountEmail() !== sampleEmail) {
    const name = readLocalProfile().displayName;
    const label = interfaceText('Your profile') + ': ' + name;
    link.title = label;
    link.setAttribute('aria-label', label);
  }
}

function blockedMessagingUsers() {
  const { blockedUsers } = readSitePreferences();
  return Array.isArray(blockedUsers) ? blockedUsers : [];
}

if (document.querySelector('.site-navigation a[href="updates.html"][aria-current="page"]')) {
  try {
    saveSitePreferences({ updatesRead: true });
  } catch {
    // Opening UPdates remains available without storage.
  }
}
applySitePreferences();
applyProfileLabel();
const accountOnPageLoad = readActiveAccountEmail();
window.addEventListener("pageshow", (event) => {
  if (event.persisted && readActiveAccountEmail() !== accountOnPageLoad) location.reload();
});
document.addEventListener("interface-language-change", applyProfileLabel);
window.addEventListener("storage", (event) => {
  if (event.key === sitePreferencesKey || event.key === null) applySitePreferences();
  if (event.key === localProfileKey() || event.key === null) applyProfileLabel();
});

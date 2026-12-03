const filipinoLabels = new Map(Object.entries({
  "Home": "Pangunahin",
  "Messages": "Mga mensahe",
  "Message": "Mensahe",
  "UPdates, unread items": "UPdates, may hindi pa nababasa",
  "Events": "Mga kaganapan",
  "Your profile": "Iyong profile",
  "Main navigation": "Pangunahing menu",
  "Skip to content": "Dumiretso sa pangunahing nilalaman",
  "ISKOmmunity home page": "Pangunahing pahina ng ISKOmmunity",
  "Search results": "Mga resulta ng paghahanap",
  "Campus updates": "Mga abiso sa kampus",
  "Community feed": "Feed ng komunidad",
  "Attachment previews": "Mga preview ng kalakip na file",
  "Search": "Maghanap",
  "Search the website": "Maghanap sa buong site",
  "Searching…": "Naghahanap…",
  "Product": "Produkto",
  "Today": "Ngayon",
  "Log out": "Mag-log out",
  "Log out?": "Mag-log out?",
  "Are you sure you want to log out?": "Sigurado ka bang gusto mong mag-log out?",
  "Buy now": "Bilhin ngayon",
  "Place order": "Ilagay ang order",
  "Order total": "Kabuuang halaga",
  "Order history": "Kasaysayan ng mga order",
  "Select the items you want to order. Orders are recorded in this browser.": "Piliin ang mga item na gusto mong i-order. Naka-save sa browser na ito ang mga order.",
  "Review this item before placing your order. Orders are recorded in this browser.": "Suriin ang item bago mag-order. Naka-save sa browser na ito ang mga order.",
  "The order could not be saved. Your cart is unchanged.": "Hindi na-save ang order. Walang nabago sa cart mo.",
  "Order placed. Your saved items are still available.": "Naitala na ang order. Nasa listahan pa rin ang mga na-save mong item.",
  "Workshop · December 14, 2026 · Sample announcement": "Workshop · Disyembre 14, 2026 · Halimbawang anunsyo",
  "Search posts, news, and pages": "Maghanap ng mga post, balita, at pahina",
  "Search Aral Hub": "Maghanap sa Aral Hub",
  "Search materials, groups, and tutors": "Maghanap ng materyales, grupo, at tutor",
  "Search organizations and clubs": "Maghanap ng mga organisasyon at samahan",
  "Search conversations": "Maghanap ng mga usapan",
  "Search conversations by name": "Maghanap ng usapan ayon sa pangalan",
  "Find a conversation": "Humanap ng usapan",
  "Search by name": "Maghanap ayon sa pangalan",
  "Search names or usernames": "Maghanap ng pangalan o username",
  "No matching names.": "Walang tumutugmang pangalan.",
  "Search events": "Maghanap ng mga kaganapan",
  "Search campus events": "Maghanap ng mga kaganapan sa kampus",
  "Search Ikot Market": "Maghanap sa Ikot Market",
  "Search products": "Maghanap ng mga produkto",
  "Search campus articles": "Maghanap ng mga artikulo sa kampus",
  "Find a profile setting": "Maghanap ng setting ng profile",
  "Find a setting": "Maghanap ng setting",
  "Settings": "Mga setting",
  "Profile": "Profile",
  "Edit profile": "I-edit ang profile",
  "Account": "Account",
  "Change Password": "Palitan ang password",
  "Two-factor Authentication": "Pagpapatunay gamit ang dalawang salik",
  "Linked Accounts": "Mga naka-link na account",
  "Preferences": "Mga kagustuhan",
  "Theme": "Tema",
  "Color mode": "Anyo ng site",
  "Light": "Maliwanag",
  "Dark": "Madilim",
  "Language Selection": "Pagpili ng wika",
  "Interface language": "Wika ng site",
  "Notification Settings": "Mga setting ng abiso",
  "Show an indicator for unread UPdates": "Ipakita kung may hindi pa nababasa sa UPdates",
  "View UPdates": "Tingnan ang UPdates",
  "Community": "Komunidad",
  "Manage Organization Membership": "Pamahalaan ang mga sinalihang organisasyon",
  "Privacy Controls": "Mga setting ng privacy",
  "Hide my bio and profile details on Sentro in this browser": "Itago ang bio at mga detalye ng profile ko sa Sentro sa browser na ito",
  "Block or Report Users": "I-block o iulat ang mga user",
  "Messaging username": "Username sa mga mensahe",
  "Block user": "I-block ang user",
  "Unblock": "I-unblock",
  "User blocked.": "Na-block ang user.",
  "User unblocked.": "Na-unblock ang user.",
  "This user is already blocked.": "Naka-block na ang user na ito.",
  "System & Support": "Sistema at suporta",
  "Data & Storage": "Datos at imbakan",
  "Download browser data": "I-download ang datos sa browser",
  "Accessibility Options": "Mga opsyon sa accessibility",
  "Reduce interface motion": "Bawasan ang galaw ng interface",
  "Strengthen keyboard focus outlines": "Linawin ang guhit sa kontrol na tinutukan gamit ang keyboard",
  "Help Center & FAQs": "Tulong at mga madalas na tanong",
  "Contact Admin": "Makipag-ugnayan sa admin",
  "Display name": "Pangalan sa profile",
  "Bio": "Tungkol sa iyo",
  "Save profile": "I-save ang profile",
  "Profile saved.": "Na-save ang profile.",
  "Preference saved.": "Na-save ang kagustuhan.",
  "Couldn't save. Check whether browser storage is enabled.": "Hindi na-save. Tiyaking naka-enable ang imbakan ng browser.",
  "Couldn't save your profile. Check whether browser storage is enabled and try again.": "Hindi na-save ang profile. Tiyaking naka-enable ang imbakan ng browser at subukang muli.",
  "Enter a display name.": "Maglagay ng pangalan para sa profile.",
  "Enter a username.": "Maglagay ng username.",
  "No settings match your search.": "Walang setting na tumutugma sa hinahanap mo.",
  "Where are my changes saved?": "Saan naka-save ang mga pagbabago ko?",
  "Can I manage my account?": "Maaari ko bang pamahalaan ang account ko?",
  "Profile edits and planner entries are saved in this browser. You can export saved browser settings from Data & Storage before clearing site data.": "Naka-save sa browser na ito ang mga pagbabago sa profile at plano. Maaari mong i-download ang mga naka-save na setting sa Datos at imbakan bago burahin ang datos ng site.",
  "You can register and log in on this browser. Password recovery and two-factor authentication require a connected account service.": "Maaari kang magparehistro at mag-log in sa browser na ito. Kailangan ng nakakonektang serbisyo ng account para sa pagbawi ng password at pagpapatunay gamit ang dalawang salik.",
  "Password changes require a connected account service.": "Kailangan ng nakakonektang serbisyo ng account para makapagpalit ng password.",
  "Two-factor authentication requires a connected account service.": "Kailangan ng nakakonektang serbisyo ng account para sa pagpapatunay sa dalawang hakbang.",
  "Linking another account requires a connected account service.": "Kailangan ng nakakonektang serbisyo ng account para makapag-ugnay ng isa pang account.",
  "Blocking hides the conversation and disables messaging with that username in this browser. Report submission requires a moderation service.": "Itinatago ng pagharang ang usapan at pinipigilan ang pagpapadala ng mensahe sa username na iyon sa browser na ito. Kailangan ng serbisyong tatanggap ng mga ulat para makapag-ulat.",
  "An administrator contact is unavailable. Visit Help Center & FAQs for help with profile edits and browser storage.": "Walang nakalistang contact ng admin. Tingnan ang Tulong at mga madalas itanong para sa profile at imbakan ng browser.",
  "Download preferences and activity saved in browser storage as a JSON file. Uploaded files are excluded.": "I-download bilang JSON file ang mga kagustuhan at aktibidad na naka-save sa browser. Hindi kasama ang mga in-upload na file.",
  "Browser data is currently unavailable.": "Kasalukuyang hindi makuha ang datos sa browser.",
  "Organizations": "Mga organisasyon",
  "Links": "Mga link",
  "Tags": "Mga tag",
  "No organizations listed.": "Walang nakalistang organisasyon.",
  "No links added.": "Walang idinagdag na link.",
  "No tags added.": "Walang idinagdag na tag.",
  "Close": "Isara",
  "Cancel": "Kanselahin",
  "Save": "I-save",
  "Remove": "Alisin",
  "Today’s Ganap": "Mga ganap ngayon",
  "Open schedule": "Buksan ang iskedyul",
  "Campus Balita": "Balita sa kampus",
  "What’s on your mind?": "Ano ang nasa isip mo?",
  "Create post": "Gumawa ng post",
  "Write something...": "Magsulat ng post...",
  "Write a post": "Sumulat ng post",
  "Post": "I-post",
  "Share post": "Ibahagi ang post",
  "Repost to feed": "I-post muli sa feed",
  "Share to chat": "Ibahagi sa usapan",
  "Send to chat": "Ipadala sa usapan",
  "Like post": "I-like ang post",
  "Comment": "Magkomento",
  "Reply": "Sumagot",
  "Write a comment": "Sumulat ng komento",
  "Reposted to your feed.": "Naibahagi muli sa feed mo.",
  "Reposted for this session.": "Naibahagi muli sa kasalukuyang sesyon.",
  "Some files were skipped. Choose a photo or video.": "May mga file na nilaktawan. Pumili ng larawan o video.",
  "Your post was added to the feed.": "Naidagdag ang post mo sa feed.",
  "Your text post was added for this session.": "Naidagdag ang post mong teksto sa kasalukuyang sesyon.",
  "Share a learning material": "Magbahagi ng materyal sa pag-aaral",
  "Learning materials": "Mga materyal sa pag-aaral",
  "Show all materials": "Ipakita ang lahat ng materyal",
  "Title": "Pamagat",
  "Course": "Kurso",
  "Caption (optional)": "Caption (opsyonal)",
  "Attachment": "Kalakip na file",
  "Post material": "I-post ang materyal",
  "Download": "I-download",
  "Share file": "Ibahagi ang file",
  "Your material": "Materyal mo",
  "Group membership storage is unavailable in this browser.": "Hindi maaaring i-save sa browser na ito ang mga grupong sinalihan mo.",
  "Your group membership could not be saved.": "Hindi na-save ang pagbabago sa mga sinalihan mong grupo.",
  "File sharing failed. You can download the file and share it from your device.": "Hindi naibahagi ang file. Maaari mo itong i-download at ibahagi mula sa device mo.",
  "Saved materials could not be loaded. You can try adding a file again.": "Hindi nabuksan ang mga naka-save na materyal. Subukan muling magdagdag ng file.",
  "What are these notes about?": "Tungkol saan ang mga talang ito?",
  "Posted learning materials": "Mga nai-post na materyal sa pag-aaral",
  "Subject, topic, or tutor name": "Asignatura, paksa, o pangalan ng tutor",
  "No matching listings.": "Walang tumutugmang resulta.",
  "No materials, study groups, or tutors match your search.": "Walang materyal, grupo, o tutor na tumutugma sa hinahanap mo.",
  "Enter a title and course, and choose a file.": "Maglagay ng pamagat at kurso, at pumili ng file.",
  "Material added.": "Naidagdag ang materyal.",
  "The file could not be saved. Try again.": "Hindi na-save ang file. Subukang muli.",
  "Available study groups": "Mga grupong puwedeng salihan",
  "Search study groups": "Maghanap ng mga grupo sa pag-aaral",
  "Subject, topic, or group name": "Asignatura, paksa, o pangalan ng grupo",
  "Join group": "Sumali sa grupo",
  "Leave group": "Umalis sa grupo",
  "Available peer tutors": "Mga kapwa mag-aaral na nagtuturo",
  "Search peer tutors": "Maghanap ng mga tutor",
  "Your groups": "Mga grupo mo",
  "Filter by group type": "Salain ayon sa uri ng grupo",
  "Find organizations": "Maghanap ng mga organisasyon",
  "Find an organization or club": "Maghanap ng organisasyon o samahan",
  "Name or interest": "Pangalan o interes",
  "Browse all groups": "Tingnan ang lahat ng grupo",
  "Announcements": "Mga anunsyo",
  "Show": "Ipakita",
  "All joined groups": "Lahat ng sinalihang grupo",
  "Organizations and clubs": "Mga organisasyon at samahan",
  "Search by name or interest": "Maghanap ayon sa pangalan o interes",
  "All groups": "Lahat ng grupo",
  "Academic and course-based": "Akademiko at ayon sa kurso",
  "Science and professional development": "Agham at propesyonal na pag-unlad",
  "Student governance and leadership": "Pamamahala at pamumuno ng mga mag-aaral",
  "Performing arts, media, and culture": "Sining ng pagtatanghal, media, at kultura",
  "Technology and innovation": "Teknolohiya at inobasyon",
  "Advocacy, service, and politics": "Adbokasiya, serbisyo, at politika",
  "Religious organizations": "Mga organisasyong panrelihiyon",
  "Sports": "Palakasan",
  "Apply to join": "Mag-aplay para sumali",
  "Cancel application": "Kanselahin ang aplikasyon",
  "Leave organization": "Umalis sa organisasyon",
  "Rejoin organization": "Sumaling muli sa organisasyon",
  "No groups match your search.": "Walang grupong tumutugma sa hinahanap mo.",
  "Announcements from your joined groups will appear here.": "Dito lalabas ang mga anunsyo ng mga grupong sinalihan mo.",
  "This group has no announcements yet.": "Wala pang anunsyo ang grupong ito.",
  "Send": "Ipadala",
  "Send a like": "Magpadala ng thumbs-up",
  "Remove post": "Alisin ang post",
  "Message history": "Kasaysayan ng mga mensahe",
  "Recent conversations": "Mga kamakailang usapan",
  "Messages are saved in this browser.": "Naka-save ang mga mensahe sa browser na ito.",
  "This conversation is blocked. Manage blocked users in Sentro Settings.": "Naka-block ang usapang ito. Pamahalaan ang mga naka-block na user sa mga setting ng Sentro.",
  "No matching conversations.": "Walang tumutugmang usapan.",
  "Upcoming events": "Mga nalalapit na kaganapan",
  "To-do list": "Listahan ng mga gagawin",
  "Add task": "Magdagdag ng gawain",
  "Add a task": "Magdagdag ng gawain",
  "New task": "Bagong gawain",
  "Task name": "Pangalan ng gawain",
  "Mark task complete": "Markahang tapos ang gawain",
  "Remove task": "Alisin ang gawain",
  "Class Schedule": "Iskedyul ng klase",
  "Add class": "Magdagdag ng klase",
  "Scheduled classes": "Mga nakaiskedyul na klase",
  "Class": "Klase",
  "Class name": "Pangalan ng klase",
  "Date": "Petsa",
  "Starts": "Simula",
  "Ends": "Pagtatapos",
  "Remove class": "Alisin ang klase",
  "Calendar month": "Buwan sa kalendaryo",
  "Calendar year": "Taon sa kalendaryo",
  "Calendar dates": "Mga petsa sa kalendaryo",
  "Previous month": "Nakaraang buwan",
  "Next month": "Susunod na buwan",
  "No events match your search.": "Walang kaganapang tumutugma sa hinahanap mo.",
  "♡ Saved": "♡ Mga na-save",
  "Cart": "Cart",
  "Featured products": "Mga tampok na produkto",
  "More products": "Iba pang produkto",
  "Sell an item": "Magbenta ng item",
  "Your listings": "Mga item na ibinebenta mo",
  "Listings are saved in this browser.": "Naka-save sa browser na ito ang mga item na inilista mo.",
  "Item name": "Pangalan ng item",
  "Price (₱)": "Presyo (₱)",
  "Condition": "Kondisyon",
  "New": "Bago",
  "Like new": "Parang bago",
  "Used": "Nagamit na",
  "Description": "Paglalarawan",
  "Photo (optional, up to 1 MB)": "Larawan (opsyonal, hanggang 1 MB)",
  "Remove current photo": "Alisin ang kasalukuyang larawan",
  "Publish listing": "Ilista ang item",
  "Edit listing": "I-edit ang listahan",
  "Save listing": "I-save ang item",
  "Edit": "I-edit",
  "Mark as sold": "Markahang nabenta",
  "Sold": "Nabenta na",
  "Relist item": "Ibalik sa bentahan",
  "Remove this listing?": "Alisin ang item na ito sa listahan?",
  "Listing published.": "Nailista na ang item.",
  "Listing saved.": "Na-save ang item.",
  "Listings updated.": "Na-update ang mga nakalistang item.",
  "Your listings could not be loaded.": "Hindi nabuksan ang mga inilista mong item.",
  "Enter an item name.": "Maglagay ng pangalan ng item.",
  "Enter a description.": "Maglagay ng paglalarawan.",
  "Choose a JPEG, PNG, or WebP photo up to 1 MB.": "Pumili ng larawang JPEG, PNG, o WebP na hanggang 1 MB.",
  "This photo could not be opened. Choose another photo.": "Hindi mabuksan ang larawan. Pumili ng ibang larawan.",
  "Couldn't save your listing. Try a smaller photo or check browser storage.": "Hindi na-save ang item. Gumamit ng mas maliit na larawan o suriin ang imbakan ng browser.",
  "Couldn't save your listing. Check whether browser storage is available.": "Hindi na-save ang item. Tiyaking maaaring mag-save sa browser.",
  "Product photo credits": "Mga pinagkunan ng larawan ng produkto",
  "Your cart": "Ang iyong cart",
  "Your cart is empty.": "Walang laman ang iyong cart.",
  "You haven't saved any products yet.": "Wala ka pang nase-save na produkto.",
  "No products match your search.": "Walang produktong tumutugma sa hinahanap mo.",
  "Campus Press": "Pahayagan ng kampus",
  "Article headlines": "Mga pamagat ng artikulo",
  "Full articles": "Mga buong artikulo",
  "Profile details": "Mga detalye ng profile",
  "Open ISKOmmunity": "Buksan ang ISKOmmunity",
  "Welcome to ISKOmmunity!": "Maligayang pagdating sa ISKOmmunity!",
  "Account registration is currently unavailable.": "Hindi pa maaaring magparehistro ng account.",
  "Sign-Up": "Magparehistro",
  "Log in": "Mag-log in",
  "Log-in": "Mag-log in",
  "Sample account": "Halimbawang account",
  "Fill in log-in fields": "Ilagay ang mga detalye sa log-in",
  "Forgot Password?": "Nakalimutan ang password?",
  "Password recovery is unavailable. You can use the sample account below.": "Hindi pa maaaring bawiin ang password. Maaari mong gamitin ang halimbawang account sa ibaba.",
  "Account created. Enter your password to log in.": "Nagawa na ang account mo. Ilagay ang password para mag-log in.",
  "This email already has an account. Use a different email or log in.": "May account na ang email na ito. Gumamit ng ibang email o mag-log in.",
  "The email or password is incorrect.": "Mali ang email o password.",
  "Could not create the account. Open this site over HTTPS or localhost and allow browser storage.": "Hindi nagawa ang account. Buksan ang site gamit ang HTTPS o localhost at payagan ang pag-save sa browser.",
  "Could not check this account. Open this site over HTTPS or localhost and allow browser storage.": "Hindi nasuri ang account. Buksan ang site gamit ang HTTPS o localhost at payagan ang pag-save sa browser.",
  "Create Account": "Gumawa ng account",
  "Passwords do not match.": "Hindi magkapareho ang mga password.",
  "WELCOME": "MALIGAYANG PAGDATING",
  "Where iskos meet, connect, grow, and support each other": "Dito nagkikita, nag-uugnayan, umuunlad, at nagtutulungan ang mga Isko",
  "Campus events": "Mga kaganapan sa kampus",
  "View event": "Tingnan ang kaganapan",
  "Thursday, December 3, 2026": "Huwebes, Disyembre 3, 2026",
  "Friday, December 4, 2026": "Biyernes, Disyembre 4, 2026",
  "Saturday, December 5, 2026": "Sabado, Disyembre 5, 2026",
  "Monday, December 14, 2026": "Lunes, Disyembre 14, 2026",
  "December 14, 2026": "Disyembre 14, 2026",
  "December 3, 2026 at 7:00 AM": "Disyembre 3, 2026, alas-7 ng umaga",
  "Expected result by": "Inaasahang malaman ang resulta sa",
  "Kimi12 accepted your peer-tutoring request.": "Tinanggap ni Kimi12 ang kahilingan mong magpaturo.",
  "Math 26 peer tutoring meets online every Tuesday, 6:00–8:00 PM.": "Online ang sesyon sa Math 26 tuwing Martes, alas-6 hanggang alas-8 ng gabi.",
  "SPARCS added an event.": "Nagdagdag ng kaganapan ang SPARCS.",
  "Kimi12 sent you a message.": "Nagpadala sa iyo ng mensahe si Kimi12.",
  "Ethan13 replied to your query.": "Sinagot ni Ethan13 ang tanong mo.",
  "Mckaine11 joined your study group for CMSC 3.": "Sumali si Mckaine11 sa grupo mo sa pag-aaral ng CMSC 3.",
  "The selected tutor is reviewing your peer-tutoring request.": "Sinusuri ng napili mong tutor ang kahilingan mong magpaturo.",
  "Learn how to use Python to turn your ideas into working projects.": "Matutong gumamit ng Python para maisakatuparan ang mga ideya mo.",
  "Open to all SPARCS members": "Bukas sa lahat ng kasapi ng SPARCS",
  "No experience needed": "Hindi kailangan ng karanasan",
  "Free for volunteers": "Libre para sa mga boluntaryo",
  "Tickets available through SPARCS": "Makakakuha ng tiket sa SPARCS",
  "Tutoring update": "Abiso tungkol sa pagtuturo",
  "Math 26 · Limits and derivatives · Online · Tuesdays, 6–8 PM": "Math 26 · Mga limit at derivative · Online · Tuwing Martes, alas-6 hanggang alas-8 ng gabi",
  "Open peer tutors": "Tingnan ang mga tutor",
  "Open messages": "Buksan ang mga mensahe",
  "Open study groups": "Buksan ang mga grupo sa pag-aaral",
  "Page": "Pahina",
  "News": "Balita",
  "Feed post": "Post",
  "No matches. Try a name, topic, or page.": "Walang tugma. Subukang maghanap ng pangalan, paksa, o pahina.",
  "Learning materials, study groups, peer tutors, and Saliktroniko": "Mga materyal sa pag-aaral, grupo, tutor, at Saliktroniko",
  "Announcements from your joined groups and an organization directory": "Mga anunsyo mula sa mga sinalihan mong grupo at talaan ng mga organisasyon",
  "Marketplace, products, and shopping": "Pamilihan, mga produkto, at pamimili",
  "Messages, chat, and conversations": "Mga mensahe at usapan",
  "Notifications and activity": "Mga abiso at aktibidad",
  "Events, calendar, schedule, and to-do list": "Mga kaganapan, kalendaryo, iskedyul, at listahan ng mga gagawin",
  "Your profile and settings": "Ang profile at mga setting mo",
  "Campus Balita, news, and full articles": "Balita sa kampus at mga buong artikulo"
}));

let interfaceLanguage = "en";
const originalPageTitle = document.title;
const localizedNodes = new WeakMap();
const localizedAttributes = new WeakMap();
const languageAttributes = ["aria-label", "placeholder", "title"];
const contentSelector = ".post-copy, .post-header, .comment-bubble, .message, #profile-name, #profile-bio, .repost-card, .listing-copy, .seller-card h3, .seller-card .product-description, .account-name";

function interfaceText(source) {
  if (interfaceLanguage !== "fil") return source;
  if (filipinoLabels.has(source)) return filipinoLabels.get(source);
  const message = /^Message ([a-z]+\d+)$/i.exec(source);
  if (message) return "Mensahe kay " + message[1];
  const chat = /^Chat with ([a-z]+\d+)$/i.exec(source);
  if (chat) return "Usapan ninyo ni " + chat[1];
  return source;
}

function interfaceSource(element) {
  const text = element.firstChild;
  return (localizedNodes.get(text)?.source ?? element.textContent).trim();
}

function updateInterfaceText(node) {
  if (!node.parentElement || node.parentElement.closest("script, style, noscript, " + contentSelector)) return;
  const previous = localizedNodes.get(node);
  const source = previous?.rendered === node.data ? previous.source : node.data;
  const key = source.trim();
  const label = interfaceText(key);
  if (label === key && !previous) return;
  const rendered = source.replace(key, () => label);
  localizedNodes.set(node, { source, rendered });
  if (node.data !== rendered) node.data = rendered;
}

function updateInterfaceAttributes(element) {
  for (const name of languageAttributes) {
    const value = element.getAttribute(name);
    if (value === null) continue;
    const previous = localizedAttributes.get(element)?.[name];
    const source = previous?.rendered === value ? previous.source : value;
    const rendered = interfaceText(source);
    if (rendered === source && !previous) continue;
    const attributes = localizedAttributes.get(element) || {};
    attributes[name] = { source, rendered };
    localizedAttributes.set(element, attributes);
    if (value !== rendered) element.setAttribute(name, rendered);
  }
}

function translateInterface(root) {
  if (root.nodeType === Node.TEXT_NODE) {
    updateInterfaceText(root);
    return;
  }
  if (root.nodeType !== Node.ELEMENT_NODE) return;
  updateInterfaceAttributes(root);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.nodeType === Node.TEXT_NODE) updateInterfaceText(node);
    else updateInterfaceAttributes(node);
  }
}

function setInterfaceLanguage(language) {
  const next = language === "fil" ? "fil" : "en";
  if (next === interfaceLanguage) return;
  interfaceLanguage = next;
  document.documentElement.lang = next;
  document.title = originalPageTitle.split(" | ").map(interfaceText).join(" | ");
  translateInterface(document.body);
  document.dispatchEvent(new Event("interface-language-change"));
}

new MutationObserver((records) => {
  if (interfaceLanguage !== "fil") return;
  for (const record of records) {
    if (record.type === "childList") record.addedNodes.forEach(translateInterface);
    else if (record.type === "characterData") updateInterfaceText(record.target);
    else updateInterfaceAttributes(record.target);
  }
}).observe(document.body, {
  subtree: true,
  childList: true,
  characterData: true,
  attributes: true,
  attributeFilter: languageAttributes
});

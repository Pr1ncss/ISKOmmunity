# ISKOmmunity

ISKOmmunity is a CMSC 3 web design project for students at the University of the Philippines Mindanao. It brings together campus news, study resources, student organizations, events, and a marketplace.

Look for the Isko wearing a salakot in your browser tab. The same character appears in the welcome animation and on the floating Help button.

## Run the website

1. Install Git and Python 3 if you do not already have them. Use a GitHub account with access to the repository when cloning it.
2. Open a terminal and run the commands below. If you already have the project folder, open a terminal in that folder and run only the last command.

```sh
git clone https://github.com/Pr1ncss/ISKOmmunity.git
cd ISKOmmunity
python -m http.server 8000
```

3. Open http://localhost:8000 in your browser. Select Sample account, then Fill in log-in fields, and press Log in. You can also enter the sample email `student@example.com` and password `Isko123!` manually.
4. Keep the terminal open while using the site. Press Ctrl+C to stop the server.

If your terminal does not recognize python, use py on Windows or python3 on macOS or Linux.

To create your own local account, select Sign-Up, fill out the form, and select Create Account. The site returns you to Log-in with your email filled in. Enter the password you chose and select Log in. Use the same browser and site address as when you signed up.

Your Sign-Up username becomes your display name in Sentro and is used on new posts, comments, messages, Aral Hub uploads, and market listings. Update your name under Edit profile to change how it appears on future activity.

## How to use the website

### Home and Campus Press

1. Open the [homepage](homepage.html). The header Search box works across the site. Use it to find pages, posts, articles, events, organizations, conversations, and products.
2. Select Open schedule in the Campus events card to see the full agenda. Select Campus Press to browse full news articles.
3. To write a feed post, select What's on your mind, enter your text, and add a photo or video if needed. Select Post when you are ready.

### Aral Hub

1. Open [Aral Hub](aralhub.html). Search for a subject, study group, or tutor.
2. Open a learning material to view or download it. To share a resource, enter its title and course in the material form, attach a file, and select Post material.
3. Select Join group on a study group or use the message link beside a tutor's name to open their conversation.

### ISKomunidad

1. Open [ISKomunidad](iskomunidad.html) and select Browse all groups. Search by name or interest, or narrow the list by category.
2. Open the action on an organization card to apply, cancel an application, leave, or rejoin, depending on your current membership.
3. Use the filter in Announcements to see posts from a group you have joined. Joined organizations also appear in Sentro.

### Ikot Market

1. Open [Ikot Market](ikotmarket.html). Search for a product by name or description. Use the heart button to save a product or open the cart to review items you added.
2. To sell an item, select Sell an item. Enter the item name, price in Philippine pesos, condition, and description. You can add a JPEG, PNG, or WebP photo up to 1 MB.
3. Select Publish listing. Find it under Your listings to edit the details, mark it as sold, relist it, or remove it.
4. Select Buy now to review one product, or open Cart and check only the items you want to order. Select Place order to record the order in this browser. Unselected cart items and saved products stay available.

### ISKonektado and UPdates

1. Open [ISKonektado](iskonektado.html) and type part of a name or username in Search by name. For example, type Kimi to find Kimi12.
2. Select a result or press Enter to open the best match. Clear the search to show all conversations again.
3. Open [UPdates](updates.html) to check tutoring, message, and event notices. Use a notice's link to open the related page or conversation.

### ISKaganapan

1. Open [ISKaganapan](iskaganapan.html) to see the December 2026 campus schedule and today's date in Philippine time. The calendar highlights today for reference.
2. Under To-do list, enter a task and select Add task. Edit the task directly, tick its checkbox when finished, or remove it.
3. Under Class Schedule, select Add class and enter the class name, date, start time, and end time. Scroll within the schedule card to see more entries.

### Sentro

1. Open [Sentro](sentro.html) and select Edit profile to change your display name or bio.
2. In Settings, open Theme and choose Light or Dark. Open Language Selection to switch between English and Filipino for the interface.
3. Use Accessibility Options to reduce motion or strengthen keyboard focus outlines. On the homepage, press Tab and then Enter on Skip to content to move straight to the feed.
4. Use Data & Storage to download a JSON copy of your browser data. Uploaded files are excluded from this export.
5. To sign out, open Account settings and select Log out. Select Cancel to stay signed in or Log out to confirm.

### Help Center

1. Select the floating Help button in the bottom-right corner of any main page. You can also open Help Center & FAQs from Settings in Sentro.
2. Browse the 22 questions grouped by account and preferences, search and community, Ikot Market, and study and planning. Select a question to expand its answer.
3. The FAQs follow your language preference. To switch between English and Filipino, open Language Selection in Sentro. Select Close or press Escape to return to the page.

## How the project works

ISKOmmunity uses HTML, CSS, and JavaScript and runs directly in the browser. The HTML files define each page. The CSS folder contains the page styles and shared theme. The JS folder handles interactions, preferences, and translations.

The site saves settings, planner entries, memberships, marketplace listings, and conversations in the browser you use. Uploaded Aral Hub resources and feed attachments use IndexedDB. Use the same browser profile and site address to see your saved changes.

The site includes sample campus content. Sign-up, password checks, and order records stay in the current browser. Shared accounts, access control for pages, message delivery between users, listings shared across devices, payments, and sending orders to sellers require a backend.

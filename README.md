# AuraCRM — Personal Relationship Intelligence Dashboard

**Intern ID: CITS3624**

AuraCRM is a premium, modern full-stack Customer Relationship Management (CRM) application designed to help you maintain warm, meaningful, and professional relationships. It tracks your connections, logs meetings or chat history, and alerts you when contacts are due for catch-ups based on custom intervals.

Built with a gorgeous **glassmorphic dark UI**, Outfit & Inter typography, smooth CSS transitions, and an Express API coupled with a self-contained local JSON database.

---

## Key Features

- 📊 **Executive Dashboard**: Review total connections, active "warm" relationships, overdue catch-up reminders, and recent interactions feed.
- 🕒 **Urgency-based Alerts**: The dashboard automatically flags contacts you've neglected, calculating exactly how many days overdue they are.
- 🔍 **Advanced Explorer Directory**: Instantly search contacts by name, role, tags, or notes. Filter dynamically by status (Hot, Cold, Active), category, and follow-up standing.
- 💬 **Timeline Interaction Logger**: Record phone calls, emails, chats, or coffee catch-ups. Logging an interaction automatically updates the contact's "last contacted" and shifts their next follow-up date.
- 🏷️ **Dynamic Tag System**: Categorize your connections with color-coded tags (e.g. "Tech", "College", "Design").
- 📤 **JSON Backup Export**: Download your entire CRM database as a structured JSON file with one click.
- 🔒 **Zero Configuration DB**: Local file-based database (`server/data.json`) that seeds automatically with realistic mock contacts on first launch.

---

## Directory Structure

```
Personal CRM System/
├── package.json          # Root scripts, client & server dependencies
├── vite.config.js       # Vite React configuration & backend API proxy (port 5003)
├── index.html           # Main HTML entry with Outfit and Inter Google Fonts
├── src/                 # Frontend React Application
│   ├── main.jsx         # DOM Bootstrapper
│   ├── index.css        # Premium Vanilla CSS Glassmorphic design system
│   ├── App.jsx          # Route coordinator and API handlers
│   └── components/      # UI Layout Panels
│       ├── Header.jsx              # Navigation and Branding Logo
│       ├── Dashboard.jsx           # Metrics, Overdue List, and Feed
│       ├── ContactsList.jsx        # Search controls and cards list
│       ├── ContactDetail.jsx       # Profile summary, socials, and timeline
│       ├── AddEditContactModal.jsx # Contact editor and tag creator form
│       └── InteractionModal.jsx    # Meeting / Call activity logger form
└── server/              # Backend Express Server
    ├── index.js         # REST API Routing (CRUD operations)
    ├── db.js            # File read/write utilities and dynamic seed database
    └── data.json        # Automatically generated CRM database file
```

---

## Installation & Setup

1. **Install Dependencies**:
   Install all frontend and backend libraries by running:
   ```bash
   npm install
   ```

2. **Start the Development Servers**:
   Start both the Vite client server and Node Express server concurrently:
   ```bash
   npm run dev
   ```

3. **Explore AuraCRM**:
   Open [http://localhost:5173](http://localhost:5173) in your browser. The backend server runs automatically on [http://localhost:5003](http://localhost:5003).

---

## API Endpoints

- **Contacts**:
  - `GET /api/contacts` — Fetch all contact entries.
  - `GET /api/contacts/:id` — Fetch detailed contact data nested with interaction history.
  - `POST /api/contacts` — Create a new contact.
  - `PUT /api/contacts/:id` — Edit contact details.
  - `DELETE /api/contacts/:id` — Delete a contact and all associated timeline entries.

- **Interactions**:
  - `GET /api/interactions` — Get global timeline actions.
  - `POST /api/interactions` — Log a new connection (automatically syncs contact's follow-up state).
  - `DELETE /api/interactions/:id` — Delete a timeline entry (re-syncs contact's follow-up state).
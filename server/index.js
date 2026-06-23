import express from 'express';
import cors from 'cors';
import { readDB, writeDB } from './db.js';

const app = express();
const PORT = process.env.PORT || 5003;

app.use(cors());
app.use(express.json());

// Helper function to generate safe unique IDs
const generateId = (prefix = 'id') => {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 7)}`;
};

// Helper function to calculate next follow-up date
const calculateNextFollowUp = (lastContactedDateStr, interval) => {
  if (!lastContactedDateStr || !interval || interval === 'None') return null;
  const lastContacted = new Date(lastContactedDateStr);
  if (isNaN(lastContacted.getTime())) return null;
  
  const next = new Date(lastContacted);
  if (interval === 'Weekly') {
    next.setDate(next.getDate() + 7);
  } else if (interval === 'Monthly') {
    next.setMonth(next.getMonth() + 1);
  } else if (interval === 'Quarterly') {
    next.setMonth(next.getMonth() + 3);
  } else if (interval === 'Yearly') {
    next.setFullYear(next.getFullYear() + 1);
  }
  return next.toISOString().split('T')[0];
};

// Helper to update a contact's lastContacted and nextFollowUp based on interaction history
const syncContactFollowUp = (db, contactId) => {
  const contact = db.contacts.find(c => c.id === contactId);
  if (!contact) return;

  const contactInteractions = db.interactions.filter(i => i.contactId === contactId);
  if (contactInteractions.length === 0) {
    contact.lastContacted = null;
    contact.nextFollowUp = null;
    return;
  }

  // Find the most recent interaction date
  const sorted = contactInteractions.sort((a, b) => new Date(b.date) - new Date(a.date));
  contact.lastContacted = sorted[0].date;
  contact.nextFollowUp = calculateNextFollowUp(contact.lastContacted, contact.followUpInterval);
};

// --- CONTACTS API ROUTES ---

// Get all contacts
app.get('/api/contacts', (req, res) => {
  const db = readDB();
  res.json(db.contacts);
});

// Get a single contact with nested interactions
app.get('/api/contacts/:id', (req, res) => {
  const { id } = req.params;
  const db = readDB();
  const contact = db.contacts.find(c => c.id === id);
  if (!contact) {
    return res.status(404).json({ error: "Contact not found" });
  }
  const contactInteractions = db.interactions
    .filter(i => i.contactId === id)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
    
  res.json({
    ...contact,
    interactions: contactInteractions
  });
});

// Create new contact
app.post('/api/contacts', (req, res) => {
  const { 
    name, email, phone, company, role, category, status, tags, 
    lastContacted, followUpInterval, linkedIn, twitter, github, notes 
  } = req.body;

  if (!name) {
    return res.status(400).json({ error: "Name is required" });
  }

  const db = readDB();
  const finalLastContacted = lastContacted || null;
  const finalNextFollowUp = calculateNextFollowUp(finalLastContacted, followUpInterval || 'None');

  const newContact = {
    id: generateId('con'),
    name,
    email: email || '',
    phone: phone || '',
    company: company || '',
    role: role || '',
    category: category || 'Friend',
    status: status || 'Active',
    tags: tags || [],
    lastContacted: finalLastContacted,
    followUpInterval: followUpInterval || 'None',
    nextFollowUp: finalNextFollowUp,
    linkedIn: linkedIn || '',
    twitter: twitter || '',
    github: github || '',
    notes: notes || '',
    createdAt: new Date().toISOString()
  };

  db.contacts.push(newContact);
  writeDB(db);

  res.status(201).json(newContact);
});

// Update contact
app.put('/api/contacts/:id', (req, res) => {
  const { id } = req.params;
  const { 
    name, email, phone, company, role, category, status, tags, 
    lastContacted, followUpInterval, linkedIn, twitter, github, notes 
  } = req.body;

  const db = readDB();
  const index = db.contacts.findIndex(c => c.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Contact not found" });
  }

  const currentContact = db.contacts[index];
  
  // Base updates
  const updatedContact = {
    ...currentContact,
    ...(name !== undefined && { name }),
    ...(email !== undefined && { email }),
    ...(phone !== undefined && { phone }),
    ...(company !== undefined && { company }),
    ...(role !== undefined && { role }),
    ...(category !== undefined && { category }),
    ...(status !== undefined && { status }),
    ...(tags !== undefined && { tags }),
    ...(lastContacted !== undefined && { lastContacted }),
    ...(followUpInterval !== undefined && { followUpInterval }),
    ...(linkedIn !== undefined && { linkedIn }),
    ...(twitter !== undefined && { twitter }),
    ...(github !== undefined && { github }),
    ...(notes !== undefined && { notes })
  };

  // Recalculate follow up logic
  updatedContact.nextFollowUp = calculateNextFollowUp(updatedContact.lastContacted, updatedContact.followUpInterval);

  db.contacts[index] = updatedContact;
  writeDB(db);

  res.json(updatedContact);
});

// Delete contact and their interactions
app.delete('/api/contacts/:id', (req, res) => {
  const { id } = req.params;
  const db = readDB();
  
  const contactIndex = db.contacts.findIndex(c => c.id === id);
  if (contactIndex === -1) {
    return res.status(404).json({ error: "Contact not found" });
  }

  db.contacts.splice(contactIndex, 1);
  // Cascade delete interactions
  db.interactions = db.interactions.filter(i => i.contactId !== id);

  writeDB(db);
  res.json({ message: "Contact and all associated interactions deleted successfully" });
});


// --- INTERACTIONS API ROUTES ---

// Get all interactions
app.get('/api/interactions', (req, res) => {
  const db = readDB();
  res.json(db.interactions);
});

// Create new interaction
app.post('/api/interactions', (req, res) => {
  const { contactId, type, date, summary, notes } = req.body;

  if (!contactId || !type || !date || !summary) {
    return res.status(400).json({ error: "Missing required fields: contactId, type, date, summary" });
  }

  const db = readDB();
  // Check if contact exists
  const contactExists = db.contacts.some(c => c.id === contactId);
  if (!contactExists) {
    return res.status(404).json({ error: "Contact not found" });
  }

  const newInteraction = {
    id: generateId('int'),
    contactId,
    type,
    date,
    summary,
    notes: notes || ''
  };

  db.interactions.push(newInteraction);
  
  // Sync the contact's last contacted date & next follow-up dates
  syncContactFollowUp(db, contactId);

  writeDB(db);

  res.status(201).json(newInteraction);
});

// Delete interaction
app.delete('/api/interactions/:id', (req, res) => {
  const { id } = req.params;
  const db = readDB();

  const interactionIndex = db.interactions.findIndex(i => i.id === id);
  if (interactionIndex === -1) {
    return res.status(404).json({ error: "Interaction not found" });
  }

  const contactId = db.interactions[interactionIndex].contactId;
  db.interactions.splice(interactionIndex, 1);

  // Sync follow-up states
  syncContactFollowUp(db, contactId);

  writeDB(db);
  res.json({ message: "Interaction deleted successfully" });
});

app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
});

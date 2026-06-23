import React, { useState, useEffect } from 'react';
import Header from './components/Header.jsx';
import Dashboard from './components/Dashboard.jsx';
import ContactsList from './components/ContactsList.jsx';
import ContactDetail from './components/ContactDetail.jsx';
import AddEditContactModal from './components/AddEditContactModal.jsx';
import InteractionModal from './components/InteractionModal.jsx';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' | 'contacts' | 'detail'
  
  // Data states
  const [contacts, setContacts] = useState([]);
  const [interactions, setInteractions] = useState([]);
  const [selectedContact, setSelectedContact] = useState(null);
  
  // Modal visibility states
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  
  const [isInteractionModalOpen, setIsInteractionModalOpen] = useState(false);
  const [interactionTargetContact, setInteractionTargetContact] = useState(null);

  // Initial load
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [contactsRes, interactionsRes] = await Promise.all([
        fetch('/api/contacts'),
        fetch('/api/interactions')
      ]);
      if (contactsRes.ok && interactionsRes.ok) {
        const contactsData = await contactsRes.json();
        const interactionsData = await interactionsRes.json();
        setContacts(contactsData);
        setInteractions(interactionsData);
      }
    } catch (err) {
      console.error("Error fetching AuraCRM database:", err);
    }
  };

  const fetchContactDetail = async (contactId) => {
    try {
      const res = await fetch(`/api/contacts/${contactId}`);
      if (res.ok) {
        const detail = await res.json();
        setSelectedContact(detail);
        setActiveTab('detail');
      }
    } catch (err) {
      console.error(`Error fetching contact details for ${contactId}:`, err);
    }
  };

  // Contacts Handlers
  const handleSaveContact = async (payload) => {
    try {
      let url = '/api/contacts';
      let method = 'POST';
      
      if (editingContact) {
        url = `/api/contacts/${editingContact.id}`;
        method = 'PUT';
      }

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        setIsContactModalOpen(false);
        setEditingContact(null);
        await fetchData();
        // If we are currently in detail view, update the detail view too
        if (activeTab === 'detail' && selectedContact) {
          fetchContactDetail(selectedContact.id);
        }
      }
    } catch (err) {
      console.error("Error saving contact:", err);
    }
  };

  const handleDeleteContact = async (contactId) => {
    try {
      const res = await fetch(`/api/contacts/${contactId}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        setActiveTab('contacts');
        setSelectedContact(null);
        fetchData();
      }
    } catch (err) {
      console.error("Error deleting contact:", err);
    }
  };

  // Interactions Handlers
  const handleSaveInteraction = async (payload) => {
    try {
      const res = await fetch('/api/interactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        setIsInteractionModalOpen(false);
        setInteractionTargetContact(null);
        await fetchData();
        // If we are in details mode, reload details to update the timeline
        if (activeTab === 'detail' && selectedContact) {
          fetchContactDetail(selectedContact.id);
        }
      }
    } catch (err) {
      console.error("Error saving interaction:", err);
    }
  };

  const handleDeleteInteraction = async (interactionId) => {
    try {
      const res = await fetch(`/api/interactions/${interactionId}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        await fetchData();
        // If we are in details mode, reload details to update the timeline
        if (activeTab === 'detail' && selectedContact) {
          fetchContactDetail(selectedContact.id);
        }
      }
    } catch (err) {
      console.error("Error deleting interaction:", err);
    }
  };

  // Switch tabs/views
  const handleSelectContact = (id) => {
    fetchContactDetail(id);
  };

  const handleAddContactClick = () => {
    setEditingContact(null);
    setIsContactModalOpen(true);
  };

  const handleEditContactClick = (contactObj) => {
    setEditingContact(contactObj);
    setIsContactModalOpen(true);
  };

  const handleLogInteractionClick = (contactObj) => {
    setInteractionTargetContact(contactObj);
    setIsInteractionModalOpen(true);
  };

  return (
    <div>
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="container">
        {activeTab === 'dashboard' && (
          <Dashboard 
            contacts={contacts}
            interactions={interactions}
            onSelectContact={handleSelectContact}
            onLogInteraction={handleLogInteractionClick}
            onAddContact={handleAddContactClick}
          />
        )}
        
        {activeTab === 'contacts' && (
          <ContactsList 
            contacts={contacts}
            onSelectContact={handleSelectContact}
            onAddContact={handleAddContactClick}
          />
        )}

        {activeTab === 'detail' && selectedContact && (
          <ContactDetail 
            contact={selectedContact}
            onBack={() => setActiveTab('contacts')}
            onEditContact={handleEditContactClick}
            onDeleteContact={handleDeleteContact}
            onLogInteraction={handleLogInteractionClick}
            onDeleteInteraction={handleDeleteInteraction}
          />
        )}
      </main>

      {/* Dynamic Modals */}
      <AddEditContactModal 
        contact={editingContact}
        isOpen={isContactModalOpen}
        onClose={() => {
          setIsContactModalOpen(false);
          setEditingContact(null);
        }}
        onSave={handleSaveContact}
      />

      <InteractionModal 
        contact={interactionTargetContact}
        isOpen={isInteractionModalOpen}
        onClose={() => {
          setIsInteractionModalOpen(false);
          setInteractionTargetContact(null);
        }}
        onSave={handleSaveInteraction}
      />
    </div>
  );
}

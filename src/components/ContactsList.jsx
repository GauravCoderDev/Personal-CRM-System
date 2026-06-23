import React, { useState } from 'react';
import { 
  Search, Plus, Briefcase, Mail, Phone, Calendar, 
  AlertTriangle, Check, ExternalLink, Download
} from 'lucide-react';

export default function ContactsList({ 
  contacts, 
  onSelectContact, 
  onAddContact 
}) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [followUpFilter, setFollowUpFilter] = useState('All');

  const todayStr = new Date().toISOString().split('T')[0];

  // Helper to determine overdue status
  const getFollowUpStatus = (contact) => {
    if (!contact.followUpInterval || contact.followUpInterval === 'None') {
      return { label: 'No Schedule', type: 'none' };
    }
    if (!contact.nextFollowUp) {
      return { label: 'Pending Catchup', type: 'pending' };
    }
    if (contact.nextFollowUp <= todayStr) {
      // Calculate overdue days
      const today = new Date();
      today.setHours(0,0,0,0);
      const due = new Date(contact.nextFollowUp);
      due.setHours(0,0,0,0);
      const diffTime = today - due;
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      return { 
        label: diffDays <= 0 ? 'Due Today' : `Overdue by ${diffDays}d`, 
        type: 'overdue' 
      };
    }
    return { label: 'Up to Date', type: 'satisfied' };
  };

  // Filter contacts
  const filteredContacts = contacts.filter(contact => {
    // 1. Text Search
    const searchLower = search.toLowerCase();
    const matchesSearch = 
      contact.name.toLowerCase().includes(searchLower) ||
      contact.company.toLowerCase().includes(searchLower) ||
      contact.role.toLowerCase().includes(searchLower) ||
      contact.email.toLowerCase().includes(searchLower) ||
      contact.notes.toLowerCase().includes(searchLower) ||
      contact.tags.some(tag => tag.toLowerCase().includes(searchLower));

    // 2. Category Filter
    const matchesCategory = categoryFilter === 'All' || contact.category === categoryFilter;

    // 3. Status Filter
    const matchesStatus = statusFilter === 'All' || contact.status === statusFilter;

    // 4. Follow-up Filter
    const followStatus = getFollowUpStatus(contact);
    let matchesFollowUp = true;
    if (followUpFilter === 'Overdue') {
      matchesFollowUp = followStatus.type === 'overdue';
    } else if (followUpFilter === 'UpToDate') {
      matchesFollowUp = followStatus.type === 'satisfied';
    } else if (followUpFilter === 'NoSchedule') {
      matchesFollowUp = followStatus.type === 'none';
    }

    return matchesSearch && matchesCategory && matchesStatus && matchesFollowUp;
  });

  // Export JSON file feature
  const exportContacts = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(contacts, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `auracrm_contacts_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="contacts-view">
      <div 
        style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          marginBottom: '1.5rem',
          flexWrap: 'wrap',
          gap: '1rem' 
        }}
      >
        <div>
          <h1 style={{ fontSize: '1.8rem' }}>Contacts Directory</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Manage networks, inspect timeline logs, and maintain follow-up schedules.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn btn-secondary" onClick={exportContacts}>
            <Download size={16} />
            <span>Export Backup</span>
          </button>
          <button className="btn btn-primary" onClick={onAddContact}>
            <Plus size={16} />
            <span>Add Contact</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel filter-bar">
        <div className="search-input-wrapper">
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search name, company, notes, tag..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Category Selector */}
        <select 
          className="filter-select"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Friend">Friend</option>
          <option value="Family">Family</option>
          <option value="Professional">Professional</option>
          <option value="Mentor">Mentor</option>
          <option value="Acquaintance">Acquaintance</option>
        </select>

        {/* Status Selector */}
        <select 
          className="filter-select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Hot">Hot</option>
          <option value="Active">Active</option>
          <option value="Cold">Cold</option>
          <option value="Inactive">Inactive</option>
        </select>

        {/* Followup Selector */}
        <select 
          className="filter-select"
          value={followUpFilter}
          onChange={(e) => setFollowUpFilter(e.target.value)}
        >
          <option value="All">All Follow-ups</option>
          <option value="Overdue">Overdue / Due</option>
          <option value="UpToDate">Up to Date</option>
          <option value="NoSchedule">No Schedule</option>
        </select>
      </div>

      {/* Grid Results */}
      {filteredContacts.length === 0 ? (
        <div className="glass-panel empty-state">
          <AlertTriangle size={48} style={{ strokeWidth: 1.5 }} />
          <h3>No contacts found</h3>
          <p>Try adjusting your filters or search keywords.</p>
          <button className="btn btn-primary" onClick={() => {
            setSearch('');
            setCategoryFilter('All');
            setStatusFilter('All');
            setFollowUpFilter('All');
          }}>
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="contacts-grid">
          {filteredContacts.map(contact => {
            const followStatus = getFollowUpStatus(contact);
            const initials = contact.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
            
            return (
              <div 
                className="glass-card contact-card" 
                key={contact.id}
                style={{ cursor: 'pointer' }}
                onClick={() => onSelectContact(contact.id)}
              >
                {/* Header */}
                <div className="contact-card-header">
                  <div className="contact-info-main">
                    <h3>{contact.name}</h3>
                    {(contact.role || contact.company) && (
                      <p style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.1rem' }}>
                        <Briefcase size={12} style={{ color: 'var(--text-muted)' }} />
                        <span>
                          {contact.role ? contact.role : ''}
                          {contact.role && contact.company ? ' at ' : ''}
                          {contact.company ? contact.company : ''}
                        </span>
                      </p>
                    )}
                  </div>
                  <div 
                    style={{ 
                      width: '36px', 
                      height: '36px', 
                      borderRadius: '50%', 
                      background: 'rgba(255,255,255,0.05)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.85rem',
                      fontWeight: '700',
                      border: '1px solid var(--border-color)',
                      color: 'var(--text-primary)'
                    }}
                  >
                    {initials}
                  </div>
                </div>

                {/* Body Details */}
                <div className="contact-card-body">
                  {contact.email && (
                    <div className="contact-metadata-row">
                      <Mail size={12} />
                      <span style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                        {contact.email}
                      </span>
                    </div>
                  )}
                  {contact.phone && (
                    <div className="contact-metadata-row">
                      <Phone size={12} />
                      <span>{contact.phone}</span>
                    </div>
                  )}
                  
                  {/* Category and Temperature Badges */}
                  <div style={{ display: 'flex', gap: '0.4rem', marginTop: '0.75rem', flexWrap: 'wrap' }}>
                    <span className={`badge badge-${contact.category.toLowerCase()}`}>
                      {contact.category}
                    </span>
                    <span className={`badge badge-${contact.status.toLowerCase()}`}>
                      <span className={`status-dot ${contact.status.toLowerCase()}`}></span>
                      {contact.status}
                    </span>
                  </div>

                  {/* Inline Tags */}
                  {contact.tags.length > 0 && (
                    <div className="contact-tags-list">
                      {contact.tags.slice(0, 3).map(tag => (
                        <span className="tag" key={tag}>{tag}</span>
                      ))}
                      {contact.tags.length > 3 && (
                        <span className="tag" style={{ border: 'none', background: 'transparent', padding: '0 0.15rem' }}>
                          +{contact.tags.length - 3}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Footer Followup timing */}
                <div className="contact-card-footer">
                  <div className={`contact-due-reminder ${followStatus.type}`}>
                    {followStatus.type === 'overdue' && <AlertTriangle size={12} />}
                    {followStatus.type === 'satisfied' && <Check size={12} style={{ color: 'var(--status-professional)' }} />}
                    <span>{followStatus.label}</span>
                  </div>
                  
                  <span 
                    style={{ 
                      fontSize: '0.8rem', 
                      color: 'var(--accent-primary)', 
                      fontWeight: '600',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.2rem'
                    }}
                  >
                    <span>View Profile</span>
                    <ExternalLink size={12} />
                  </span>
                </div>

              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

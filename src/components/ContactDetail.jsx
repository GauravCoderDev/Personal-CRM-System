import React, { useState } from 'react';
import { 
  ArrowLeft, Edit3, Trash2, Mail, Phone, Calendar, 
  Linkedin, Twitter, Github, Plus, MessageCircle, AlertTriangle
} from 'lucide-react';

export default function ContactDetail({ 
  contact, 
  onBack, 
  onEditContact, 
  onDeleteContact, 
  onLogInteraction,
  onDeleteInteraction
}) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  if (!contact) return null;

  const initials = contact.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

  // Helper to determine follow-up status string
  const getFollowUpDesc = () => {
    if (!contact.followUpInterval || contact.followUpInterval === 'None') {
      return 'No schedule set';
    }
    return `Every ${contact.followUpInterval} (Next: ${contact.nextFollowUp || 'TBD'})`;
  };

  return (
    <div className="contact-detail-view">
      {/* Top action row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <button className="nav-btn" onClick={onBack} style={{ paddingLeft: '0' }}>
          <ArrowLeft size={18} />
          <span>Back to Directory</span>
        </button>
        
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn btn-secondary" onClick={() => onEditContact(contact)}>
            <Edit3 size={16} />
            <span>Edit Profile</span>
          </button>
          
          {showDeleteConfirm ? (
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <span style={{ fontSize: '0.85rem', color: '#f87171' }}>Are you sure?</span>
              <button 
                className="btn btn-danger" 
                style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
                onClick={() => onDeleteContact(contact.id)}
              >
                Yes, Delete
              </button>
              <button 
                className="btn btn-secondary" 
                style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
                onClick={() => setShowDeleteConfirm(false)}
              >
                Cancel
              </button>
            </div>
          ) : (
            <button className="btn btn-danger" onClick={() => setShowDeleteConfirm(true)}>
              <Trash2 size={16} />
              <span>Delete Contact</span>
            </button>
          )}
        </div>
      </div>

      <div className="contact-detail-grid">
        {/* Left Side: Avatar and Metadata Sidebar */}
        <div className="glass-panel profile-sidebar">
          <div className="profile-avatar">{initials}</div>
          <h2>{contact.name}</h2>
          <p className="profile-title">{contact.role || 'Contact'}{contact.company ? ` at ${contact.company}` : ''}</p>
          
          {/* Social Icons list */}
          {(contact.linkedIn || contact.twitter || contact.github) && (
            <div className="profile-socials">
              {contact.linkedIn && (
                <a href={contact.linkedIn} target="_blank" rel="noopener noreferrer" className="social-icon-link" title="LinkedIn">
                  <Linkedin size={18} />
                </a>
              )}
              {contact.twitter && (
                <a href={contact.twitter} target="_blank" rel="noopener noreferrer" className="social-icon-link" title="Twitter">
                  <Twitter size={18} />
                </a>
              )}
              {contact.github && (
                <a href={contact.github} target="_blank" rel="noopener noreferrer" className="social-icon-link" title="GitHub">
                  <Github size={18} />
                </a>
              )}
            </div>
          )}

          {/* Core Info list */}
          <div className="profile-info-list">
            <div className="profile-info-item">
              <h4>Category</h4>
              <span className={`badge badge-${contact.category.toLowerCase()}`} style={{ marginTop: '0.2rem' }}>
                {contact.category}
              </span>
            </div>

            <div className="profile-info-item">
              <h4>Relationship Temperature</h4>
              <span className={`badge badge-${contact.status.toLowerCase()}`} style={{ marginTop: '0.2rem' }}>
                <span className={`status-dot ${contact.status.toLowerCase()}`}></span>
                {contact.status}
              </span>
            </div>

            {contact.email && (
              <div className="profile-info-item">
                <h4>Email Address</h4>
                <p style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-primary)' }}>
                  <Mail size={14} style={{ color: 'var(--text-muted)' }} />
                  <a href={`mailto:${contact.email}`} style={{ color: 'inherit', textDecoration: 'none' }}>{contact.email}</a>
                </p>
              </div>
            )}

            {contact.phone && (
              <div className="profile-info-item">
                <h4>Phone Number</h4>
                <p style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Phone size={14} style={{ color: 'var(--text-muted)' }} />
                  <span>{contact.phone}</span>
                </p>
              </div>
            )}

            <div className="profile-info-item">
              <h4>Follow-up Schedule</h4>
              <p style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Calendar size={14} style={{ color: 'var(--text-muted)' }} />
                <span>{getFollowUpDesc()}</span>
              </p>
            </div>

            {contact.lastContacted && (
              <div className="profile-info-item">
                <h4>Last Interaction Date</h4>
                <p>{new Date(contact.lastContacted).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Bio notes & Detailed History Timeline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Notes Bio Card */}
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>Relationship Overview & Notes</h3>
            {contact.notes ? (
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>
                {contact.notes}
              </p>
            ) : (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontStyle: 'italic' }}>
                No general overview notes recorded for {contact.name}. Click "Edit Profile" to add context.
              </p>
            )}

            {contact.tags && contact.tags.length > 0 && (
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginTop: '1.25rem' }}>
                {contact.tags.map(tag => (
                  <span className="tag" key={tag} style={{ fontSize: '0.8rem', padding: '0.2rem 0.6rem' }}>{tag}</span>
                ))}
              </div>
            )}
          </div>

          {/* Timeline Feed Card */}
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h3 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MessageCircle size={18} style={{ color: 'var(--accent-primary)' }} />
                <span>Interaction Log History</span>
              </h3>
              <button 
                className="btn btn-secondary" 
                style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
                onClick={() => onLogInteraction(contact)}
              >
                <Plus size={14} />
                <span>Log Interaction</span>
              </button>
            </div>

            {!contact.interactions || contact.interactions.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem 1.5rem', color: 'var(--text-secondary)' }}>
                <AlertTriangle size={32} style={{ color: 'var(--text-muted)', marginBottom: '0.5rem', strokeWidth: 1.5 }} />
                <p style={{ fontSize: '0.9rem' }}>No communications logged with {contact.name} yet.</p>
              </div>
            ) : (
              <div className="timeline" style={{ marginTop: '0.5rem' }}>
                {contact.interactions.map(int => (
                  <div className="timeline-item" key={int.id}>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <span className="timeline-time">
                        {new Date(int.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                      </span>
                      <button 
                        className="btn-icon" 
                        title="Delete entry"
                        style={{ padding: '0.2rem', color: '#f87171' }}
                        onClick={() => onDeleteInteraction(int.id)}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>

                    <div className="timeline-content" style={{ marginTop: '0.2rem' }}>
                      <h4 style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <span>{int.summary}</span>
                        <span className="tag" style={{ textTransform: 'uppercase', fontSize: '0.65rem' }}>{int.type}</span>
                      </h4>
                      {int.notes && (
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: '0.35rem', whiteSpace: 'pre-wrap' }}>
                          {int.notes}
                        </p>
                      )}
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

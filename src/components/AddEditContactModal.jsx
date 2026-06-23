import React, { useState, useEffect } from 'react';
import { X, Plus } from 'lucide-react';

export default function AddEditContactModal({ 
  contact, 
  isOpen, 
  onClose, 
  onSave 
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [category, setCategory] = useState('Friend');
  const [status, setStatus] = useState('Active');
  const [followUpInterval, setFollowUpInterval] = useState('None');
  const [lastContacted, setLastContacted] = useState('');
  const [linkedIn, setLinkedIn] = useState('');
  const [twitter, setTwitter] = useState('');
  const [github, setGithub] = useState('');
  const [notes, setNotes] = useState('');
  
  // Tags local state
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState([]);
  
  const [error, setError] = useState('');

  // Hydrate form on edit
  useEffect(() => {
    if (contact) {
      setName(contact.name || '');
      setEmail(contact.email || '');
      setPhone(contact.phone || '');
      setCompany(contact.company || '');
      setRole(contact.role || '');
      setCategory(contact.category || 'Friend');
      setStatus(contact.status || 'Active');
      setFollowUpInterval(contact.followUpInterval || 'None');
      setLastContacted(contact.lastContacted || '');
      setLinkedIn(contact.linkedIn || '');
      setTwitter(contact.twitter || '');
      setGithub(contact.github || '');
      setNotes(contact.notes || '');
      setTags(contact.tags || []);
    } else {
      // Reset form on add mode
      setName('');
      setEmail('');
      setPhone('');
      setCompany('');
      setRole('');
      setCategory('Friend');
      setStatus('Active');
      setFollowUpInterval('None');
      setLastContacted('');
      setLinkedIn('');
      setTwitter('');
      setGithub('');
      setNotes('');
      setTags([]);
    }
    setError('');
  }, [contact, isOpen]);

  if (!isOpen) return null;

  // Tag Add handler
  const handleAddTag = () => {
    const trimmed = tagInput.trim();
    if (trimmed && !tags.includes(trimmed)) {
      setTags([...tags, trimmed]);
      setTagInput('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      handleAddTag();
    }
  };

  // Tag Remove handler
  const handleRemoveTag = (indexToRemove) => {
    setTags(tags.filter((_, idx) => idx !== indexToRemove));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Name is required');
      return;
    }

    const payload = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      company: company.trim(),
      role: role.trim(),
      category,
      status,
      tags,
      followUpInterval,
      lastContacted: lastContacted || null,
      linkedIn: linkedIn.trim(),
      twitter: twitter.trim(),
      github: github.trim(),
      notes: notes.trim()
    };

    onSave(payload);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="glass-panel modal-content" onClick={(e) => e.stopPropagation()}>
        
        {/* Modal Header */}
        <div className="modal-header">
          <h2>{contact ? 'Edit Profile' : 'Add New Contact'}</h2>
          <button className="btn-icon" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* Modal Form Body */}
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {error && (
              <div style={{ color: '#f87171', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', marginBottom: '1rem' }}>
                {error}
              </div>
            )}

            {/* Name */}
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input 
                type="text" 
                className="form-control" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. John Doe"
                required
              />
            </div>

            {/* Email & Phone */}
            <div className="form-group row">
              <div>
                <label className="form-label">Email Address</label>
                <input 
                  type="email" 
                  className="form-control" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. john@domain.com"
                />
              </div>
              <div>
                <label className="form-label">Phone Number</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. +1 (555) 000-0000"
                />
              </div>
            </div>

            {/* Company & Role */}
            <div className="form-group row">
              <div>
                <label className="form-label">Company / Affiliation</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Stripe, Stanford"
                />
              </div>
              <div>
                <label className="form-label">Position / Role</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g. Software Engineer"
                />
              </div>
            </div>

            {/* Category & Status Selection */}
            <div className="form-group row">
              <div>
                <label className="form-label">Relationship Category</label>
                <select 
                  className="form-control"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="Friend">Friend</option>
                  <option value="Family">Family</option>
                  <option value="Professional">Professional</option>
                  <option value="Mentor">Mentor</option>
                  <option value="Acquaintance">Acquaintance</option>
                </select>
              </div>
              <div>
                <label className="form-label">Relationship Temperature</label>
                <select 
                  className="form-control"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="Active">Active</option>
                  <option value="Hot">Hot</option>
                  <option value="Cold">Cold</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>

            {/* Follow-up Interval & Last Contacted */}
            <div className="form-group row">
              <div>
                <label className="form-label">Check-in Frequency</label>
                <select 
                  className="form-control"
                  value={followUpInterval}
                  onChange={(e) => setFollowUpInterval(e.target.value)}
                >
                  <option value="None">None</option>
                  <option value="Weekly">Weekly</option>
                  <option value="Monthly">Monthly</option>
                  <option value="Quarterly">Quarterly</option>
                  <option value="Yearly">Yearly</option>
                </select>
              </div>
              <div>
                <label className="form-label">Last Contacted Date</label>
                <input 
                  type="date" 
                  className="form-control" 
                  value={lastContacted}
                  onChange={(e) => setLastContacted(e.target.value)}
                />
              </div>
            </div>

            {/* Social Profile links */}
            <div style={{ borderTop: '1px solid var(--border-color)', margin: '1.25rem 0', paddingTop: '1.25rem' }}>
              <label className="form-label" style={{ fontWeight: '600' }}>Social Media Profiles</label>
              <div className="form-group">
                <input 
                  type="url" 
                  className="form-control" 
                  value={linkedIn}
                  onChange={(e) => setLinkedIn(e.target.value)}
                  placeholder="LinkedIn URL (https://linkedin.com/in/...)"
                  style={{ marginBottom: '0.5rem' }}
                />
                <input 
                  type="url" 
                  className="form-control" 
                  value={twitter}
                  onChange={(e) => setTwitter(e.target.value)}
                  placeholder="Twitter / X URL (https://twitter.com/...)"
                  style={{ marginBottom: '0.5rem' }}
                />
                <input 
                  type="url" 
                  className="form-control" 
                  value={github}
                  onChange={(e) => setGithub(e.target.value)}
                  placeholder="GitHub URL (https://github.com/...)"
                />
              </div>
            </div>

            {/* Dynamic Tags Input */}
            <div className="form-group">
              <label className="form-label">Tags / Keywords</label>
              <div className="tags-input-container">
                {tags.map((tag, idx) => (
                  <span className="tag-badge" key={idx}>
                    <span>{tag}</span>
                    <button type="button" onClick={() => handleRemoveTag(idx)}>
                      <X size={10} />
                    </button>
                  </span>
                ))}
                <input 
                  type="text" 
                  placeholder={tags.length === 0 ? "Type tag and press Enter" : ""}
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  onBlur={handleAddTag}
                />
              </div>
            </div>

            {/* Notes */}
            <div className="form-group" style={{ marginBottom: '0' }}>
              <label className="form-label">Overview & Notes</label>
              <textarea 
                className="form-control"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Write summary notes, shared memories, or key facts about this contact..."
              />
            </div>
          </div>

          {/* Footer Actions */}
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save Contact
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}

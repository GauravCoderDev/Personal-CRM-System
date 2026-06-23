import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

export default function InteractionModal({ 
  contact, 
  isOpen, 
  onClose, 
  onSave 
}) {
  const [type, setType] = useState('Call');
  const [date, setDate] = useState('');
  const [summary, setSummary] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  // Reset fields on open/close
  useEffect(() => {
    if (isOpen) {
      setType('Call');
      // Default date to today in local time format YYYY-MM-DD
      setDate(new Date().toISOString().split('T')[0]);
      setSummary('');
      setNotes('');
      setError('');
    }
  }, [isOpen]);

  if (!isOpen || !contact) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!summary.trim()) {
      setError('Brief summary is required');
      return;
    }
    if (!date) {
      setError('Date is required');
      return;
    }

    const payload = {
      contactId: contact.id,
      type,
      date,
      summary: summary.trim(),
      notes: notes.trim()
    };

    onSave(payload);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="glass-panel modal-content" onClick={(e) => e.stopPropagation()}>
        
        {/* Header */}
        <div className="modal-header">
          <div>
            <h2 style={{ fontSize: '1.25rem' }}>Log Connection Activity</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '0.15rem' }}>
              Recording interaction for <strong style={{ color: 'var(--text-primary)' }}>{contact.name}</strong>
            </p>
          </div>
          <button className="btn-icon" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {error && (
              <div style={{ color: '#f87171', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', fontSize: '0.85rem', marginBottom: '1rem' }}>
                {error}
              </div>
            )}

            {/* Interaction Type Selection */}
            <div className="form-group row">
              <div>
                <label className="form-label">Interaction Type</label>
                <select 
                  className="form-control"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                >
                  <option value="Call">Phone Call</option>
                  <option value="Meeting">Meeting / Coffee</option>
                  <option value="Email">Email</option>
                  <option value="Message">Chat Message (SMS/Slack/Discord)</option>
                  <option value="Social">Social Gathering</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="form-label">Interaction Date</label>
                <input 
                  type="date" 
                  className="form-control" 
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Summary Title */}
            <div className="form-group">
              <label className="form-label">Brief Summary *</label>
              <input 
                type="text" 
                className="form-control" 
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="e.g. Chatted about Netflix careers, Lunch catchup"
                required
              />
            </div>

            {/* Extended Notes */}
            <div className="form-group" style={{ marginBottom: '0' }}>
              <label className="form-label">Key Takeaways & Notes</label>
              <textarea 
                className="form-control"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Write detailed notes about what you talked about, things to follow up on, advice given..."
              />
            </div>
          </div>

          {/* Footer Actions */}
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Log Activity
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}

import React from 'react';
import { 
  Users, Flame, CalendarClock, MessageSquare, AlertCircle, 
  ChevronRight, Calendar, UserPlus, PhoneCall, CheckCircle
} from 'lucide-react';

export default function Dashboard({ 
  contacts, 
  interactions, 
  onSelectContact, 
  onLogInteraction,
  onAddContact
}) {
  const todayStr = new Date().toISOString().split('T')[0];

  // 1. Metric Calculations
  const totalContacts = contacts.length;
  const activeContacts = contacts.filter(c => c.status === 'Active' || c.status === 'Hot').length;
  
  // Overdue contacts: nextFollowUp <= today and followUpInterval != None
  const overdueContacts = contacts.filter(c => {
    return c.nextFollowUp && c.nextFollowUp <= todayStr && c.followUpInterval !== 'None';
  });

  const totalInteractions = interactions.length;

  // 2. Overdue Days Calculation helper
  const getOverdueDays = (dateStr) => {
    if (!dateStr) return 0;
    const today = new Date();
    today.setHours(0,0,0,0);
    const due = new Date(dateStr);
    due.setHours(0,0,0,0);
    const diffTime = today - due;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  // 3. Category Breakdown counters
  const categoriesList = ['Friend', 'Family', 'Professional', 'Mentor', 'Acquaintance'];
  const categoryCounts = categoriesList.reduce((acc, cat) => {
    acc[cat] = contacts.filter(c => c.category === cat).length;
    return acc;
  }, {});

  // 4. Status Breakdown counters
  const statusList = ['Hot', 'Active', 'Cold', 'Inactive'];
  const statusCounts = statusList.reduce((acc, stat) => {
    acc[stat] = contacts.filter(c => c.status === stat).length;
    return acc;
  }, {});

  // 5. Recent timeline interactions (Sorted descending, limit 5)
  const recentInteractions = [...interactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5)
    .map(int => {
      const contact = contacts.find(c => c.id === int.contactId);
      return {
        ...int,
        contactName: contact ? contact.name : 'Unknown Contact'
      };
    });

  return (
    <div className="dashboard-view">
      {/* 4 Metrics Panel */}
      <div className="stats-bar">
        <div className="glass-panel stat-card">
          <div className="stat-info">
            <h3>Total Contacts</h3>
            <p>{totalContacts}</p>
          </div>
          <div className="stat-icon-box">
            <Users size={20} />
          </div>
        </div>

        <div className="glass-panel stat-card">
          <div className="stat-info">
            <h3>Warm Connections</h3>
            <p>{activeContacts}</p>
          </div>
          <div className="stat-icon-box" style={{ background: 'rgba(249, 115, 22, 0.08)', color: 'var(--status-hot)' }}>
            <Flame size={20} />
          </div>
        </div>

        <div className="glass-panel stat-card">
          <div className="stat-info">
            <h3>Follow-ups Due</h3>
            <p>{overdueContacts.length}</p>
          </div>
          <div className="stat-icon-box" style={{ 
            background: overdueContacts.length > 0 ? 'rgba(239, 68, 68, 0.08)' : 'rgba(16, 185, 129, 0.08)', 
            color: overdueContacts.length > 0 ? '#ef4444' : '#10b981' 
          }}>
            <CalendarClock size={20} />
          </div>
        </div>

        <div className="glass-panel stat-card">
          <div className="stat-info">
            <h3>Total Catchups</h3>
            <p>{totalInteractions}</p>
          </div>
          <div className="stat-icon-box" style={{ background: 'rgba(6, 182, 212, 0.08)', color: 'var(--status-active)' }}>
            <MessageSquare size={20} />
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Left Column: Overdue alerts and Recent Timeline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Overdue Catchups */}
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <AlertCircle size={20} style={{ color: overdueContacts.length > 0 ? '#ef4444' : '#10b981' }} />
                <span>Overdue Catch-ups</span>
              </h2>
              {overdueContacts.length > 0 && (
                <span className="badge badge-hot" style={{ textTransform: 'none' }}>
                  {overdueContacts.length} people need attention
                </span>
              )}
            </div>

            {overdueContacts.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '2rem 1rem', color: 'var(--text-secondary)' }}>
                <CheckCircle size={40} style={{ color: 'var(--status-professional)', marginBottom: '0.75rem', strokeWidth: 1.5 }} />
                <h4>All caught up!</h4>
                <p style={{ fontSize: '0.85rem' }}>You've kept in touch with everyone in their preferred intervals.</p>
              </div>
            ) : (
              <div style={{ maxHeight: '320px', overflowY: 'auto', paddingRight: '0.25rem' }}>
                {overdueContacts.map(contact => {
                  const overdueDays = getOverdueDays(contact.nextFollowUp);
                  return (
                    <div className="overdue-item" key={contact.id}>
                      <div className="overdue-item-info">
                        <h4 
                          style={{ cursor: 'pointer', hover: { color: 'var(--accent-primary)' } }}
                          onClick={() => onSelectContact(contact.id)}
                        >
                          {contact.name}
                        </h4>
                        <p>{contact.role ? `${contact.role} at ` : ''}{contact.company || 'Personal'}</p>
                        <p style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#f87171', fontWeight: '500', marginTop: '0.15rem' }}>
                          <span>●</span>
                          <span>Overdue by {overdueDays <= 0 ? 'today' : `${overdueDays} day${overdueDays > 1 ? 's' : ''}`}</span>
                          <span style={{ color: 'var(--text-muted)' }}>({contact.followUpInterval} check-in)</span>
                        </p>
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button 
                          className="btn btn-secondary" 
                          style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}
                          onClick={() => onLogInteraction(contact)}
                        >
                          <PhoneCall size={12} />
                          <span>Log Catchup</span>
                        </button>
                        <button 
                          className="btn-icon"
                          onClick={() => onSelectContact(contact.id)}
                        >
                          <ChevronRight size={16} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Recent Activity Timeline */}
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <h2 style={{ fontSize: '1.2rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Calendar size={20} style={{ color: 'var(--accent-primary)' }} />
              <span>Recent Activity Feed</span>
            </h2>

            {recentInteractions.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '2rem 1rem', color: 'var(--text-secondary)' }}>
                <p style={{ fontSize: '0.85rem' }}>No recent interactions recorded yet.</p>
              </div>
            ) : (
              <div className="timeline">
                {recentInteractions.map(int => (
                  <div className="timeline-item" key={int.id}>
                    <div className="timeline-time">
                      {new Date(int.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </div>
                    <div className="timeline-content">
                      <h4 style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <span 
                          style={{ color: 'var(--text-primary)', cursor: 'pointer', textDecoration: 'underline' }}
                          onClick={() => onSelectContact(int.contactId)}
                        >
                          {int.contactName}
                        </span>
                        <span className="tag" style={{ textTransform: 'uppercase', fontSize: '0.65rem' }}>{int.type}</span>
                      </h4>
                      <p style={{ fontWeight: '500', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>{int.summary}</p>
                      {int.notes && (
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.1rem', fontStyle: 'italic' }}>
                          "{int.notes}"
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Breakdown Charts and Quick Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Quick Actions */}
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Quick Actions</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <button className="btn btn-primary" onClick={onAddContact}>
                <UserPlus size={16} />
                <span>Add New Contact</span>
              </button>
            </div>
          </div>

          {/* Categories & Status Breakdown */}
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <h2 style={{ fontSize: '1.2rem', marginBottom: '1.25rem' }}>Network Breakdown</h2>
            
            {/* Category Stats */}
            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>By Category</h3>
              {categoriesList.map(cat => {
                const count = categoryCounts[cat] || 0;
                const percentage = totalContacts > 0 ? (count / totalContacts) * 100 : 0;
                const colorMap = {
                  Friend: 'var(--cat-friend)',
                  Family: 'var(--cat-family)',
                  Professional: 'var(--cat-professional)',
                  Mentor: 'var(--cat-mentor)',
                  Acquaintance: 'var(--cat-acquaintance)'
                };

                return (
                  <div key={cat} style={{ marginBottom: '0.75rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: colorMap[cat] }}></span>
                        {cat}
                      </span>
                      <span style={{ fontWeight: '600' }}>{count} ({Math.round(percentage)}%)</span>
                    </div>
                    <div style={{ height: '6px', borderRadius: '3px', backgroundColor: 'rgba(255,255,255,0.05)', overflow: 'hidden' }}>
                      <div style={{ 
                        height: '100%', 
                        width: `${percentage}%`, 
                        backgroundColor: colorMap[cat],
                        borderRadius: '3px',
                        transition: 'width 1s ease'
                      }}></div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Status Stats */}
            <div>
              <h3 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>By Relationship Temp</h3>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {statusList.map(stat => {
                  const count = statusCounts[stat] || 0;
                  const colorMap = {
                    Hot: 'var(--status-hot)',
                    Active: 'var(--status-active)',
                    Cold: 'var(--status-cold)',
                    Inactive: 'var(--status-inactive)'
                  };

                  return (
                    <div 
                      key={stat} 
                      style={{ 
                        flex: '1 1 calc(50% - 0.25rem)', 
                        padding: '0.75rem', 
                        borderRadius: 'var(--radius-sm)', 
                        border: '1px solid var(--border-color)', 
                        backgroundColor: 'rgba(255, 255, 255, 0.01)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center'
                      }}
                    >
                      <span className={`badge badge-${stat.toLowerCase()}`} style={{ fontSize: '0.65rem', padding: '0.15rem 0.4rem', marginBottom: '0.4rem' }}>
                        {stat}
                      </span>
                      <span style={{ fontSize: '1.25rem', fontWeight: '700' }}>{count}</span>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

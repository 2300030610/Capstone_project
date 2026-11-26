import React, { useState } from 'react';
import { X, Plus, BookOpen } from 'lucide-react';

export default function AddMetricModal({ isOpen, onClose, onSave }) {
  const [formData, setFormData] = useState({
    metric_name: '',
    definition: '',
    unit: 'Addresses',
    version: '1.0',
    description: '',
    sql_template: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.metric_name || !formData.definition) return;
    onSave(formData);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--bg-card-border)', paddingBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <BookOpen size={20} color="var(--primary)" />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff' }}>
              Define New Metric
            </h3>
          </div>
          <button
            onClick={onClose}
            style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Metric Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Daily Active Addresses"
              value={formData.metric_name}
              onChange={(e) => setFormData({ ...formData, metric_name: e.target.value })}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Definition (Semantic Intent)</label>
            <input
              type="text"
              required
              placeholder="e.g. Unique successful transaction senders"
              value={formData.definition}
              onChange={(e) => setFormData({ ...formData, definition: e.target.value })}
              className="form-input"
            />
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Unit</label>
              <input
                type="text"
                required
                placeholder="e.g. Addresses, ETH, Gas"
                value={formData.unit}
                onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Version</label>
              <input
                type="text"
                required
                placeholder="e.g. 1.0"
                value={formData.version}
                onChange={(e) => setFormData({ ...formData, version: e.target.value })}
                className="form-input"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Description & Boundary Context</label>
            <textarea
              rows={3}
              placeholder="Describe what addresses/transactions are included or excluded..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="form-textarea"
            />
          </div>

          <div className="form-group">
            <label className="form-label">SQL Template (Optional)</label>
            <textarea
              rows={3}
              placeholder="SELECT COUNT(DISTINCT from_address) FROM transactions WHERE status = 1..."
              value={formData.sql_template}
              onChange={(e) => setFormData({ ...formData, sql_template: e.target.value })}
              className="form-textarea font-mono"
              style={{ fontSize: '0.85rem' }}
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.75rem', justifyContent: 'flex-end' }}>
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <Plus size={16} /> Save Metric
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

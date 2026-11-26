import React from 'react';
import { CheckCircle2, AlertTriangle, RefreshCw } from 'lucide-react';

export default function StatusBadge({ status }) {
  if (status === 'Reproducible') {
    return (
      <span className="badge badge-reproducible">
        <CheckCircle2 size={13} />
        ✓ Reproducible
      </span>
    );
  }

  if (status === 'Mismatch') {
    return (
      <span className="badge badge-mismatch">
        <AlertTriangle size={13} />
        ⚠ Mismatch
      </span>
    );
  }

  return (
    <span className="badge" style={{ background: 'rgba(255,255,255,0.08)', color: 'var(--text-muted)' }}>
      <RefreshCw size={13} className="spin" />
      {status || 'Pending'}
    </span>
  );
}

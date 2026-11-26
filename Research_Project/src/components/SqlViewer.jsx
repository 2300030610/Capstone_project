import React, { useState } from 'react';
import { Copy, Check, Code } from 'lucide-react';

export default function SqlViewer({ query, title = 'QUERY USED' }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(query);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{
      borderRadius: 'var(--radius-md)',
      background: 'rgba(5, 8, 15, 0.9)',
      border: '1px solid rgba(255, 255, 255, 0.08)',
      overflow: 'hidden',
      marginTop: '1.25rem'
    }}>
      {/* Code Header */}
      <div style={{
        padding: '0.65rem 1rem',
        background: 'rgba(255, 255, 255, 0.03)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-cyan)', letterSpacing: '0.05em' }}>
          <Code size={14} />
          <span>{title}</span>
        </div>
        <button
          onClick={handleCopy}
          style={{
            background: 'transparent',
            border: 'none',
            color: copied ? 'var(--success)' : 'var(--text-muted)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
            fontSize: '0.75rem',
            fontWeight: 600,
            transition: 'var(--transition)'
          }}
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          <span>{copied ? 'Copied SQL' : 'Copy SQL'}</span>
        </button>
      </div>

      {/* Code Pre Block */}
      <pre style={{
        padding: '1.25rem',
        color: '#38bdf8',
        fontSize: '0.88rem',
        lineHeight: 1.6,
        overflowX: 'auto',
        fontFamily: "'JetBrains Mono', monospace"
      }}>
        <code>{query}</code>
      </pre>
    </div>
  );
}

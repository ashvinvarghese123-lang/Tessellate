import React, { useEffect, useState } from 'react';
import { Loader2, CheckCircle2, Sparkles } from 'lucide-react';

interface EngineOverlayProps {
  isOpen: boolean;
  departmentName: string;
  steps: string[];
  finalMessage?: string;
}

export const EngineOverlay: React.FC<EngineOverlayProps> = ({
  isOpen,
  departmentName,
  steps,
  finalMessage,
}) => {
  const [displayedSteps, setDisplayedSteps] = useState<string[]>([]);

  useEffect(() => {
    if (!isOpen) {
      setDisplayedSteps([]);
      return;
    }

    let i = 0;
    const interval = setInterval(() => {
      if (i < steps.length) {
        setDisplayedSteps((prev) => [...prev, steps[i]]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 110);

    return () => clearInterval(interval);
  }, [isOpen, steps]);

  if (!isOpen) return null;

  return (
    <div className="ov" role="dialog" aria-label="Processing">
      <div className="box" style={{ borderRadius: '12px', boxShadow: '0 16px 40px rgba(0,0,0,0.25)', maxWidth: '480px' }}>
        <div className="row sp" style={{ marginBottom: '8px' }}>
          <div className="lab" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <Sparkles size={13} style={{ color: 'var(--acc)' }} /> Automated Timetable Solver
          </div>
          {!finalMessage && (
            <Loader2 size={16} style={{ animation: 'spin 1s linear infinite', color: 'var(--acc)' }} />
          )}
        </div>
        <h1 style={{ fontSize: '24px', margin: '4px 0 16px' }}>{departmentName || 'Tessellate Engine'}</h1>
        <ul aria-live="polite" style={{ paddingLeft: '0', listStyle: 'none', margin: '0' }}>
          {displayedSteps.map((step, idx) => (
            <li
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '4px 0',
                fontSize: '13.5px',
                color: 'var(--ink)',
              }}
            >
              <CheckCircle2 size={14} style={{ color: 'var(--acc)', flexShrink: 0 }} />
              {step}
            </li>
          ))}
          {finalMessage && (
            <li
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontWeight: 600,
                marginTop: '12px',
                paddingTop: '8px',
                borderTop: '1px solid var(--line)',
                fontSize: '14px',
                color: finalMessage.includes('ready') ? 'var(--acc)' : 'var(--warn)',
              }}
            >
              <Sparkles size={15} style={{ flexShrink: 0 }} />
              {finalMessage}
            </li>
          )}
        </ul>
      </div>
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

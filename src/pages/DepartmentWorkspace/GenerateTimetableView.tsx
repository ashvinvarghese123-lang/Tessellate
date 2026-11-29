import React, { useState } from 'react';
import {
  Sparkles,
  School,
  Target,
  CheckCircle2,
  AlertTriangle,
  User,
  Calendar,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { SubjectAllocation, Faculty, ClassItem, SettingsResponse, ConflictResponse, GenerationResult } from '../../types';

interface GenerateTimetableViewProps {
  allocations: SubjectAllocation[];
  classes: ClassItem[];
  faculty: Faculty[];
  settings: SettingsResponse | null;
  conflicts: ConflictResponse;
  generationResult: GenerationResult | null;
  onGenerate: (classId?: number | null) => void;
  onNavigate: (view: string, classId?: number | null) => void;
}

export const GenerateTimetableView: React.FC<GenerateTimetableViewProps> = ({
  allocations,
  classes,
  conflicts,
  generationResult,
  onGenerate,
  onNavigate,
}) => {
  const [selectedClassId, setSelectedClassId] = useState<number | null>(null);

  const selectedClass = classes.find((c) => c.id === selectedClassId);
  const targetAllocs = selectedClassId
    ? allocations.filter((a) => a.class_id === selectedClassId)
    : allocations;

  const unassigned = targetAllocs.filter((a) => !a.faculty_id);
  const hasSubjects = targetAllocs.length > 0;
  const issues = (generationResult && generationResult.issues) || conflicts.items || [];

  return (
    <div style={{ maxWidth: '820px' }}>
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <div className="lab" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <Sparkles size={13} style={{ color: 'var(--acc)' }} /> Automated Scheduler
        </div>
        <h1 style={{ margin: '4px 0 6px' }}>Generate Timetable</h1>
        <p className="sub" style={{ margin: 0, fontSize: '14.5px' }}>
          Create a verified, conflict-free schedule for your department or an individual class.
        </p>
      </div>

      {/* Main Single Hub Card */}
      <div
        className="card"
        style={{
          padding: '24px 28px',
          marginBottom: '24px',
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
        }}
      >
        {/* Step 1: Scope Selection */}
        <div style={{ marginBottom: '20px' }}>
          <label
            style={{
              display: 'block',
              fontSize: '13px',
              fontWeight: 600,
              color: 'var(--ink)',
              marginBottom: '8px',
            }}
          >
            Select Timetable Scope
          </label>
          <div style={{ position: 'relative' }}>
            <select
              value={selectedClassId ?? ''}
              onChange={(e) => setSelectedClassId(e.target.value ? Number(e.target.value) : null)}
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: '8px',
                border: '1px solid var(--line)',
                background: 'var(--panel)',
                color: 'var(--ink)',
                fontSize: '14.5px',
                fontWeight: 500,
                outline: 'none',
                cursor: 'pointer',
              }}
            >
              <option value="">All Classes (Full Department Timetable)</option>
              {classes.length > 0 && (
                <optgroup label="Individual Class">
                  {classes.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </optgroup>
              )}
            </select>
          </div>
          <p className="sm" style={{ marginTop: '7px', marginBottom: 0, color: 'var(--mute)', fontSize: '13px' }}>
            {selectedClass
              ? `Generating exclusively for "${selectedClass.name}". Other class timetables remain intact and teachers are protected against clashes.`
              : `Generating for all ${classes.length} department classes simultaneously.`}
          </p>
        </div>

        {/* Step 2: Minimal Live Status Chips */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
            gap: '10px',
            padding: '12px 16px',
            background: 'var(--bg)',
            borderRadius: '8px',
            border: '1px solid var(--line)',
            marginBottom: '22px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
            {hasSubjects ? (
              <CheckCircle2 size={16} style={{ color: 'var(--acc)', flexShrink: 0 }} />
            ) : (
              <AlertTriangle size={16} style={{ color: 'var(--warn)', flexShrink: 0 }} />
            )}
            <span>
              <b>{targetAllocs.length}</b> {targetAllocs.length === 1 ? 'Subject' : 'Subjects'} configured
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
            {unassigned.length === 0 ? (
              <CheckCircle2 size={16} style={{ color: 'var(--acc)', flexShrink: 0 }} />
            ) : (
              <AlertTriangle size={16} style={{ color: 'var(--crit)', flexShrink: 0 }} />
            )}
            <span>
              {unassigned.length === 0 ? (
                'All teachers assigned'
              ) : (
                <span style={{ color: 'var(--crit)', fontWeight: 600 }}>{unassigned.length} unassigned</span>
              )}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
            <ShieldCheck size={16} style={{ color: 'var(--acc)', flexShrink: 0 }} />
            <span>Cross-college sync active</span>
          </div>
        </div>

        {/* Step 3: Big Simple Generate Button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
          <button
            className="btn p"
            onClick={() => onGenerate(selectedClassId)}
            style={{
              fontSize: '14.5px',
              padding: '11px 26px',
              minHeight: '44px',
              fontWeight: 600,
              gap: '8px',
            }}
          >
            <Sparkles size={16} />
            {selectedClass ? `Generate ${selectedClass.name} Timetable` : 'Generate Full Timetable'}
          </button>

          {unassigned.length > 0 && (
            <span className="sm" style={{ color: 'var(--warn)', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              <AlertTriangle size={14} /> Tip: Assign teachers to all subjects for best results.
            </span>
          )}
        </div>
      </div>

      {/* Generation Results Section */}
      {generationResult && (
        <div
          className="card"
          style={{
            padding: '24px 28px',
            borderRadius: '12px',
            borderLeft: `4px solid ${generationResult.status === 'ok' ? 'var(--acc)' : 'var(--crit)'}`,
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
          }}
        >
          {generationResult.status === 'ok' ? (
            <div>
              <div className="row sp" style={{ marginBottom: '10px' }}>
                <span className="tag ok" style={{ fontSize: '13px', padding: '4px 10px', gap: '5px' }}>
                  <CheckCircle2 size={15} /> Timetable Ready · No Clashes
                </span>
                <span className="sm" style={{ color: 'var(--mute)' }}>
                  Target: <b>{selectedClass ? selectedClass.name : 'All Classes'}</b>
                </span>
              </div>

              <h2 style={{ margin: '8px 0 6px', fontSize: '18px' }}>Valid Schedule Successfully Generated</h2>
              <p className="sm" style={{ margin: '0 0 16px' }}>
                Placed sessions: <b>{generationResult.sessions}</b> · Schedule quality score: <b>{generationResult.quality}%</b>
              </p>

              <div className="row" style={{ gap: '10px' }}>
                <button
                  className="btn p"
                  onClick={() => onNavigate('tt', selectedClassId)}
                  style={{ gap: '6px' }}
                >
                  <Calendar size={14} /> Open Timetable <ArrowRight size={14} />
                </button>
                <button className="btn" onClick={() => onNavigate('co')} style={{ gap: '6px' }}>
                  Conflict Diagnostics
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="row sp" style={{ marginBottom: '10px' }}>
                <span className="tag c" style={{ fontSize: '13px', padding: '4px 10px', gap: '5px' }}>
                  <AlertTriangle size={15} /> Bottleneck Detected
                </span>
              </div>

              <h2 style={{ margin: '8px 0 6px', fontSize: '18px' }}>Could Not Fit All Sessions</h2>
              <p className="sm" style={{ margin: '0 0 14px' }}>
                {generationResult.message || 'One or more teachers or rooms have tight constraint clashes.'}
              </p>

              {issues.slice(0, 3).map((i, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '10px 14px',
                    borderRadius: '8px',
                    background: 'var(--bg)',
                    border: '1px solid var(--line)',
                    marginBottom: '8px',
                    fontSize: '13.5px',
                  }}
                >
                  {i.teacher_name && (
                    <div style={{ fontWeight: 600, color: 'var(--ink)', marginBottom: '3px' }}>
                      Teacher: {i.teacher_name} {i.faculty_code ? `(${i.faculty_code})` : ''}
                    </div>
                  )}
                  <div style={{ color: 'var(--mute)' }}>{i.issue}</div>
                </div>
              ))}

              <button
                className="btn p"
                onClick={() => onNavigate('co')}
                style={{ marginTop: '12px', gap: '6px' }}
              >
                Go to Conflict Center
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

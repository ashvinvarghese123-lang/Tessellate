import React, { useState } from 'react';
import {
  Sparkles,
  School,
  Target,
  CheckCircle2,
  AlertTriangle,
  User,
  Clock,
  ArrowRight,
  ExternalLink,
  Layers,
  Calendar,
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
  settings,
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
    <div>
      <div className="row sp" style={{ alignItems: 'flex-end', marginBottom: '20px' }}>
        <div>
          <div className="lab">Solver Engine</div>
          <h1>Generate Timetable</h1>
          <p className="sub" style={{ marginBottom: 0 }}>
            Run the automated constraint-based scheduler to create a conflict-free schedule for your department or a specific class.
          </p>
        </div>
      </div>

      {/* Class Scope Selector */}
      <div className="card" style={{ marginBottom: '24px', padding: '20px 24px' }}>
        <div className="row sp" style={{ alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ flex: '1 1 300px' }}>
            <div className="lab" style={{ marginBottom: '4px' }}>Target Scope</div>
            <h3 style={{ margin: '0 0 6px', fontSize: '17px' }}>
              Select Class for Timetable Generation
            </h3>
            <p className="sm" style={{ margin: 0, color: 'var(--mute)' }}>
              {selectedClass
                ? `Generating exclusively for "${selectedClass.name}". Other class schedules remain untouched, and their assigned teachers are automatically locked as busy.`
                : `Generating for all department classes (${classes.length} classes). All existing class schedules in this department will be solved and re-generated.`}
            </p>
          </div>
          <div style={{ flex: '0 0 auto', minWidth: '260px' }}>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--mute)', marginBottom: '6px' }}>
              Target Class / Batch
            </label>
            <select
              value={selectedClassId ?? ''}
              onChange={(e) => setSelectedClassId(e.target.value ? Number(e.target.value) : null)}
              style={{
                width: '100%',
                padding: '9px 14px',
                borderRadius: '8px',
                border: '1px solid var(--line)',
                background: 'var(--panel)',
                color: 'var(--ink)',
                fontSize: '14px',
                fontWeight: 500,
                outline: 'none',
                cursor: 'pointer',
              }}
            >
              <option value="">All Classes (Full Department Timetable)</option>
              {classes.length > 0 && (
                <optgroup label="Generate Single Class Separately">
                  {classes.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </optgroup>
              )}
            </select>
          </div>
        </div>
      </div>

      <div className="cols">
        <div>
          <h2>Readiness Checklist</h2>
          <div className="card">
            <div className="item row sp">
              <div>
                <b>Selected Target</b>
                <div className="sm">
                  {selectedClass ? selectedClass.name : `Entire Department (${classes.length} classes)`}
                </div>
              </div>
              <span className="tag p" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                {selectedClass ? <Target size={12} /> : <School size={12} />}
                {selectedClass ? 'Targeted Class' : 'Department-Wide'}
              </span>
            </div>

            <div className="item row sp">
              <div>
                <b>Configured Subjects</b>
                <div className="sm">
                  {targetAllocs.length} subjects {selectedClass ? 'in this class' : 'across all classes'}
                </div>
              </div>
              <span className={`tag ${hasSubjects ? 'ok' : 'w'}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                {hasSubjects ? <CheckCircle2 size={12} /> : <AlertTriangle size={12} />}
                {hasSubjects ? 'Ready' : 'Add Subjects'}
              </span>
            </div>

            <div className="item row sp">
              <div>
                <b>Teacher Allocations</b>
                <div className="sm">
                  {unassigned.length === 0
                    ? 'All subjects assigned to teachers'
                    : `${unassigned.length} unassigned subjects`}
                </div>
              </div>
              <span className={`tag ${unassigned.length === 0 ? 'ok' : 'c'}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                {unassigned.length === 0 ? <CheckCircle2 size={12} /> : <AlertTriangle size={12} />}
                {unassigned.length === 0 ? 'Ready' : 'Incomplete'}
              </span>
            </div>

            <div className="item row sp">
              <div>
                <b>Scheduling Rules</b>
                <div className="sm">
                  {settings ? `${settings.config.days.length} working days, ${settings.config.periods.length} periods/day` : 'Loading...'}
                </div>
              </div>
              <span className="tag ok" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <CheckCircle2 size={12} /> Configured
              </span>
            </div>

            <div className="item row sp">
              <div>
                <b>Cross-Department Synchronization</b>
                <div className="sm">Real-time teacher and room locks synced with college</div>
              </div>
              <span className="tag ok" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <CheckCircle2 size={12} /> Synced
              </span>
            </div>
          </div>

          <div className="card" style={{ marginTop: '20px', textAlign: 'center', padding: '32px 20px' }}>
            <h2 style={{ marginTop: 0 }}>
              {selectedClass ? `Ready to Generate ${selectedClass.name}?` : 'Ready to Generate Department Timetable?'}
            </h2>
            <p className="sm" style={{ maxWidth: '440px', margin: '0 auto 20px' }}>
              {selectedClass
                ? `The solver will generate a conflict-free schedule for "${selectedClass.name}" while strictly preserving schedules of all other classes and preventing teacher double-booking.`
                : 'The solver checks all teacher allocations across every department to guarantee zero double-booking.'}
            </p>
            <button
              className="btn p"
              onClick={() => onGenerate(selectedClassId)}
              style={{ fontSize: '15px', padding: '12px 28px', minHeight: '48px', fontWeight: 600, gap: '8px' }}
            >
              <Sparkles size={16} />
              {selectedClass ? `Generate ${selectedClass.name} Timetable` : 'Generate Full Department Timetable'}
            </button>
          </div>
        </div>

        <div>
          <h2>Generation Results &amp; Status</h2>
          <div className="card">
            {generationResult ? (
              generationResult.status === 'ok' ? (
                <div style={{ textAlign: 'center', padding: '20px 0' }}>
                  <span className="tag ok" style={{ fontSize: '13px', padding: '4px 10px', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                    <CheckCircle2 size={15} /> Timetable Generated
                  </span>
                  <h2 style={{ margin: '14px 0 6px' }}>Valid &amp; Conflict-Free Schedule</h2>
                  <p className="sm" style={{ marginBottom: '8px' }}>
                    Scope: <b>{selectedClass ? selectedClass.name : 'Full Department'}</b>
                  </p>
                  <p className="sm">
                    Total placed sessions: <b>{generationResult.sessions}</b> · Quality score:{' '}
                    <b>{generationResult.quality}%</b>
                  </p>
                  <div className="row" style={{ justifyContent: 'center', marginTop: '16px', gap: '10px' }}>
                    <button className="btn p" onClick={() => onNavigate('tt', selectedClassId)} style={{ gap: '6px' }}>
                      <Calendar size={14} /> Open Timetable
                    </button>
                    <button className="btn" onClick={() => onNavigate('co')} style={{ gap: '6px' }}>
                      <AlertTriangle size={14} /> Review Conflict Center
                    </button>
                  </div>
                </div>
              ) : (
                <div style={{ padding: '10px 0' }}>
                  <span className="tag c" style={{ fontSize: '13px', padding: '4px 10px', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                    <AlertTriangle size={15} /> Constraints Could Not Fit
                  </span>
                  <h2 style={{ margin: '14px 0 6px' }}>Scheduling Bottleneck Detected</h2>
                  <p className="sm">{generationResult.message || 'Could not fit all sessions.'}</p>
                  {issues.map((i, idx) => (
                    <div key={idx} className="item" style={{ padding: '12px 0', borderBottom: '1px solid var(--line)' }}>
                      <div className="row sp" style={{ marginBottom: '6px' }}>
                        <span className="tag c">Constraint</span>
                        {i.teacher_name && (
                          <span className="tag p" style={{ fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                            <User size={12} /> Teacher: {i.teacher_name} {i.faculty_code ? `(${i.faculty_code})` : ''}
                          </span>
                        )}
                      </div>
                      <b style={{ fontSize: '14.5px', display: 'block', lineHeight: 1.35 }}>{i.issue}</b>
                      <div className="sm" style={{ marginTop: '5px', color: 'var(--mute)' }}>
                        Recommended Fix: {i.fix}
                      </div>
                    </div>
                  ))}
                  <button className="btn p" onClick={() => onNavigate('co')} style={{ marginTop: '16px' }}>
                    Go to Conflict Center
                  </button>
                </div>
              )
            ) : (
              <div className="empty" style={{ padding: '30px 10px' }}>
                <h2>No generation run yet this session</h2>
                <p className="sm">
                  Choose a class or keep "All Classes" selected, then click the generate button to solve the schedule.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

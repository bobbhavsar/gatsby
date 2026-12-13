import React from 'react';
import { Link2, ListOrdered, MapPin, Play } from 'lucide-react';
import { plotTimeline } from '../data/plotTimeline';
import { plotSequenceQuestions } from '../data/questionsSeqAndSym';

interface PlotTimelineViewProps {
  onStartDrill: () => void;
}

export const PlotTimelineView: React.FC<PlotTimelineViewProps> = ({ onStartDrill }) => {
  const totalEvents = plotTimeline.reduce((acc, era) => acc + era.entries.length, 0);

  return (
    <div>
      <div className="deco-card">
        <div className="eyebrow">Plot Sequencing Timeline</div>
        <h1 className="display-h1" style={{ marginTop: 6 }}>
          The Great Gatsby, Start to Finish
        </h1>
        <p className="lead-text" style={{ maxWidth: 780 }}>
          {totalEvents} dated events from the whole novel, from Gatsby’s 1906 schedule to the
          last line of Chapter 9. The novel’s plot and its backstory do not run in the same
          order — this timeline puts every event in true chronological order, so you can see
          what Nick learns late and what happened years before.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 20 }}>
          <button className="btn-gold" onClick={onStartDrill}>
            <Play size={16} /> Drill {plotSequenceQuestions.length} Sequencing Questions
          </button>
          <span className="badge badge-gold" style={{ alignSelf: 'center' }}>
            <MapPin size={12} /> {plotTimeline.length} phases
          </span>
          <span className="badge badge-green" style={{ alignSelf: 'center' }}>
            <Link2 size={12} /> {totalEvents} events in order
          </span>
        </div>
      </div>

      {plotTimeline.map((era) => (
        <div key={era.label} className="deco-card" style={{ marginTop: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <ListOrdered size={18} color="var(--gold-light)" />
            <h2 className="display-h2">{era.label}</h2>
          </div>
          <p style={{ fontSize: '0.86rem', color: 'var(--ivory-muted)', marginBottom: 14 }}>
            {era.blurb}
          </p>

          <div className="timeline">
            {era.entries.map((entry, idx) => (
              <div key={idx} className="timeline-item">
                <div className="timeline-marker">{idx + 1}</div>
                <div className="timeline-body">
                  <div className="timeline-meta">
                    <span className="badge badge-gold">{entry.when}</span>
                    <span className="timeline-chapter">{entry.chapter}</span>
                  </div>
                  <div className="timeline-event">{entry.event}</div>
                  {entry.note && <div className="timeline-note">{entry.note}</div>}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="deco-divider">
        <ListOrdered size={18} />
        <span className="display-h3">Ready to test it?</span>
      </div>

      <div className="deco-card" style={{ textAlign: 'center', padding: '26px 24px' }}>
        <h3 className="display-h2">Put the events back in order</h3>
        <p className="lead-text" style={{ marginBottom: 18 }}>
          {plotSequenceQuestions.length} sequencing questions with instant explanations and
          chapter references.
        </p>
        <button className="btn-gold" onClick={onStartDrill}>
          <Play size={16} /> Start Plot Sequencing Drill
        </button>
      </div>
    </div>
  );
};

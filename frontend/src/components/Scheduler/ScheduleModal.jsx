import { useState } from 'react';
import { FiCalendar, FiClock, FiX, FiZap } from 'react-icons/fi';
import './Scheduler.css';

const ScheduleModal = ({ onSchedule, onClose }) => {
  const now = new Date();
  const minDate = now.toISOString().slice(0, 10);
  const minTime = now.toTimeString().slice(0, 5);

  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [error, setError] = useState('');

  const handleSchedule = () => {
    if (!date || !time) {
      setError('Please select both date and time');
      return;
    }

    const scheduledAt = new Date(`${date}T${time}`);
    if (scheduledAt <= new Date()) {
      setError('Scheduled time must be in the future');
      return;
    }

    onSchedule(scheduledAt.toISOString());
  };

  const setQuickSchedule = (hours) => {
    const future = new Date(Date.now() + hours * 60 * 60 * 1000);
    setDate(future.toISOString().slice(0, 10));
    setTime(future.toTimeString().slice(0, 5));
    setError('');
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content schedule-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2><FiCalendar /> Schedule Post</h2>
          <button className="btn btn-icon btn-ghost" onClick={onClose}>
            <FiX />
          </button>
        </div>

        <div className="modal-body">
          {/* Quick Schedule Presets */}
          <div className="schedule-presets">
            <span className="schedule-presets-label">Quick Schedule</span>
            <div className="schedule-presets-grid">
              <button className="schedule-preset" onClick={() => setQuickSchedule(1)}>
                <FiZap /> 1 Hour
              </button>
              <button className="schedule-preset" onClick={() => setQuickSchedule(3)}>
                <FiZap /> 3 Hours
              </button>
              <button className="schedule-preset" onClick={() => setQuickSchedule(24)}>
                <FiZap /> Tomorrow
              </button>
              <button className="schedule-preset" onClick={() => setQuickSchedule(168)}>
                <FiZap /> Next Week
              </button>
            </div>
          </div>

          {/* Custom Date/Time */}
          <div className="schedule-custom">
            <div className="input-group">
              <label htmlFor="schedule-date">
                <FiCalendar /> Date
              </label>
              <input
                id="schedule-date"
                type="date"
                className="input"
                min={minDate}
                value={date}
                onChange={(e) => { setDate(e.target.value); setError(''); }}
              />
            </div>

            <div className="input-group">
              <label htmlFor="schedule-time">
                <FiClock /> Time
              </label>
              <input
                id="schedule-time"
                type="time"
                className="input"
                value={time}
                onChange={(e) => { setTime(e.target.value); setError(''); }}
              />
            </div>
          </div>

          {date && time && (
            <div className="schedule-summary">
              📅 Scheduled for: <strong>
                {new Date(`${date}T${time}`).toLocaleString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </strong>
            </div>
          )}

          {error && <div className="schedule-error">{error}</div>}
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSchedule}>
            <FiClock /> Schedule Post
          </button>
        </div>
      </div>
    </div>
  );
};

export default ScheduleModal;

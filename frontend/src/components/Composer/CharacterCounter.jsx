import { PLATFORMS } from '../../utils/platformConfig';
import './Composer.css';

const CharacterCounter = ({ content, selectedPlatforms }) => {
  if (selectedPlatforms.length === 0) return null;

  return (
    <div className="char-counter-grid">
      {selectedPlatforms.map((platformId) => {
        const platform = PLATFORMS[platformId];
        if (!platform) return null;

        const charCount = content.length;
        const maxChars = platform.maxChars;
        const remaining = maxChars - charCount;
        const percentage = Math.min((charCount / maxChars) * 100, 100);
        
        let status = 'normal';
        if (charCount === 0) status = 'empty';
        else if (percentage >= 100) status = 'error';
        else if (percentage >= 90) status = 'warning';
        else if (percentage >= 70) status = 'caution';

        // SVG circle properties
        const radius = 18;
        const circumference = 2 * Math.PI * radius;
        const strokeDashoffset = circumference - (percentage / 100) * circumference;

        const strokeColor = {
          empty: 'var(--text-muted)',
          normal: 'var(--neon-green)',
          caution: 'var(--neon-amber)',
          warning: 'var(--neon-amber)',
          error: 'var(--neon-red)',
        }[status];

        return (
          <div key={platformId} className={`char-counter char-counter-${status}`}>
            <div className="char-counter-ring">
              <svg width="44" height="44" viewBox="0 0 44 44">
                <circle
                  cx="22" cy="22" r={radius}
                  fill="none"
                  stroke="var(--bg-card)"
                  strokeWidth="3"
                />
                <circle
                  cx="22" cy="22" r={radius}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  transform="rotate(-90 22 22)"
                  style={{ transition: 'stroke-dashoffset 0.3s ease, stroke 0.3s ease' }}
                />
              </svg>
              <span className="char-counter-icon">{platform.icon}</span>
            </div>
            <div className="char-counter-info">
              <span className="char-counter-name">{platform.name}</span>
              <span className="char-counter-text" style={{ color: strokeColor }}>
                {remaining >= 0 ? `${remaining} left` : `${Math.abs(remaining)} over`}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CharacterCounter;

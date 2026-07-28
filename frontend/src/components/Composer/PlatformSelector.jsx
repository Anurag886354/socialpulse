import { PLATFORMS, PLATFORM_LIST } from '../../utils/platformConfig';
import './Composer.css';

const PlatformSelector = ({ selected, onChange }) => {
  const toggle = (platformId) => {
    if (selected.includes(platformId)) {
      onChange(selected.filter(p => p !== platformId));
    } else {
      onChange([...selected, platformId]);
    }
  };

  return (
    <div className="platform-selector">
      <label className="platform-selector-label">Select Platforms</label>
      <div className="platform-grid">
        {PLATFORM_LIST.map((platform) => {
          const isSelected = selected.includes(platform.id);
          return (
            <button
              key={platform.id}
              type="button"
              className={`platform-card ${isSelected ? 'platform-card-active' : ''}`}
              onClick={() => toggle(platform.id)}
              style={{
                '--platform-color': platform.color,
                '--platform-gradient': platform.gradient,
              }}
            >
              <div className="platform-card-icon">{platform.icon}</div>
              <span className="platform-card-name">{platform.name}</span>
              {isSelected && (
                <div className="platform-card-check">✓</div>
              )}
              <div className="platform-card-limit">
                {platform.maxChars.toLocaleString()} chars
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default PlatformSelector;

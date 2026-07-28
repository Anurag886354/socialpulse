import { validateContent, validateMedia } from '../../utils/validators';
import { PLATFORMS } from '../../utils/platformConfig';
import { FiCheckCircle, FiAlertTriangle, FiXCircle, FiInfo } from 'react-icons/fi';
import './Composer.css';

const ValidationPanel = ({ content, selectedPlatforms, media }) => {
  if (selectedPlatforms.length === 0) {
    return (
      <div className="validation-panel glass-card">
        <div className="validation-header">
          <FiInfo className="validation-header-icon" />
          <h3>Platform Validation</h3>
        </div>
        <p className="validation-empty">Select platforms to see validation</p>
      </div>
    );
  }

  const contentValidation = validateContent(content, selectedPlatforms);
  
  const mediaErrors = [];
  if (media.length > 0) {
    for (const file of media) {
      const errors = validateMedia(file, selectedPlatforms);
      mediaErrors.push(...errors);
    }
  }

  const allValid = Object.values(contentValidation).every(v => v.status !== 'error') 
    && mediaErrors.length === 0;
  const hasWarnings = Object.values(contentValidation).some(v => v.status === 'warning');

  return (
    <div className="validation-panel glass-card">
      <div className="validation-header">
        {allValid && !hasWarnings ? (
          <FiCheckCircle className="validation-header-icon" style={{ color: 'var(--neon-green)' }} />
        ) : allValid ? (
          <FiAlertTriangle className="validation-header-icon" style={{ color: 'var(--neon-amber)' }} />
        ) : (
          <FiXCircle className="validation-header-icon" style={{ color: 'var(--neon-red)' }} />
        )}
        <h3>Platform Validation</h3>
      </div>

      <div className="validation-list">
        {selectedPlatforms.map((platformId) => {
          const platform = PLATFORMS[platformId];
          const validation = contentValidation[platformId];
          if (!validation) return null;

          const platformMediaErrors = mediaErrors.filter(e => e.platform === platformId || e.platform === 'all');

          return (
            <div key={platformId} className={`validation-item validation-${validation.status}`}>
              <div className="validation-item-header">
                <span className="validation-platform">
                  {platform.icon} {platform.name}
                </span>
                <span className={`validation-status badge badge-${validation.status === 'error' ? 'failed' : validation.status === 'warning' ? 'scheduled' : 'published'}`}>
                  {validation.status === 'error' ? '✗ Error' : validation.status === 'warning' ? '⚠ Warning' : validation.status === 'empty' ? '— Empty' : '✓ Valid'}
                </span>
              </div>
              <p className="validation-message">{validation.message}</p>
              {platformMediaErrors.map((err, i) => (
                <p key={i} className="validation-message validation-error-msg">
                  <FiXCircle /> {err.message}
                </p>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ValidationPanel;

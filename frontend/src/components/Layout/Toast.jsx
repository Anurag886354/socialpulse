import { useToast } from '../../context/ToastContext';
import { FiCheckCircle, FiXCircle, FiAlertTriangle, FiInfo, FiX } from 'react-icons/fi';

const iconMap = {
  success: <FiCheckCircle style={{ color: 'var(--neon-green)' }} />,
  error: <FiXCircle style={{ color: 'var(--neon-red)' }} />,
  warning: <FiAlertTriangle style={{ color: 'var(--neon-amber)' }} />,
  info: <FiInfo style={{ color: 'var(--neon-cyan)' }} />,
};

const Toast = () => {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast-${toast.type}`}>
          <span className="toast-icon">{iconMap[toast.type]}</span>
          <span className="toast-message">{toast.message}</span>
          <button className="toast-close" onClick={() => removeToast(toast.id)}>
            <FiX />
          </button>
        </div>
      ))}
    </div>
  );
};

export default Toast;

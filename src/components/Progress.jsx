import './Progress.css';

const Progress = ({ value = 0, label, total }) => {
  const percentage = total ? Math.min(100, Math.max(0, (value / total) * 100)) : value;
  
  return (
    <div className="progress-wrapper">
      {label && (
        <div className="progress-header">
           <span className="progress-label">{label}</span>
           <span className="progress-count">{value}{total ? ` / ${total}` : '%'}</span>
        </div>
      )}
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  );
};

export default Progress;

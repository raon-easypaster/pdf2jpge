import { Loader2 } from 'lucide-react';

export default function ProgressBar({ current, total, isProcessing }) {
  if (!isProcessing && current === 0) return null;
  
  const percentage = total > 0 ? Math.round((current / total) * 100) : 0;

  return (
    <div className="glass-panel progress-container">
      <div className="progress-text">
        <Loader2 className="spinner" size={20} />
        <span>페이지 변환 중... ({current} / {total})</span>
      </div>
      <div className="progress-bar-wrapper">
        <div className="progress-bar-fill" style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  );
}

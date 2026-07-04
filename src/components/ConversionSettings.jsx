export default function ConversionSettings({ scale, setScale, quality, setQuality }) {
  return (
    <div className="glass-panel settings-container">
      <div className="setting-group">
        <div className="setting-label">
          <span>출력 해상도 (스케일)</span>
          <span className="setting-value">{scale.toFixed(1)}x</span>
        </div>
        <input
          type="range"
          min="1"
          max="4"
          step="0.5"
          value={scale}
          onChange={(e) => setScale(parseFloat(e.target.value))}
        />
        <small style={{ color: 'var(--text-secondary)' }}>높을수록 화질이 선명하지만 변환 시간이 늘어납니다.</small>
      </div>

      <div className="setting-group">
        <div className="setting-label">
          <span>JPG 품질</span>
          <span className="setting-value">{Math.round(quality * 100)}%</span>
        </div>
        <input
          type="range"
          min="0.1"
          max="1.0"
          step="0.1"
          value={quality}
          onChange={(e) => setQuality(parseFloat(e.target.value))}
        />
        <small style={{ color: 'var(--text-secondary)' }}>압축률을 조절하여 파일 용량을 관리할 수 있습니다.</small>
      </div>
    </div>
  );
}

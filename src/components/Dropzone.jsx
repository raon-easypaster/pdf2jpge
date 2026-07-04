import { useState, useCallback } from 'react';
import { UploadCloud } from 'lucide-react';

export default function Dropzone({ onFileDrop }) {
  const [isDragActive, setIsDragActive] = useState(false);

  const handleDragEnter = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
  }, []);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      validateAndProcessFile(files[0]);
    }
  }, []);

  const handleFileInput = useCallback((e) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      validateAndProcessFile(files[0]);
    }
  }, []);

  const validateAndProcessFile = (file) => {
    if (file.type !== 'application/pdf') {
      alert('PDF 파일만 업로드 가능합니다.');
      return;
    }
    onFileDrop(file);
  };

  return (
    <div
      className={`glass-panel dropzone ${isDragActive ? 'active' : ''}`}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onClick={() => document.getElementById('file-input').click()}
    >
      <input
        id="file-input"
        type="file"
        accept="application/pdf"
        style={{ display: 'none' }}
        onChange={handleFileInput}
      />
      <UploadCloud className="dropzone-icon" />
      <p className="dropzone-text">PDF 파일을 이곳으로 드래그하거나 클릭하여 업로드하세요</p>
      <p className="dropzone-subtext">개인정보 보호를 위해 서버에 전송되지 않고 브라우저에서 안전하게 처리됩니다.</p>
    </div>
  );
}

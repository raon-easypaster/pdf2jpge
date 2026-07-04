import { useState } from 'react';
import { Download, RefreshCw, FileText } from 'lucide-react';
import Dropzone from './components/Dropzone';
import ConversionSettings from './components/ConversionSettings';
import ProgressBar from './components/ProgressBar';
import PreviewGrid from './components/PreviewGrid';
import { convertPdfToJpgs } from './utils/pdfConverter';
import { downloadImagesAsZip, downloadSingleImage } from './utils/zipDownloader';
import './App.css';

function App() {
  const [file, setFile] = useState(null);
  const [scale, setScale] = useState(2.0);
  const [quality, setQuality] = useState(0.9);
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentProgress, setCurrentProgress] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  
  const [convertedImages, setConvertedImages] = useState([]);

  const handleFileDrop = (droppedFile) => {
    setFile(droppedFile);
    setConvertedImages([]);
    setCurrentProgress(0);
    setTotalPages(0);
  };

  const handleConvert = async () => {
    if (!file) return;
    
    setIsProcessing(true);
    setConvertedImages([]);
    
    try {
      const results = await convertPdfToJpgs(file, scale, quality, (current, total) => {
        setCurrentProgress(current);
        setTotalPages(total);
      });
      setConvertedImages(results);
    } catch (error) {
      console.error('PDF 변환 오류:', error);
      alert('PDF 변환 중 오류가 발생했습니다. 파일이 손상되었거나 암호가 걸려있을 수 있습니다.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownloadAll = () => {
    if (convertedImages.length === 0) return;
    if (convertedImages.length === 1) {
      // 1장이면 ZIP 대신 바로 다운로드
      const img = convertedImages[0];
      const baseName = file.name.replace(/\.[^/.]+$/, "");
      downloadSingleImage(img.blob, `${baseName}.jpg`);
    } else {
      downloadImagesAsZip(convertedImages, file.name);
    }
  };

  const handleReset = () => {
    setFile(null);
    setConvertedImages([]);
    setCurrentProgress(0);
    setTotalPages(0);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">PDF to JPG</h1>
        <p className="app-subtitle">안전하고 빠른 브라우저 내장형 변환기</p>
      </header>

      <main style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {!file && (
          <Dropzone onFileDrop={handleFileDrop} />
        )}

        {file && !isProcessing && convertedImages.length === 0 && (
          <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
              <FileText color="var(--accent-primary)" size={32} />
              <div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>{file.name}</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>

            <ConversionSettings 
              scale={scale} setScale={setScale}
              quality={quality} setQuality={setQuality}
            />

            <div className="action-area" style={{ marginTop: '0', paddingTop: '0', borderTop: 'none' }}>
              <button className="btn-secondary" onClick={handleReset}>
                <RefreshCw size={18} />
                다른 파일 선택
              </button>
              <button className="btn-primary" onClick={handleConvert}>
                변환 시작
              </button>
            </div>
          </div>
        )}

        {isProcessing && (
          <ProgressBar current={currentProgress} total={totalPages} isProcessing={isProcessing} />
        )}

        {convertedImages.length > 0 && (
          <div className="glass-panel">
            <PreviewGrid images={convertedImages} originalFileName={file.name} />
            
            <div className="action-area">
              <button className="btn-secondary" onClick={handleReset}>
                <RefreshCw size={18} />
                다시 변환하기
              </button>
              <button className="btn-primary" onClick={handleDownloadAll}>
                <Download size={18} />
                {convertedImages.length > 1 ? '전체 ZIP 다운로드' : 'JPG 다운로드'}
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;

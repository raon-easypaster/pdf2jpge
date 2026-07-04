import { Download } from 'lucide-react';
import { downloadSingleImage } from '../utils/zipDownloader';

export default function Thumbnail({ image, index, originalFileName }) {
  const handleDownload = () => {
    const baseName = originalFileName.replace(/\.[^/.]+$/, "");
    downloadSingleImage(image.blob, `${baseName}_page_${image.pageNumber}.jpg`);
  };

  return (
    <div className="thumbnail-card">
      <div className="thumbnail-image-container">
        <img src={image.url} alt={`Page ${image.pageNumber}`} className="thumbnail-image" />
      </div>
      <div className="thumbnail-footer">
        <span className="thumbnail-title">페이지 {image.pageNumber}</span>
        <button className="btn-icon" onClick={handleDownload} title="다운로드" aria-label="개별 다운로드">
          <Download size={18} />
        </button>
      </div>
    </div>
  );
}

import Thumbnail from './Thumbnail';

export default function PreviewGrid({ images, originalFileName }) {
  if (!images || images.length === 0) return null;

  return (
    <div>
      <div className="preview-header">
        <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>변환 결과 ({images.length}장)</h3>
      </div>
      <div className="preview-grid">
        {images.map((img, idx) => (
          <Thumbnail 
            key={img.pageNumber} 
            image={img} 
            index={idx} 
            originalFileName={originalFileName} 
          />
        ))}
      </div>
    </div>
  );
}

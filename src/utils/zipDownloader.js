import JSZip from 'jszip';

/**
 * 여러 개의 Blob을 하나의 ZIP 파일로 압축하여 다운로드합니다.
 * @param {Array<{blob: Blob, pageNumber: number}>} images 변환된 이미지 배열
 * @param {string} originalFileName 원본 파일명
 */
export async function downloadImagesAsZip(images, originalFileName) {
  const zip = new JSZip();
  const baseName = originalFileName.replace(/\.[^/.]+$/, ""); // 확장자 제거

  images.forEach(({ blob, pageNumber }) => {
    // 예: document_page_1.jpg
    const fileName = `${baseName}_page_${pageNumber}.jpg`;
    zip.file(fileName, blob);
  });

  const zipBlob = await zip.generateAsync({ type: 'blob' });
  const downloadUrl = URL.createObjectURL(zipBlob);

  const link = document.createElement('a');
  link.href = downloadUrl;
  link.download = `${baseName}_images.zip`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  URL.revokeObjectURL(downloadUrl);
}

/**
 * 단일 이미지 Blob을 다운로드합니다.
 * @param {Blob} blob 다운로드할 이미지 Blob
 * @param {string} fileName 다운로드될 파일명
 */
export function downloadSingleImage(blob, fileName) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

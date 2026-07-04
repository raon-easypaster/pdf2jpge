import * as pdfjsLib from 'pdfjs-dist/build/pdf.mjs';
import pdfWorkerSrc from 'pdfjs-dist/build/pdf.worker.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerSrc;

/**
 * PDF 파일을 불러옵니다.
 * @param {File} file 업로드된 PDF 파일
 * @returns {Promise<pdfjsLib.PDFDocumentProxy>} PDF 문서 객체
 */
export async function loadPdf(file) {
  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
  return await loadingTask.promise;
}

/**
 * PDF의 특정 페이지를 캔버스로 렌더링하고 Blob으로 변환합니다.
 * @param {pdfjsLib.PDFDocumentProxy} pdf PDF 문서 객체
 * @param {number} pageNumber 렌더링할 페이지 번호 (1-based)
 * @param {number} scale 해상도 스케일 (기본 2 for 고해상도)
 * @param {number} quality JPG 품질 (0.0 ~ 1.0)
 * @returns {Promise<{blob: Blob, url: string, pageNumber: number, width: number, height: number}>}
 */
export async function renderPageToJpg(pdf, pageNumber, scale = 2.0, quality = 0.9) {
  const page = await pdf.getPage(pageNumber);
  const viewport = page.getViewport({ scale });

  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');

  canvas.width = viewport.width;
  canvas.height = viewport.height;

  const renderContext = {
    canvasContext: context,
    viewport: viewport,
  };

  await page.render(renderContext).promise;

  return new Promise((resolve) => {
    canvas.toBlob(
      (blob) => {
        resolve({
          blob,
          url: URL.createObjectURL(blob),
          pageNumber,
          width: canvas.width,
          height: canvas.height
        });
      },
      'image/jpeg',
      quality
    );
  });
}

/**
 * PDF 전체 페이지를 JPG로 변환합니다.
 * @param {File} file 업로드된 PDF 파일
 * @param {number} scale 해상도 스케일
 * @param {number} quality JPG 품질
 * @param {function} onProgress 진행률 콜백 (현재 페이지, 전체 페이지)
 * @returns {Promise<Array>} 변환된 이미지 객체 배열
 */
export async function convertPdfToJpgs(file, scale = 2.0, quality = 0.9, onProgress = null) {
  const pdf = await loadPdf(file);
  const totalPages = pdf.numPages;
  const results = [];

  for (let i = 1; i <= totalPages; i++) {
    const result = await renderPageToJpg(pdf, i, scale, quality);
    results.push(result);
    if (onProgress) {
      onProgress(i, totalPages);
    }
  }

  return results;
}

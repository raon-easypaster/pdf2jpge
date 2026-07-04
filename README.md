# PDF to JPG Converter

브라우저 내에서 안전하고 빠르게 동작하는 PDF to JPG 변환 웹 애플리케이션입니다.
업로드한 문서는 서버로 전송되지 않고 클라이언트(브라우저)에서 100% 처리되므로 개인정보나 민감한 문서 유출 걱정이 없습니다.

## 주요 기능
- **안전한 로컬 처리**: `pdf.js`를 통해 브라우저 내에서 렌더링.
- **다중 페이지 지원**: PDF의 모든 페이지를 JPG로 변환 가능.
- **세밀한 화질 제어**: 해상도 스케일 및 JPG 품질(압축률) 조절 지원.
- **편리한 다운로드**: 개별 페이지 다운로드 및 전체 페이지 ZIP 압축 다운로드 (`JSZip` 사용) 지원.
- **고품질 UI**: 부드러운 애니메이션과 글래스모피즘이 적용된 반응형 프리미엄 UI.

## 사용 방법

이 프로젝트는 Vite와 React 기반으로 작성되었습니다. 로컬에서 실행하려면 Node.js가 설치되어 있어야 합니다.

### 1. 패키지 설치
```bash
npm install
```

### 2. 로컬 서버 실행
```bash
npm run dev
```

### 3. 간편 실행 (운영체제별 단축 스크립트)
- **Windows**: 폴더 내의 `run-windows.bat` 파일을 더블클릭합니다.
- **Mac/Linux**: 터미널에서 `chmod +x run-mac.command` 로 실행 권한을 준 뒤, `run-mac.command` 를 더블클릭합니다.

## 배포 (Production Build)
정적 사이트로 배포하기 위해 빌드하려면 다음 명령어를 사용하세요.
```bash
npm run build
```
생성된 `dist` 폴더를 Vercel, GitHub Pages, Netlify 등의 정적 호스팅 서비스에 업로드하여 즉시 배포할 수 있습니다.

## 기술 스택
- React 18
- Vite
- pdfjs-dist
- JSZip
- lucide-react (Icons)
- Vanilla CSS

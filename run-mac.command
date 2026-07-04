#!/bin/bash
cd "$(dirname "$0")"
echo "PDF to JPG 변환기 서버를 시작합니다..."
echo "브라우저 창이 자동으로 열리지 않으면 http://localhost:5173/ 로 접속해주세요."
npm run dev

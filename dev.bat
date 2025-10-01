@echo off
set NODE_ENV=development
set PORT=5000
set HOST=localhost
echo Starting development server with NODE_ENV=%NODE_ENV% on %HOST%:%PORT%
tsx server/index.ts

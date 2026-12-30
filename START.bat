@echo off
setlocal
cd /d "%~dp0"
node -e "if(parseInt(process.versions.node) < 24)process.exit(1)" || (echo Install Node.js 24 LTS first. & pause & exit /b 1)
if not exist node_modules\vinext\dist\cli.js (
 call npm ci
 if errorlevel 1 goto fail
)
call npm run build
if errorlevel 1 goto fail
if not exist .wrangler\state\relay-ready.txt (
 node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_next_umar.sql
 if errorlevel 1 goto fail
 echo ready>.wrangler\state\relay-ready.txt
)
call npm start
if errorlevel 1 goto fail
exit /b 0
:fail
echo Check the error above and the setup steps in README.md.
pause
exit /b 1

# Relay | Emergency Home Services Auto-Dispatch System

Unified Mentor project • Phase 1 • Bengaluru simulation

## Windows par kaise chalayein

1. Node.js 24 LTS install karein. ZIP ko poora extract karein, jaise C:\Projects\Relay.
2. Relay folder mein START.bat double-click karein. Pehli baar internet chahiye. Dependencies install, build aur local database setup hone dein.
3. Terminal mein dikhne wala local URL browser mein kholein. Server ko band karne ke liye Ctrl+C dabayein.
4. VS Code mein poora Relay folder open karein. HTML file par double-click ya Live Server se backend start nahi hoga.

## Manual setup on Windows, macOS or Linux

From the extracted Relay directory, run the following commands in order.

    npm ci
    npm run build
    node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_next_umar.sql
    npm start

Run the database command once per fresh local database. It creates rooms and sessions. Keep the hidden .openai directory for build configuration. After setup use npm start for the existing build or npm run dev for live editing. Rebuild after edits before using npm start. Local data lives under .wrangler/state. No hosted credentials are required for local use.

## Demo workflow

1. A new tab starts an isolated admin demo with sample jobs. Open Demo guide and select Open customer portal. Allow new tabs for this site.
2. In the customer tab select New request, Plumbing and Indiranagar. Enter a fictional pipe leak and street address and submit.
3. In the original admin tab select the new job and Open technician portal. Review the offer and accept within 60 seconds. Try declining on a second request to test reassignment.
4. Select Simulate movement, Start service and Complete job. Watch the customer tab, submit a score, and inspect History and Reports.
5. Sessions expire after 24 hours. Keep role links private. Each fresh admin demo gets separate data. Use fictional data only.

## Source and tests

- app/page.tsx contains dashboards, forms, tracking, profile, reports and the product guide.
- app/map.jsx and app/globals.css implement the schematic map and interface.
- app/api/route.ts handles session checks, role permissions, jobs and photos.
- lib/dispatch.mjs contains demo records, distance, offers and timeout logic.
- db/schema.ts and drizzle contain the D1 schema and migration. R2 holds uploaded photos.
- Run node check.mjs from this directory with Node 24 for the in-memory API and dispatch checks. This does not test a browser, real GPS or photo storage.
- FRAMEWORK.md covers the original framework configuration.

## Scope

The simulator assigns the closest eligible online technician by skill and modelled grid travel within 10 km. Emergency jobs take priority in the queue. Estimated travel assumes 20 km/h. Updates poll every three seconds while a portal is active. Expiry is processed on the next request. The illustrated map and chart shapes are examples. No real providers are contacted. Production use requires verified accounts, road routing, monitoring, background processing and privacy controls.

Source revision b0845f06c1fdc4006c6e35293cfc601f20574172. The export includes local setup helpers and a cross-platform test path. Installed dependencies, build output, live database records, user images and credentials are excluded.

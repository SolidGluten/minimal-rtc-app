# minimal-rtc-app

Lightweight minimal WebRTC demo app (frontend + small backend) for experimenting with peer-to-peer media and signaling. The repository contains two folders:

- `Backend/` — small Node.js signaling server (simple/standalone server.js)
- `Frontend/` — Vite + React + TypeScript single-page app that connects to the signaling server and demonstrates a minimal WebRTC flow

This README explains how to install dependencies and run the project locally on Windows (PowerShell examples included).

## Quick summary

- Purpose: provide a tiny, easy-to-run demo of WebRTC + signaling for local testing.
- Structure: separated Frontend and Backend packages so you can run and iterate on each independently.

## Prerequisites

- Node.js (LTS recommended, >= 16). Verify with:

```powershell
node -v
npm -v
```

- Optional but recommended: a modern browser (Chrome, Edge, Firefox) with WebRTC support.

## Setup

You will install dependencies separately in each folder (Backend and Frontend). Open two terminals for running them concurrently.

In PowerShell, from the project root:

```powershell
# Install root dependencies if needed (optional)
cd 'c:\Users\VICTUS\Documents\Code Projects\minimal-rtc-app\Backend'
npm install

cd '..\Frontend'
npm install
```

Notes:
- If `npm install` modifies package-lock files or shows peer warnings, those are generally non-blocking for this demo.
- If you prefer yarn or pnpm, you can use them instead (adjust commands accordingly).

## Running the Backend

The Backend folder contains a small Node.js server (likely `server.js`). Start it with one of the following commands from the `Backend` folder.

```powershell
# From project root
cd 'c:\Users\VICTUS\Documents\Code Projects\minimal-rtc-app\Backend'

# Preferred: use the package script if defined
npm start

# Fallback: run the server directly
node server.js
```

After starting, the server will typically listen on a port (check the server console output). Common ports used in demos are 3000 / 3001 / 5000; if the server prints the port at startup, use that.

## Running the Frontend (development)

Start the Vite dev server from the `Frontend` folder.

```powershell
cd 'c:\Users\VICTUS\Documents\Code Projects\minimal-rtc-app\Frontend'

# Preferred (if package.json has a dev script)
npm run dev

# If dev script isn't present, try
npx vite
```

Vite typically serves on http://localhost:5173. When the frontend loads, it should try to connect to the signaling server — check the browser console for connection logs.

## Running both together

Open two PowerShell windows or use a terminal multiplexer. Run the Backend in one and the Frontend in the other. Example:

Terminal 1 (Backend):

```powershell
cd 'c:\Users\VICTUS\Documents\Code Projects\minimal-rtc-app\Backend'
npm start
```

Terminal 2 (Frontend):

```powershell
cd 'c:\Users\VICTUS\Documents\Code Projects\minimal-rtc-app\Frontend'
npm run dev
```

Then open the frontend URL printed by Vite (usually http://localhost:5173) in your browser.

## Building for production (optional)

If the Frontend provides a build script, run it from the `Frontend` folder:

```powershell
cd 'c:\Users\VICTUS\Documents\Code Projects\minimal-rtc-app\Frontend'
npm run build
```

This produces a `dist/` folder which you can serve with any static server. The Backend may be kept separate or extended to serve those static files.

## Environment and configuration

- If the frontend needs to know the signaling server URL, look for an environment variable or a config file in `Frontend/src` (common names: `VITE_` prefixed env vars for Vite). Example override when running locally:

```powershell
# Windows PowerShell
$env:VITE_SIGNALING_URL = "http://localhost:3000"
npm run dev
```

- If the backend reads environment variables for port configuration, set `PORT` before starting:

```powershell
$env:PORT = 3000
node server.js
```

If the repo does not currently expose configuration via env vars, consult the server and client source files to see how the URL/port are wired.

## Troubleshooting

- Port already in use: change the PORT env var or stop the process occupying the port.
- CORS / connection refused: make sure the Backend is running and that the Frontend is pointing at the correct host+port for signaling.
- Browser permissions: allow camera/microphone access when testing WebRTC.
- No media or black screen: check the browser console for getUserMedia errors and ensure HTTPS may be required for media on some browsers when not on localhost.

## Project structure (top-level)

- `Backend/` — Node server files (signaling)
- `Frontend/` — Vite + React app (TypeScript)
- `package.json` (root) — may contain workspace scripts or helper scripts

Explore `Frontend/src` and `Backend/server.js` for implementation details.

## Contributing

Small, focused contributions are welcome. Suggested steps:

1. Fork and branch
2. Add changes and tests if applicable
3. Open a PR with a clear description

## License

This repository does not include a license file by default. Add a license (for example MIT) if you intend to allow reuse.




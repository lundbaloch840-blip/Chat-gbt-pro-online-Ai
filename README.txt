# CHATGPT PRO — Online AI chat starter

## What is included
- `public/index.html`: mobile-friendly chat interface
- `server.js`: backend that keeps the API key on the server
- `package.json`: Node.js dependencies

## Run locally
1. Install Node.js 18 or newer.
2. Open a terminal in this folder and run: `npm install`
3. Set the secret environment variable `OPENAI_API_KEY` on your computer/server.
   - macOS/Linux: `export OPENAI_API_KEY="your_key"`
   - Windows PowerShell: `$env:OPENAI_API_KEY="your_key"`
4. Optional model setting: `OPENAI_MODEL` (defaults to `gpt-4.1-mini`).
5. Run: `npm start`
6. Open `http://localhost:3000`

## Put it online
Deploy this folder to a Node.js hosting provider. Set `OPENAI_API_KEY` in the host's
private Environment Variables / Secrets settings, then deploy. Open the HTTPS URL
provided by the host.

Do not paste your API key into `index.html`, share it in chat, or commit it to source control.
The app is not live-hosted by this download. A hosting account and a valid API key are
required for real online AI responses.

This is an AI gaming companion, not a Free Fire modification or cheat.

# Kicks

**Quick preview (phone or desktop):** unzip and open `preview.html`. Needs internet for photos. Payments and signup are simulated.

**Full app with backend (computer):** install Node.js 24, then double-click `start-windows.bat` (or run `sh start-mac-linux.sh`) and open http://localhost:3000. No `npm install` needed.

- Database: `kicks.db`, created from `schema.sql` on first run.
- Payments: without a key it runs in test mode. For real checkout set `PAYSTACK_SECRET_KEY`, `SITE_URL` and `NODE_ENV=production`, and set the Paystack webhook to `SITE_URL/api/webhook`.
- Download as an app: host it on an HTTPS server with a persistent disk. Visitors then use Chrome "Install app" or Safari "Add to Home Screen".
- After editing pages, run `python3 build-preview.py` to refresh the preview.

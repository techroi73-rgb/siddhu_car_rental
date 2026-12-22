# Project Deployment & Engineering Rules (STRICT)

These rules MUST be strictly followed in every change, fix, and deployment for this repository:

1. **Ports & Proxy Managed Strictly by `.env`**
   - Never hardcode port numbers for the server, Vite dev/preview server, or proxy target in source/config files (`vite.config.js`, `server/server.js`, etc.).
   - Always read `PORT`, `VITE_PORT`, and `VITE_PROXY_TARGET` from `.env`.
   - Never silently fall back to a different port (`port + 1`) when `PORT` is occupied — fail clearly so reverse-proxy port mappings stay in sync with `.env`.

2. **Zero Vulnerable Modules**
   - Do not introduce or leave known vulnerable dependencies (moderate, high, or critical severity).
   - Verify with `npm audit` before any deployment and fix all reported vulnerabilities.

3. **`allowedHosts` Mapped Strictly via `.env`**
   - Never hardcode domain names inside `vite.config.js` `server.allowedHosts` or `preview.allowedHosts`.
   - Always read `ALLOWED_HOSTS` (or `VITE_ALLOWED_HOSTS`) from `.env` (supports comma-separated hostnames, or `true`/`*`).

4. **Mandatory Pre-Deployment Test Flow**
   - Every deployment must work cleanly with the exact sequence:
     1. `npm install`
     2. `npm run build`
     3. `npm start`
   - `npm start` must serve both the API and the built `dist/` frontend strictly according to `.env` configuration.
   - Always verify build, start, and health check before handing off any deployment.

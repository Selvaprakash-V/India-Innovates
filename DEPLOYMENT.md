Deployment Guide
----------------

Local quick using Docker Compose:

1. Copy env: `cp .env.example .env` and update values.
2. `docker-compose up --build`

Services:
- `mongo` - MongoDB
- `server` - Node/Express API (port 5000)
- `client` - Vite dev server (port 5173)
- `ai-service` - FastAPI inference (port 8001)

Production notes
- Replace Vite dev server with a static build (`npm run build`) and serve via Nginx or Node static server.
- Use managed MongoDB for production and secure connections.
- For AI service, replace stub with a proper PyTorch model and GPU-enabled container if needed.

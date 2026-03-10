# AI Circular Waste Intelligence Platform

This repo contains a production-ready scaffold for the AI Circular Waste Intelligence Platform (MERN + AI microservice).

Folders
- `client` - React (Vite) frontend
- `server` - Node.js + Express backend
- `ai-service` - Python FastAPI microservice for image inference
- `data` - example dataset

See `.env.example` for environment variables and `docker-compose.yml` for local Docker-based deployment.

Goals
- Modular layered architecture (presentation, business logic, persistence, AI).
- Scalable folder structure and Docker-ready deployment.

Next steps
- Install dependencies in `client` and `server`.
- Start services locally or via `docker-compose up --build`.

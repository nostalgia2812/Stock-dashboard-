# Stock Dashboard - Deployment Guide

This guide covers deploying the Stock Dashboard application using the master scripts and Docker.

## Quick Start

### Option 1: Direct Local Deployment

#### Linux / macOS
```bash
# Make script executable
chmod +x run.sh

# Setup and install dependencies
./run.sh setup

# Start development servers
./run.sh dev
```

#### Windows
```batch
# Setup and install dependencies
run.bat setup

# Start development servers
run.bat dev
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

### Option 2: Docker Deployment

#### Prerequisites
- Docker (version 20.10+)
- Docker Compose (version 1.29+)

#### Deploy
```bash
# Build and start all services
docker-compose up --build

# Or run in background
docker-compose up -d --build

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

Application will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## Master Script Usage

### Commands

#### `setup`
Installs all dependencies for both backend and frontend.

```bash
# Linux/macOS
./run.sh setup

# Windows
run.bat setup
```

#### `dev` (default)
Starts both backend and frontend development servers.

```bash
# Linux/macOS
./run.sh dev

# Windows
run.bat dev
```

#### `build`
Builds the application for production.

```bash
# Linux/macOS
./run.sh build

# Windows
run.bat build
```

#### `clean`
Removes all dependencies, builds, and cache files.

```bash
# Linux/macOS
./run.sh clean

# Windows
run.bat clean
```

#### `stop`
Stops running services.

```bash
# Linux/macOS
./run.sh stop

# Windows
run.bat stop
```

### Options

- `--backend-port PORT` - Change backend port (default: 5000)
- `--frontend-port PORT` - Change frontend port (default: 3000)

```bash
./run.sh dev --backend-port 8000 --frontend-port 3000
```

## Docker Compose Services

### Backend Service
- **Image**: Built from `backend/Dockerfile`
- **Port**: 5000
- **Environment**: Flask development mode
- **Volumes**: Mounts source code for live reload
- **Health Check**: HTTP endpoint health check every 30s

### Frontend Service
- **Image**: Built from `frontend/Dockerfile`
- **Port**: 3000
- **Environment**: React development mode
- **Volumes**: Mounts src and public directories for live reload
- **Depends On**: Backend service
- **Health Check**: HTTP endpoint check every 30s

## Environment Configuration

### Backend Environment Variables
Create a `.env` file in the `backend/` directory:

```env
FLASK_ENV=development
FLASK_APP=app.py
FLASK_DEBUG=1
API_KEY=your_api_key_here
```

### Frontend Environment Variables
Create a `.env` file in the `frontend/` directory:

```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_ENV=development
```

### Docker Environment
Customize environment variables in `docker-compose.yml`:

```yaml
services:
  backend:
    environment:
      - FLASK_ENV=production
      - API_KEY=your_api_key
  frontend:
    environment:
      - REACT_APP_API_URL=https://api.example.com
```

## Production Deployment

### Build Production Docker Images

```bash
# Build images
docker-compose build --no-cache

# Tag for registry
docker tag stock-dashboard-backend:latest your-registry/stock-dashboard-backend:latest
docker tag stock-dashboard-frontend:latest your-registry/stock-dashboard-frontend:latest

# Push to registry
docker push your-registry/stock-dashboard-backend:latest
docker push your-registry/stock-dashboard-frontend:latest
```

### Production Docker Compose

Create `docker-compose.prod.yml`:

```yaml
version: '3.8'

services:
  backend:
    image: your-registry/stock-dashboard-backend:latest
    environment:
      - FLASK_ENV=production
    restart: always
    
  frontend:
    image: your-registry/stock-dashboard-frontend:latest
    environment:
      - REACT_APP_API_URL=https://api.example.com
    restart: always
```

Deploy:
```bash
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d
```

## Troubleshooting

### Port Already in Use

**Linux/macOS:**
```bash
# Kill process on port
lsof -ti:5000 | xargs kill -9

# Or use different ports
./run.sh dev --backend-port 8000 --frontend-port 3001
```

**Windows:**
```batch
# Kill process on port
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Docker Issues

**Remove all containers and rebuild:**
```bash
docker-compose down -v
docker-compose up --build
```

**Check service logs:**
```bash
docker-compose logs backend
docker-compose logs frontend
```

**Rebuild specific service:**
```bash
docker-compose up -d --build backend
```

### Backend Connection Issues

If frontend can't reach backend:
1. Check backend is running: `curl http://localhost:5000/health`
2. Verify `REACT_APP_API_URL` environment variable
3. Check firewall settings
4. Ensure backend container is on same network (Docker)

### Frontend Build Issues

**Clear npm cache:**
```bash
cd frontend
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

## Monitoring & Logs

### Docker Logs

```bash
# All services
docker-compose logs

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend

# Last 100 lines
docker-compose logs --tail=100
```

### Health Checks

```bash
# Check service status
docker-compose ps

# Test backend health
curl http://localhost:5000/health

# Test frontend
curl http://localhost:3000
```

## Performance Optimization

### Docker Image Size
- Backend: ~200MB (slim Python image)
- Frontend: ~150MB (Alpine Node)

### Volume Mounting
- Development: Sources mounted for live reload
- Production: Entire app copied into image

### Network
- Services communicate via Docker network
- Single network bridge for all containers

## Scaling

### Horizontal Scaling
Use Docker Swarm or Kubernetes for multiple instances:

```yaml
deploy:
  replicas: 3
  restart_policy:
    condition: on-failure
```

## Security Considerations

1. **Environment Secrets**: Use `.env.local` (not committed)
2. **API Keys**: Set via environment variables, never hardcode
3. **CORS**: Configure backend to accept frontend origin only
4. **Network**: Use private networks for inter-service communication
5. **Images**: Use specific version tags, not `latest`

## Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Guide](https://docs.docker.com/compose/)
- [Flask Deployment](https://flask.palletsprojects.com/deployment/)
- [React Build Guide](https://create-react-app.dev/deployment/)

## Support

For issues:
1. Check [CONTRIBUTING.md](CONTRIBUTING.md) for development setup
2. Review logs: `docker-compose logs`
3. Create an issue with reproduction steps

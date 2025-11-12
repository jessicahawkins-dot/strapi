# Pay Per Closing - Real Estate Platform

A Nuxt.js 4.x application with Vue 3 for a pay-per-closing real estate platform featuring Google Maps integration.

## Prerequisites

- Docker and Docker Compose
- Access to the internal network `core-services_internal` (core services container)

## Container Development

### Quick Start with Docker Compose

Start the containerized application:

```bash
docker-compose up
```

The application will be available at:
- **Development**: https://rfc-web.housejet.dev

### Container Details

- **Base Image**: Node.js 20 Alpine
- **Port**: 3000
- **Network**: Internal Docker network (172.1.1.77)
- **Connected Services**: Redis, MariaDB, MailHog

### Development Workflow

1. **Build and start container**:
   ```bash
   docker-compose up --build
   ```

2. **View logs**:
   ```bash
   docker-compose logs -f payperclosing
   ```

3. **Stop container**:
   ```bash
   docker-compose down
   ```

4. **Rebuild after changes**:
   ```bash
   docker-compose up --build
   ```

## Local Development (Non-Container)

After fixing the package.json:

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Network Configuration

The container connects to internal services via extra_hosts:
- Redis: 172.1.1.20
- MariaDB: 172.1.1.25
- MailHog: 172.1.1.15
- Various housejet.dev domains: 172.1.1.2

## Features

- **Image Optimization**: @nuxt/image
- **Script Management**: @nuxt/scripts
- **Development Tools**: Enabled in development mode

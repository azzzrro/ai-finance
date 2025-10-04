# AI Finance - User Portal

React + TypeScript frontend for the AI Finance application.

## 🚀 Quick Start

### Prerequisites

- Node.js 20+
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Building

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🛠️ Development Tools

### Code Formatting (Prettier)

```bash
# Format all files
npm run format

# Check if files are formatted correctly
npm run format:check
```

### Linting (ESLint)

```bash
npm run lint
```

## 📁 Project Structure

```
src/
├── App.tsx          # Main app component
├── main.tsx         # Entry point
├── index.css        # Global styles
├── App.css          # App-specific styles
├── assets/          # Static assets
└── vite-env.d.ts    # TypeScript declarations
```

## 🎨 Code Style

This project uses:

- **TypeScript** for type safety
- **Prettier** for consistent code formatting
- **ESLint** for code quality
- **React 19** with modern hooks and patterns

### Prettier Configuration

- Single quotes for JSX
- Semicolons required
- 2-space indentation
- 80-character line width
- Trailing commas (ES5 style)

## 🚢 Deployment

The app is containerized and can be run via Docker:

```bash
# Build the Docker image
docker build -t ai-finance-frontend .

# Run the container
docker run -p 80:80 ai-finance-frontend
```

For full deployment, use the root-level `docker-compose.yml`.

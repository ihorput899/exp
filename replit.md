# AI-ассистент ZAP

## Overview

AI-ассистент ZAP is a multi-AI chat assistant designed for OWASP ZAP security testing automation. The application provides a terminal-style interface where users can interact with multiple AI models (OpenAI GPT, Anthropic Claude, Google Gemini) through both text and voice input. The system includes real-time process monitoring, command execution capabilities, and file upload functionality.

The application features a productivity-focused, multi-panel workspace inspired by VS Code's terminal aesthetics and Linear's dashboard patterns, offering a professional interface for security testing workflows.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18+ with TypeScript, built using Vite as the build tool

**UI Component Library**: Radix UI primitives wrapped with custom styling via shadcn/ui components. The design system uses Tailwind CSS with custom CSS variables for theming.

**State Management**: 
- TanStack Query (React Query) for server state management and caching
- React hooks (useState) for local component state
- WebSocket integration for real-time updates from the server

**Routing**: Wouter for lightweight client-side routing

**Design System**:
- Typography: Inter for interface text, JetBrains Mono for terminal/code
- Spacing: Consistent Tailwind units (2, 4, 6, 8)
- Layout: Fixed viewport height with 4-panel terminal grid (no root-level scrolling)
- Theme: Supports light/dark modes via CSS variables

**Key UI Patterns**:
- Multi-panel dashboard with resizable terminals
- Real-time message streaming display
- Process monitoring with severity-based color coding
- Modal-based settings configuration
- Toast notifications for user feedback

### Backend Architecture

**Framework**: Express.js running on Node.js

**API Structure**: RESTful endpoints with WebSocket support for real-time communication

**Server Components**:
- `server/index.ts`: Main server entry point with middleware setup
- `server/routes.ts`: API route definitions and WebSocket server creation
- `server/ai-service.ts`: Unified AI service abstraction layer for multiple providers
- `server/storage.ts`: In-memory storage implementation with interface definition

**WebSocket Implementation**: Uses the `ws` library to broadcast real-time updates for new messages and process logs to all connected clients.

**File Upload**: Multer middleware handles file uploads with 50MB size limit, storing files in the `uploads/` directory.

**AI Integration Pattern**: Single service class (`AIService`) that abstracts three different AI providers behind a common interface, allowing runtime model switching.

### Data Storage Solutions

**Current Implementation**: In-memory storage using Map-based data structures (`MemStorage` class)

**Storage Interface**: Defined in `server/storage.ts` with methods for:
- AI configuration management (CRUD operations)
- Message history (chat persistence)
- Process logs (monitoring data)
- Session logs (saved sessions)
- Uploaded files metadata

**Schema Definition**: PostgreSQL-compatible schema defined in `shared/schema.ts` using Drizzle ORM, indicating the application is designed to support PostgreSQL database integration in the future.

**Data Models**:
- `aiConfigs`: Stores AI model configurations (temperature, tokens, ethics level)
- `messages`: Chat message history with role and content
- `processLogs`: System activity logs with severity levels
- `sessionLogs`: Serialized session data for saving/loading
- `uploadedFiles`: File metadata for uploaded documents

**Migration Strategy**: Drizzle Kit configured for PostgreSQL migrations, suggesting a planned transition from in-memory to persistent database storage.

### Authentication and Authorization

**Current State**: No authentication or authorization system is currently implemented. The application runs in an open access mode.

**Admin Mode**: A client-side toggle for "admin mode" that gates certain UI features (like command-line access), but this is not enforced on the backend.

**Future Consideration**: The schema and storage interface are structured to potentially support user-based sessions and access control, but this functionality is not yet implemented.

## External Dependencies

### AI Service Providers

**OpenAI**: 
- SDK: `openai` package
- Model: GPT-5 (as of August 2025)
- Configuration: API key via `OPENAI_API_KEY` environment variable

**Anthropic**:
- SDK: `@anthropic-ai/sdk`
- Model: Claude Sonnet 4 (claude-sonnet-4-20250514)
- Configuration: API key via `ANTHROPIC_API_KEY` environment variable

**Google Gemini**:
- SDKs: Both `@google/genai` and `@google/generative-ai` packages
- Model: Gemini 2.5 Flash
- Configuration: API key via `GEMINI_API_KEY` environment variable

**Implementation Note**: Each AI provider has conditional initialization - the service only creates client instances if the corresponding API key is available in the environment.

### Database

**Drizzle ORM**: Configured for PostgreSQL with `@neondatabase/serverless` driver

**Neon Database**: The connection string pattern and serverless driver suggest intended use with Neon's PostgreSQL service

**Current Usage**: Database schema is defined but the application currently uses in-memory storage. The configuration (`drizzle.config.ts`) expects a `DATABASE_URL` environment variable for PostgreSQL connection.

### Third-Party UI Libraries

**Radix UI**: Comprehensive set of accessible, unstyled React components for building the UI
**Lucide React**: Icon library for consistent iconography
**Tailwind CSS**: Utility-first CSS framework with PostCSS and Autoprefixer
**class-variance-authority**: Type-safe variant styling
**cmdk**: Command palette component

### Development & Build Tools

**Vite**: Frontend build tool with React plugin
**TypeScript**: Type checking across the entire codebase
**tsx**: TypeScript execution for the development server
**esbuild**: Production bundling for the server code
**Replit Plugins**: Development tooling for the Replit environment (@replit/vite-plugin-*)

### File Handling

**Multer**: Multipart form-data handling for file uploads
**Node.js Built-ins**: fs, path, crypto modules for file system operations

### Real-time Communication

**WebSocket (ws)**: Native WebSocket implementation for server-client real-time updates
**HTTP Server**: Node.js built-in http module wrapping Express for WebSocket upgrade support
# API Server - OpenAI & Anthropic Dual-Compatible Proxy

![App Preview](https://imgix.cosmicjs.com/4e845870-346a-11f1-8e61-2311f7272c22-autopilot-photo-1550751827-4bd374c3f58b-1775776661357.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern documentation and dashboard website for an OpenAI + Anthropic dual-compatible proxy API. Built with Next.js 16 and powered by Cosmic CMS, this application provides an interactive API reference, model registry, and configuration dashboard for your proxy service.

## Features

- 🤖 **Dynamic Model Registry** — Browse all supported AI models with provider-specific branding
- 📖 **Interactive API Explorer** — View endpoints with method badges, streaming support, and format compatibility
- ⚙️ **Proxy Configuration Dashboard** — Display current proxy settings and system configuration
- 💻 **Code Examples** — Ready-to-use curl and SDK examples for each endpoint
- 🔀 **Provider Routing Visualization** — Visual explanation of model routing logic
- 🎨 **Dark Theme Developer UI** — Premium glassmorphism design with provider-specific accent colors
- 📱 **Fully Responsive** — Optimized for desktop, tablet, and mobile devices
- 🚀 **CMS-Driven Content** — All documentation managed through Cosmic CMS

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69d8333a15bc182ad49536ba&clone_repository=69d834bf15bc182ad49536f2)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: Goal: build and publish an OpenAI + Anthropic dual-compatible proxy API in a Replit pnpm monorepo.
>
> 【Environment Setup】
> - Add OpenAI and Anthropic AI integrations in Replit Integrations through setupReplitAIIntegrations. This automatically injects AI_INTEGRATIONS_OPENAI_BASE_URL, AI_INTEGRATIONS_OPENAI_API_KEY, AI_INTEGRATIONS_ANTHROPIC_BASE_URL, and AI_INTEGRATIONS_ANTHROPIC_API_KEY. The user does not need to provide API keys, and usage costs are billed to Replit credits.
> - Use requestEnvVar to request the Secret: PROXY_API_KEY (any string, used as the Bearer Token). If SESSION_SECRET already exists, skip it.
>
> 【API Server Changes】 File: artifacts/api-server/src/routes/proxy.ts
>
> Model list - GET /v1/models: validate the Bearer Token, return the model list: OpenAI: gpt-5.2, gpt-5-mini, gpt-5-nano, o4-mini, o3; Anthropic: claude-opus-4-6, claude-sonnet-4-6, claude-haiku-4-5
>
> POST /v1/chat/completions (OpenAI-compatible interface) - Validate Authorization, Route by model prefix, Full Tool Call support, Message conversion, Response conversion
>
> Streaming (stream=true) - Set Content-Type: text/event-stream and X-Accel-Buffering: no. OpenAI stream pass through, Anthropic stream conversion, keepalive every 5 seconds
>
> Non-streaming (stream=false) - OpenAI raw response, Anthropic uses messages.stream().finalMessage() internally
>
> POST /v1/messages (native Anthropic Messages interface) - Validate Bearer Token, Accept native Anthropic Messages API request format, For Claude models pass through, For OpenAI models convert formats
>
> File: artifacts/api-server/src/app.ts - Express body limit 50mb, route mounting"

### Code Generation Prompt

> "Build a Next.js application for a website called 'API Server'. The content is managed in Cosmic CMS with the following object types: proxy-configuration, ai-models, api-endpoints. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> Goal: build and publish an OpenAI + Anthropic dual-compatible proxy API in a Replit pnpm monorepo. Environment Setup with Replit AI integrations, API Server with model list, chat completions, streaming support, message conversion, and native Anthropic Messages interface."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org/) — React framework with App Router
- [Cosmic](https://www.cosmicjs.com/docs) — Headless CMS for content management
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS framework
- [TypeScript](https://www.typescriptlang.org/) — Type-safe JavaScript

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (recommended) or Node.js 18+
- A [Cosmic](https://www.cosmicjs.com) account with the API Server bucket

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd api-server
```

2. Install dependencies:
```bash
bun install
```

3. Set up environment variables:
Create a `.env.local` file with:
```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:
```bash
bun dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Cosmic SDK Examples

### Fetching AI Models
```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: models } = await cosmic.objects
  .find({ type: 'ai-models' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching API Endpoints
```typescript
const { objects: endpoints } = await cosmic.objects
  .find({ type: 'api-endpoints' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This application uses three content types:

- **📡 Proxy Configuration** — Global proxy settings (body size limit, keepalive interval, API description)
- **🤖 AI Models** — Individual model entries with provider, prefix, and active status
- **📖 API Endpoints** — Endpoint documentation with method, path, streaming support, and format compatibility

## Deployment Options

### Vercel (Recommended)
1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add environment variables in the Vercel dashboard
4. Deploy

### Netlify
1. Push your code to GitHub
2. Import the project in [Netlify](https://netlify.com)
3. Set build command to `bun run build`
4. Add environment variables in the Netlify dashboard
5. Deploy

<!-- README_END -->
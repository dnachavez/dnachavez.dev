# Development

This guide provides instructions on how to set up and run the project locally.

## Prerequisites

Ensure you have the following installed:

- [Node.js](https://nodejs.org/) 24 (see `.nvmrc`)
- [pnpm](https://pnpm.io/) 11
- [Git](https://git-scm.com/)

## Setup

### 1. Clone the repository

```bash
git clone https://github.com/dnachavez/dnachavez.dev.git
cd dnachavez.dev
```

### 2. Install portless

Documentation: [port1355.dev](https://port1355.dev)

```bash
npm install -g portless
```

### 3. Install dependencies

```bash
pnpm i
```

### 4. Configure Environment Variables

Create a `.env.local` file based on `.env.example`:

```bash
cp .env.example .env.local
```

Then, update the necessary environment variables inside `.env.local`.

Everything optional degrades rather than breaks: without `OPENROUTER_API_KEY` the chat page shows a "chat is off" message, and without the `LANGFUSE_*` keys it serves the system prompt from the repo.

### 5. Run the development server

```bash
pnpm dev
```

The application should now be available at https://dnachavez.localhost

## Building for Production

```bash
pnpm build
```

`pnpm build` regenerates the chat corpus (`src/generated/chat-corpus.*`) from the site's content before `next build`.

After building, start the application with:

```bash
NODE_ENV=production pnpm start
```

## Blog submission from ChatGPT

`/api/mcp` is an MCP server with one tool, `submit_blog_post`. It opens a pull request that adds `src/features/doc/content/blog/<slug>.mdx`; nothing goes live until that pull request is merged. `POST /api/blog-posts` takes the same JSON body (`title`, `description`, `content`, optional `slug` and `image`) for anything that is not ChatGPT.

1. Set `BLOG_SUBMISSION_SECRET` and `BLOG_SUBMISSION_GITHUB_TOKEN` (and optionally `BLOG_SUBMISSION_MCP_PATH_TOKEN`) in Vercel (see `.env.example`) and redeploy. Both routes answer 404 until both are set.
2. In ChatGPT, open Plugins, choose "Add custom MCP server", and enter `https://dnachavez.dev/api/mcp`. Use the secret as the bearer token, or, if only "No authentication" is offered, enter `https://dnachavez.dev/api/mcp/<BLOG_SUBMISSION_MCP_PATH_TOKEN>` instead.
3. Enable the plugin for the dot or chat that writes posts.

To rotate the secret, change the env var and update the plugin. The server sets `createdAt`, `updatedAt` and `new: true`, parses the body as MDX and rejects `import`/`export`, `{expressions}` and `file=` code fences, and answers 409 if the slug is already used in any blog folder.

## Before pushing

CI runs these on every push and PR. Run them locally first:

```bash
pnpm lint
pnpm format:check
pnpm test:run
pnpm build
pnpm check-types
```

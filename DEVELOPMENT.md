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

## Blog submission endpoint

`POST /api/blog-posts` opens a pull request that adds `src/features/doc/content/blog/<slug>.mdx`; nothing goes live until that pull request is merged.

1. Set `BLOG_SUBMISSION_SECRET`, `BLOG_SUBMISSION_GITHUB_TOKEN` and `BLOG_SUBMISSION_GITHUB_REPO` (`owner/name`) in Vercel (see `.env.example`) and redeploy. The route answers 404 until all three are set.
2. Send `Authorization: Bearer <BLOG_SUBMISSION_SECRET>` and a JSON body with `title`, `description`, `content` (MDX without frontmatter), and optional `slug` and `image`.

```bash
curl -X POST https://dnachavez.dev/api/blog-posts \
  -H "Authorization: Bearer $BLOG_SUBMISSION_SECRET" \
  -H "Content-Type: application/json" \
  -d '{"title":"Hello","description":"One line.","content":"## Intro\n\nBody."}'
```

Responses: `201` with `pullRequestUrl`, `branch`, `slug` and `previewPath`; `400` with field issues; `401`; `409` if the slug is already used in any blog folder or its branch exists; `502` if GitHub fails. The server sets `createdAt` and `updatedAt` (the "new" badge goes to the latest post automatically), parses the body as MDX, and rejects `import`/`export`, `{expressions}` and `file=` code fences.

## Before pushing

CI runs these on every push and PR. Run them locally first:

```bash
pnpm lint
pnpm format:check
pnpm test:run
pnpm build
pnpm check-types
```

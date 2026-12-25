---
name: embeddings
description: Generate text embeddings using Ollama and nomic-embed-text for vector search and RAG
---

# Embedding Generation

Rows are embedded automatically: Postgres triggers enqueue jobs that
`@agentic-db/worker` processes. To backfill rows without an embedding, run
`pnpm run embed:all`.

Generate an embedding yourself only for search queries or local computation.

## Prerequisites

- Ollama running locally
- `nomic-embed-text` model pulled: `ollama pull nomic-embed-text`

## Usage

```typescript
import { OllamaClient } from '@agentic-kit/chat';

const ollama = new OllamaClient(process.env.OLLAMA_URL);
const { embedding } = await ollama.generateEmbedding('postgres database expert'); // 768-dim
```

## See Also

- `skills/rag-query.md` — Using embeddings for RAG

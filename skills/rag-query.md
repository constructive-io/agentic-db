---
name: rag-query
description: Retrieve context with hybrid search and answer questions over it with an LLM
---

# RAG Query Pipeline

## Prerequisites

- A deployed `agentic-db` database with embedded rows (see `skills/embeddings.md`)
- Ollama running with `nomic-embed-text` and a chat model (`llama3.2` by default)

## CLI

```bash
pnpm run ask "Who works on postgres?"
pnpm run ask "Who works on postgres?" --claude        # requires ANTHROPIC_API_KEY
pnpm run ask "Who works on postgres?" --context       # print retrieved context only
pnpm run ask "Who works on postgres?" --single-pass   # skip table routing
```

## Retrieve

```typescript
import { OllamaClient } from '@agentic-kit/chat';
import { createClient } from '@agentic-db/sdk';

const db = createClient({
  endpoint: process.env.AGENTIC_DB_GRAPHQL_URL!,
  headers: { Authorization: `Bearer ${process.env.AGENTIC_DB_TOKEN!}` },
});
const ollama = new OllamaClient();

const question = 'postgres database expert';
const { embedding } = await ollama.generateEmbedding(question);

const contacts = await db.contact
  .findMany({
    where: {
      or: [
        { vectorEmbedding: { vector: embedding, metric: 'COSINE', distance: 2.0 } },
        { unifiedSearch: question },
      ],
    },
    first: 5,
    select: { id: true, firstName: true, headline: true, searchScore: true },
  })
  .execute();
```

## Answer

```typescript
import { complete, createUserMessage, getMessageText, OllamaAdapter } from '@agentic-kit/chat';

const model = new OllamaAdapter().createModel('llama3.2');
const message = await complete(model, {
  systemPrompt: 'Answer from the provided context only.',
  messages: [createUserMessage(`Context:\n${JSON.stringify(contacts.data)}\n\nQuestion: ${question}`)],
});

console.log(getMessageText(message));
```

`complete()` does not throw on provider errors; check `message.stopReason` and
`message.errorMessage`. Use `stream()` with the same arguments to receive
`text_delta` events as they arrive.

## See Also

- `skills/embeddings.md` — Generating embeddings
- `skills/crm/contacts.md` — Contact search patterns

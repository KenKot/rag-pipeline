# rag-pipeline

Set `QDRANT_HOST` (your Qdrant server URL) and `QDRANT_API_KEY` in `.env`.
The indexing script loads this file automatically; existing environment variables
take precedence.

```sh
node src/indexing.ts
```

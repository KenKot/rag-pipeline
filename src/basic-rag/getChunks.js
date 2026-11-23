import { existsSync } from "node:fs";
import { loadEnvFile } from "node:process";
import { QdrantClient } from "@qdrant/js-client-rest";

// Load the same configuration as the indexing script.
const envFile = new URL("../.env", import.meta.url);
if (existsSync(envFile)) {
  loadEnvFile(envFile);
}

const qdrantHost = process.env.QDRANT_HOST?.trim();
if (!qdrantHost) {
  throw new Error(
    "Set QDRANT_HOST in .env or the environment to your Qdrant server URL."
  );
}

const client = new QdrantClient({
  url: qdrantHost,
  apiKey: process.env.QDRANT_API_KEY,
});

export async function getChunks(embedding) {
  const results = await client.query("people", {
    query: embedding,
    with_payload: true,
    limit: 3, // top 3 relevant chunks
  });

  return results.points;
}

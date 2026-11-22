import { existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { loadEnvFile } from "node:process";

// Load configuration relative to this script, regardless of the working directory.
const envFile = new URL("../.env", import.meta.url);
if (existsSync(envFile)) {
  loadEnvFile(envFile);
}

import { QdrantClient } from "@qdrant/js-client-rest";

export async function storeEmbeddings(filePath, chunks, embeddings) {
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

  if (chunks.length !== embeddings.length) {
    throw new Error("Each chunk must have a matching embedding.");
  }
  const { exists } = await client.collectionExists("people");
  if (!exists) {
    await client.createCollection("people", {
      vectors: { size: 1536, distance: "Cosine" },
    });
  }

  const points = chunks.map((chunk, index) => ({
    // Stable UUID-format IDs let reruns update the same document's chunks.
    id: createHash("sha256")
      .update(JSON.stringify([filePath, index]))
      .digest("hex")
      .slice(0, 32)
      .replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/, "$1-$2-$3-$4-$5"),
    vector: embeddings[index],
    payload: { text: chunk, filePath: filePath, paragraphIndex: index }, // for grounding
  }));

  await client.upsert("people", { points, wait: true });
}

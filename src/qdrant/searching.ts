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
  throw new Error("Set QDRANT_HOST in .env or the environment to your Qdrant server URL.");
}

const client = new QdrantClient({
  url: qdrantHost,
  apiKey: process.env.QDRANT_API_KEY,
});

// generate query embedding
const queryText = "vegetarian dishes";

// search for similar items
const results = await client.query("items", {
  query: {
    text: queryText,
    model: "sentence-transformers/all-MiniLM-L6-v2",
  },
  with_payload: true,
  limit: 5,
});

// print results
for (const result of results.points) {
  console.log(`Item: ${result.payload?.item_name || "N/A"}`);
  console.log(`Score: ${result.score}`);
  console.log(`Description: ${result.payload?.description || "N/A"}`);
  console.log(`Price: ${result.payload?.price || "N/A"}`);
  console.log("---");
}

import { loadDocuments } from "./loadDocuments.js";
import { chunkDocument } from "./chunkDocument.js";
import { createEmbeddings } from "./createEmbeddings.js";
import { storeEmbeddings } from "./storeEmbeddings.js";

const filePath = "./src/docs/sam.txt";

try {
  const data = await loadDocuments(filePath);
  const chunks = chunkDocument(data);
  if (chunks.length === 0) {
    throw new Error(`No text found in ${filePath}.`);
  }
  const embeddings = await createEmbeddings(chunks);

  await storeEmbeddings(filePath, chunks, embeddings);
  console.log(`Stored ${chunks.length} chunks from ${filePath}.`);
} catch (error) {
  const message = error.data?.status?.error ?? error.message;
  console.error(`Indexing failed: ${message}`);
  process.exitCode = 1;
}

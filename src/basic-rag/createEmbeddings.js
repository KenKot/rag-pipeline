import OpenAI from "openai";
import "dotenv/config";

export async function createEmbeddings(chunks) {
  if (!process.env.OPENAI_API_KEY?.trim()) {
    throw new Error("Set OPENAI_API_KEY in .env or the environment.");
  }
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const embeddings = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: chunks,
    dimension: 1536,
    encoding_format: "float",
  });
  return embeddings.data.map((item) => item.embedding);
}


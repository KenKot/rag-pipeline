import { readFile } from "node:fs/promises";

export async function loadDocuments(filePath) {
  try {
    return await readFile(filePath, "utf8");
  } catch (error) {
    throw new Error(`Could not read ${filePath}: ${error.message}`, { cause: error });
  }
}

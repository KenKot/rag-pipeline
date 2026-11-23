import { createEmbeddings } from "./createEmbeddings.js";
import { getChunks } from "./getChunks.js";

const query = "When was Elon Musk born and where?";

const [embedding] = await createEmbeddings([query]);

const releventChunks = await getChunks(embedding);

console.log(releventChunks);

import { createEmbeddings } from "./createEmbeddings.js";
import { getChunks } from "./getChunks.js";
import { buildContext } from "./buildContext.js";

const query = "Where was Sam born?";

const [embedding] = await createEmbeddings([query]);

const releventChunks = await getChunks(embedding);

const context = buildContext(releventChunks);

console.log(context);

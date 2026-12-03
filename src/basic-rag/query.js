import { createEmbeddings } from "./createEmbeddings.js";
import { getChunks } from "./getChunks.js";
import { buildContext } from "./buildContext.js";
import { generateResponse } from "./getResponse.js";

import { retrieveBM25 } from "./retrieveBM25.js";
import { rrf } from "./rrf.js";

const query = "Where was Dario born?";

const [bm25Chunks, vectorChunks] = await Promise.all([
  retrieveBM25(query),
  createEmbeddings([query]).then(([embedding]) => getChunks(embedding)),
]);

const relevantChunks = rrf([vectorChunks, bm25Chunks], 3);
const context = buildContext(relevantChunks);

const response = await generateResponse(query, context); // the above is sent to LLM

console.log(response);

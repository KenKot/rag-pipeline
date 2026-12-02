import { createEmbeddings } from "./createEmbeddings.js";
import { getChunks } from "./getChunks.js";
import { buildContext } from "./buildContext.js";
import { generateResponse } from "./getResponse.js";

const query = "Where was Dario born?";

const [embedding] = await createEmbeddings([query]);

const releventChunks = await getChunks(embedding);

const context = buildContext(releventChunks);
/*
context returns:

File: ./src/docs/sam.txt - Paragraph 39 - 'In January 2025, Altman's sister Ann Altman filed a lawsuit alleging sexual abuse by Altman in the U.S. District Court for the Eastern District of Missouri in St. Louis. The lawsuit alleges that the abuse started when Ann was aged 3 and Sam was 12, and that it continued "several times per week" between 1997 and 2006.[136] According to Ann, the memories of abuse were lost but recovered through flashbacks in her adulthood.[19][137] The lawsuit requests a jury trial and damages in excess of $75,000.[136] Sam Altman, along with his mother Connie and younger brothers Max and Jack, issued a joint statement denying the allegations and claiming that Ann is mentally ill and "continues to demand money from us" despite being financially supported by the Altman family.[138][139][140] In October 2026, the court dismissed the lawsuit with prejudice, after Ann failed to comply with discovery obligations by repeatedly refusing to appear for a medical examination.[141][142]'

File: ./src/docs/sam.txt - Paragraph 3 - 'Early life
Altman was born in Chicago on April 22, 1985,[6] to a Jewish American family. His mother, Connie Gibstine, is a dermatologist, and his father, Jerry Altman, was a real estate broker.[7][8] He is the eldest of four siblings: he has two brothers, one of which being investor Jack Altman, and a sister.[9] His paternal great-grandfather was born in Płock, Poland,[10] and his paternal great-grandmother was born in Płońsk, Poland.[11] In 1989, the Altman family moved to Jerry's hometown of Clayton, Missouri.[12]'

File: ./src/docs/sam.txt - Paragraph 4 - 'At eight, Altman received his first computer—an Apple Macintosh—and began learning how to code and disassemble and examine computer hardware.[13][14] He attended Wydown Middle School and briefly Clayton High School, both located in Clayton, Missouri, before moving to The John Burroughs School, a private institution in Ladue, Missouri.[15] In 2005, after studying computer science for two years at Stanford University in Stanford, California, he dropped out without earning a bachelor's degree.[16][17]'
*/

const response = await generateResponse(query, context); // the above is sent to LLM

console.log(response);

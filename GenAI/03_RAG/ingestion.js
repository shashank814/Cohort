import { PDFParse } from "pdf-parse"
import "dotenv/config"
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters"
import fs from "fs/promises"
import { Pinecone } from "@pinecone-database/pinecone"
import { CohereEmbeddings } from "@langchain/cohere"

const parser = new PDFParse({
    data: await fs.readFile("./story.pdf")
})


// Extarct all the text from pdf file
const text = (await parser.getText({pageJoiner:""})).text


const textSplitter = new RecursiveCharacterTextSplitter({
    chunkSize: 500,
    chunkOverlap: 100
})


// Split the text into chunks
const chunks = await textSplitter.splitText(text)


// Initialize embedding model
const embeddings = new CohereEmbeddings({
    model: "embed-v5.0-fast",
    apiKey: process.env.COHERE_API_KEY
})


const vectors = await embeddings.embedDocuments(chunks)
// console.log(vectors);



// Initialize pinecode client
const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY })

const index = pc.Index({
    name: "cohort-rag",
    host: "https://cohort-rag-sxh1si8.svc.aped-4627-b74a.pinecone.io"
})

await index.documents.upsert({
    documents: vectors.map((vector, index) => {
        return {
            _id: `chunk-${index}`,
            // embeddings: vector,
            content: chunks[ index ]
        }
    })
})


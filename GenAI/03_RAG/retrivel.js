import { ChatCohere, CohereEmbeddings } from "@langchain/cohere"
import "dotenv/config"
import { Pinecone } from "@pinecone-database/pinecone"
import { HumanMessage, AIMessage, ToolMessage } from "langchain"


const userinput = "who is tara in the story the clockmaker of darjeeling"


// Initialize pinecode client
const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY })

const index = pc.Index({
    name: "cohort-rag",
    host: "https://cohort-rag-sxh1si8.svc.aped-4627-b74a.pinecone.io"
})


// Query Pinecone index with vector
const results = await index.documents.search({
    topK: 5,
    scoreBy: [
        {
            type: "embed",
            field: "content",
            query: userinput
        }
    ],
    includeFields: ["content"]
})


// Initialize Chat Model
const model = new ChatCohere({
    model: "command-a-03-2025",
    apikey: process.env.COHERE_API_KEY
})

const messages = []
messages.push(new HumanMessage(userinput))

messages.push(new ToolMessage({
    content: JSON.stringify(results)
}))

const aiResponse = await model.stream(messages)

for await (const chunk of aiResponse) {
    process.stdout.write(chunk.text)
}

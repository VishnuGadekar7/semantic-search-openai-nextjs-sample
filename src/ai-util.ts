import { RecursiveCharacterTextSplitter } from "langchain/text_splitter";
import { ChatOpenAI } from "langchain/chat_models/openai";
import { loadQAStuffChain } from "langchain/chains";
import { Document } from "langchain/document";
import { OpenAIEmbeddings } from "langchain/embeddings/openai";
import type { Pinecone, QueryResponse } from "@pinecone-database/pinecone";

// Initialize OpenAI embeddings
// Note: Requires OPENAI_API_KEY with active billing/credits
// Get credits at: https://platform.openai.com/account/billing
const embeddings = new OpenAIEmbeddings({
  openAIApiKey: process.env.OPENAI_API_KEY,
  modelName: "text-embedding-ada-002"
});

// Get embeddings for text
const getEmbeddings = async (text: string): Promise<number[]> => {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error('OPENAI_API_KEY not configured. Please add it to your .env.local file and ensure you have credits at https://platform.openai.com/account/billing');
  }

  try {
    const embedding = await embeddings.embedQuery(text);
    return embedding;
  } catch (error) {
    console.error('Error getting embeddings:', error);
    
    // Check for common OpenAI API errors
    if (error instanceof Error) {
      const errorMessage = error.message.toLowerCase();
      
      if (errorMessage.includes('quota') || errorMessage.includes('insufficient_quota')) {
        throw new Error('OpenAI quota exceeded. Please add credits at https://platform.openai.com/account/billing');
      }
      
      if (errorMessage.includes('invalid') && errorMessage.includes('api key')) {
        throw new Error('Invalid OpenAI API key. Please check your OPENAI_API_KEY in .env.local');
      }
      
      if (errorMessage.includes('rate limit')) {
        throw new Error('OpenAI rate limit exceeded. Please try again in a moment.');
      }
      
      throw new Error(`Failed to generate embeddings: ${error.message}`);
    }
    
    throw new Error('Failed to generate embeddings: Unknown error');
  }
};

// Insert a document into Pinecone
export const insertDocument = async (index: any, doc: Document) => {
  const text = doc.pageContent;
  const documentName = doc.metadata.documentName;
  const docMetadata = { ...doc.metadata };

  // Split long text into manageable chunks
  const textSplitter = new RecursiveCharacterTextSplitter({
    chunkSize: 800,
    chunkOverlap: 50,
  });

  const chunks = await textSplitter.createDocuments([text]);

  // Generate embeddings for chunks using OpenRouter
  const embeddingsArrays = await Promise.all(
    chunks.map(async (chunk) => {
      return await getEmbeddings(chunk.pageContent);
    })
  );

  // Batch upload to Pinecone
  const batchSize = 100;
  let batch: any[] = [];

  for (let i = 0; i < chunks.length; i++) {
    const chunk = chunks[i];
    const vector = {
      id: `${documentName}_${i}`,
      values: embeddingsArrays[i],
      metadata: {
        ...chunk.metadata,
        loc: JSON.stringify(chunk.metadata.loc),
        pageContent: chunk.pageContent,
        documentName,
        ticketCategory: docMetadata.ticketCategory || null,
        priority: docMetadata.priority || null,
        resolutionTime: docMetadata.resolutionTime || null,
        tags: docMetadata.tags || null,
      },
    };

    batch.push(vector);

    if (batch.length === batchSize || i === chunks.length - 1) {
      await index.upsert(batch);
      batch = [];
    }
  }

  console.log(`✅ Document '${documentName}' inserted successfully.`);
};

// Query Pinecone with a question
export async function queryPinecone(
  index: any,
  question: string,
  documentName: string
) {
  const queryEmbedding = await getEmbeddings(question);

  const queryResponse = await index.query({
    topK: 10,
    vector: queryEmbedding,
    includeMetadata: true,
    includeValues: true,
    filter: { documentName: { $eq: documentName } },
  });

  const llm = new ChatOpenAI({
    configuration: {
      baseURL: "https://openrouter.ai/api/v1",
      apiKey: process.env.OPENROUTER_API_KEY,
      defaultHeaders: {
        "HTTP-Referer": "http://localhost:3000", // Replace with your actual domain
      }
    },
    modelName: "openai/gpt-3.5-turbo",
  });

  const chain = loadQAStuffChain(llm);

  const relevantDocuments = queryResponse.matches.map(
    (match: any) =>
      new Document({
        pageContent: match.metadata.pageContent,
        metadata: {
          source: documentName,
          ticketCategory: match.metadata.ticketCategory,
          priority: match.metadata.priority,
          resolutionTime: match.metadata.resolutionTime,
          tags: match.metadata.tags,
        },
      })
  );

  const result = await chain.call({
    input_documents: relevantDocuments,
    question: question,
  });

  return {
    answer: result.text,
    documents: relevantDocuments,
  };
}
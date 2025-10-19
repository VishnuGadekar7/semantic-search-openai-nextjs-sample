// This file is not currently used in the project
// Kept for reference only

/*
import OpenAI from 'openai';
import { OpenAIEmbeddings } from "langchain/embeddings/openai";

// Create a custom embeddings class that uses OpenRouter
class OpenRouterEmbeddings extends OpenAIEmbeddings {
  declare client: OpenAI;

  constructor() {
    super({
      openAIApiKey: process.env.OPENROUTER_API_KEY,
      modelName: 'text-embedding-ada-002'
    });

    this.client = new OpenAI({
      apiKey: process.env.OPENROUTER_API_KEY,
      baseURL: process.env.OPENROUTER_API_BASE,
      defaultHeaders: {
        "HTTP-Referer": "http://localhost:3000",
        "X-Title": "IT Knowledge Dashboard"
      }
    });
  }

  async embedDocuments(texts: string[]): Promise<number[][]> {
    const embeddings = await Promise.all(
      texts.map(text => this.embedQuery(text))
    );
    return embeddings;
  }

  async embedQuery(text: string): Promise<number[]> {
    const response = await this.client.embeddings.create({
      model: 'text-embedding-ada-002',
      input: text
    });
    return response.data[0].embedding;
  }
}

export const createEmbeddings = () => new OpenRouterEmbeddings();
*/
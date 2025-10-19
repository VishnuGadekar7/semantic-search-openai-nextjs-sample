// This file is not currently used in the project
// Kept for reference only

/*
import { OpenAIEmbeddings } from 'langchain/embeddings/openai';
import { ChatOpenAI } from 'langchain/chat_models/openai';

// Custom configuration for OpenRouter
const openRouterConfig = {
  basePath: process.env.OPENROUTER_API_BASE,
  baseOptions: {
    headers: {
      'HTTP-Referer': 'http://localhost:3000',
      'X-Title': 'IT Knowledge Dashboard'
    }
  },
  apiKey: process.env.OPENROUTER_API_KEY,
};

// Create embeddings instance with OpenRouter config
export const embeddings = new OpenAIEmbeddings({
  modelName: 'qwen/qwen3-vl-8b-thinking',
  configuration: openRouterConfig
});

// Create chat model instance with OpenRouter config
export const chatModel = new ChatOpenAI({
  modelName: 'qwen/qwen3-vl-8b-thinking',
  configuration: openRouterConfig
});
*/
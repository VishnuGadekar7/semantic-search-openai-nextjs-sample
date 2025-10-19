// This file is not currently used in the project
// Kept for reference only

/*
import { OpenAIEmbeddings } from 'langchain/embeddings/openai';
import { Configuration } from 'openai';

// OpenRouter requires specific headers
const openRouterHeaders = {
  'HTTP-Referer': 'http://localhost:3000', // Required for OpenRouter
  'X-Title': 'IT Knowledge Dashboard',     // Required for OpenRouter
};

// Configure the base settings for OpenRouter
export function createOpenRouterEmbeddings() {
  if (!process.env.OPENROUTER_API_KEY) {
    throw new Error('OPENROUTER_API_KEY is not set in environment variables');
  }

  // OpenRouter uses OpenAI-compatible API
  return new OpenAIEmbeddings({
    openAIApiKey: process.env.OPENROUTER_API_KEY,
    modelName: 'openai/text-embedding-ada-002',
    configuration: {
      baseURL: process.env.OPENROUTER_API_BASE || 'https://openrouter.ai/api/v1',
      defaultHeaders: openRouterHeaders,
      apiKey: process.env.OPENROUTER_API_KEY
    },
  });
}
*/
import type { NextApiRequest, NextApiResponse } from 'next';
import { OpenAIEmbeddings } from 'langchain/embeddings/openai';

async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    console.log('Testing embeddings endpoint...');
    
    // Check environment variables
    const hasOpenAIKey = !!process.env.OPENAI_API_KEY;
    const hasOpenRouterKey = !!process.env.OPENROUTER_API_KEY;
    const hasPineconeKey = !!process.env.PINECONE_API_KEY;
    
    console.log('OpenAI API Key present:', hasOpenAIKey);
    console.log('OpenRouter API Key present:', hasOpenRouterKey);
    console.log('Pinecone API Key present:', hasPineconeKey);

    if (!hasOpenAIKey && !hasOpenRouterKey) {
      return res.status(500).json({
        success: false,
        error: 'No API key found. Need OPENAI_API_KEY for embeddings.',
        envVars: {
          OPENAI_API_KEY: hasOpenAIKey ? 'SET' : 'NOT SET',
          OPENROUTER_API_KEY: hasOpenRouterKey ? 'SET' : 'NOT SET',
          PINECONE_API_KEY: hasPineconeKey ? 'SET' : 'NOT SET',
          PINECONE_INDEX_NAME: process.env.PINECONE_INDEX_NAME || 'NOT SET'
        }
      });
    }

    // Test OpenAI Embeddings using LangChain
    console.log('Testing OpenAI embeddings via LangChain...');
    const embeddings = new OpenAIEmbeddings({
      openAIApiKey: process.env.OPENAI_API_KEY || process.env.OPENROUTER_API_KEY,
      modelName: 'text-embedding-ada-002'
    });

    const testEmbedding = await embeddings.embedQuery('test');

    console.log('Embedding generated successfully!');
    console.log('Embedding length:', testEmbedding.length);
    console.log('First 5 values:', testEmbedding.slice(0, 5));

    res.json({
      success: true,
      message: 'OpenAI embeddings are working correctly!',
      embedding: {
        found: true,
        length: testEmbedding.length,
        expectedLength: 1536,
        matches: testEmbedding.length === 1536
      },
      apiKeys: {
        OPENAI_API_KEY: hasOpenAIKey ? 'SET ✓' : 'NOT SET',
        OPENROUTER_API_KEY: hasOpenRouterKey ? 'SET ✓' : 'NOT SET',
        PINECONE_API_KEY: hasPineconeKey ? 'SET ✓' : 'NOT SET'
      },
      model: 'text-embedding-ada-002',
      sampleValues: testEmbedding.slice(0, 5)
    });

  } catch (e) {
    console.error('Test embeddings error:', e);
    res.status(500).json({
      success: false,
      error: e instanceof Error ? e.message : 'Unknown error',
      stack: e instanceof Error ? e.stack : undefined
    });
  }
}

export default handler;

import type { NextApiRequest, NextApiResponse } from 'next';
import { Pinecone } from '@pinecone-database/pinecone';
import { OpenAIEmbeddings } from 'langchain/embeddings/openai';

async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    // 1. Test OpenAI connection
    console.log('Testing OpenAI connection...');
    const embeddings = new OpenAIEmbeddings();
    const testEmbed = await embeddings.embedQuery('test');
    console.log('OpenAI connection successful');

    // 2. Test Pinecone connection
    console.log('Testing Pinecone connection...');
    const client = new Pinecone({
      apiKey: process.env.PINECONE_API_KEY!,
      environment: process.env.PINECONE_ENVIRONMENT!
    });

    const index = client.Index(process.env.PINECONE_INDEX_NAME!);
    // Test basic index access
    const stats = await index.describeIndexStats();

    res.json({
      success: true,
      openai: 'Connected successfully',
      pinecone: {
        status: 'Connected successfully',
        indexInfo: stats
      }
    });

  } catch (e) {
    console.error('Connection test failed:', e);
    res.status(500).json({
      success: false,
      error: e instanceof Error ? e.message : 'Unknown error',
      details: String(e)
    });
  }
}

export default handler;
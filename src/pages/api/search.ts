import type { NextApiRequest, NextApiResponse } from 'next';
import { Pinecone } from '@pinecone-database/pinecone';
import { queryPinecone } from '../../ai-util';

async function handler(req: NextApiRequest, res: NextApiResponse<any>) {
  const { query, documentName, topK = 10 } = JSON.parse(req.body || '{}');

  const client = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY || '',
    environment: process.env.PINECONE_ENVIRONMENT || 'us-west1-gcp',
  });
  const index = client.Index(process.env.PINECONE_INDEX_NAME || '');

  try {
    const results = await queryPinecone(index, query, documentName);
    res.json({ results });
  } catch (e) {
    res.status(500).json({ error: 'search failed', detail: String(e) });
  }
}

export default handler;

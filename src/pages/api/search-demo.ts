import type { NextApiRequest, NextApiResponse } from 'next';
import { mockSearchResults } from '../../lib/mockData';

// Demo mode search API - no Pinecone required
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  try {
    res.setHeader('Content-Type', 'application/json');

    if (req.method !== 'POST') {
      return res.status(405).json({ success: false, error: 'Method not allowed' });
    }

    const { query } = req.body;

    if (!query || typeof query !== 'string') {
      return res.status(400).json({ success: false, error: 'Query is required' });
    }

    // Simulate search delay for realistic demo
    await new Promise(resolve => setTimeout(resolve, 800));

    const results = mockSearchResults(query);

    console.log(`✅ Demo: Search completed for "${query}", found ${results.length} results`);

    return res.status(200).json({ 
      success: true,
      results,
      count: results.length
    });

  } catch (error) {
    console.error('Demo search error:', error);
    return res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error'
    });
  }
}

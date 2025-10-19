import type { NextApiRequest, NextApiResponse } from 'next';
import { mockDocuments } from '../../lib/mockData';

// Demo mode API - no OpenAI/Pinecone required
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<{
    success: boolean;
    message?: string;
    error?: string;
  }>,
) {
  try {
    res.setHeader('Content-Type', 'application/json');

    if (req.method !== 'POST') {
      return res.status(405).json({ success: false, error: 'Method not allowed' });
    }

    const { name, text, metadata } = req.body;

    if (!text || typeof text !== 'string') {
      return res.status(400).json({ success: false, error: 'Text is required and must be a string' });
    }

    if (!name || typeof name !== 'string') {
      return res.status(400).json({ success: false, error: 'Name is required and must be a string' });
    }

    // Simulate processing delay for realistic demo
    await new Promise(resolve => setTimeout(resolve, 1500));

    console.log('✅ Demo: Document uploaded successfully:', name);

    return res.status(200).json({ 
      success: true,
      message: `Document "${name}" uploaded successfully (Demo Mode)`
    });

  } catch (error) {
    console.error('Demo upload error:', error);
    return res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error'
    });
  }
}

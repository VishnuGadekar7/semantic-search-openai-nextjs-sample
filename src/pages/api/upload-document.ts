import type { NextApiRequest, NextApiResponse } from 'next';
import { Pinecone } from '@pinecone-database/pinecone';
import { Document } from 'langchain/document';
import { insertDocument } from '../../ai-util';

async function handler(
  req: NextApiRequest,
  res: NextApiResponse<{
    success: boolean;
    error?: string;
  }>,
) {
  try {
    // Ensure we're sending JSON response
    res.setHeader('Content-Type', 'application/json');

    // Add CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    // Verify it's a POST request first
    if (req.method !== 'POST') {
      return res.status(405).json({ success: false, error: 'Method not allowed' });
    }

    // Check all required environment variables first
    const requiredEnvVars = {
      OPENAI_API_KEY: process.env.OPENAI_API_KEY,
      OPENROUTER_API_KEY: process.env.OPENROUTER_API_KEY,
      PINECONE_API_KEY: process.env.PINECONE_API_KEY,
      PINECONE_INDEX_NAME: process.env.PINECONE_INDEX_NAME,
      PINECONE_ENVIRONMENT: process.env.PINECONE_ENVIRONMENT
    };

    const missingEnvVars = Object.entries(requiredEnvVars)
      .filter(([, value]) => !value)
      .map(([key]) => key);

    if (missingEnvVars.length > 0) {
      const error = `Missing required environment variables: ${missingEnvVars.join(', ')}`;
      console.error(error);
      return res.status(500).json({ success: false, error });
    }

    // Verify it's a POST request first
    if (req.method !== 'POST') {
      return res.status(405).json({ success: false, error: 'Method not allowed' });
    }

    try {
      // Parse request body
      let parsedBody;
      try {
        parsedBody = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      } catch (error) {
        console.error('Error parsing request body:', error);
        console.log('Raw request body:', req.body);
        return res.status(400).json({ success: false, error: 'Invalid JSON payload' });
      }

      const { name, text, metadata } = parsedBody;

      console.log('Received upload request:', { name, textLength: text?.length, metadata });

      if (!text || typeof text !== 'string') {
        return res.status(400).json({ success: false, error: 'Text is required and must be a string' });
      }

      if (!name || typeof name !== 'string') {
        return res.status(400).json({ success: false, error: 'Name is required and must be a string' });
      }

      // Ensure metadata is an object
      const sanitizedMetadata = metadata && typeof metadata === 'object' ? metadata : {};

      const doc = new Document({
        pageContent: text,
        metadata: {
          documentName: name,
          ...sanitizedMetadata,
          uploadDate: new Date().toISOString()
        },
      });

      console.log('Creating document with metadata:', doc.metadata);

      const client = new Pinecone({
        apiKey: process.env.PINECONE_API_KEY || '',
        environment: process.env.PINECONE_ENVIRONMENT || 'us-west1-gcp',
      });

      const index = client.Index(process.env.PINECONE_INDEX_NAME);

      await insertDocument(index, doc);
      return res.status(200).json({ success: true });

    } catch (e) {
      console.error('Error uploading document:', e);
      return res.status(500).json({
        success: false,
        error: e instanceof Error ? e.message : 'Internal server error'
      });
    }
  } catch (error) {
    console.error('Unexpected error:', error);
    return res.status(500).json({
      success: false,
      error: 'Unexpected server error'
    });
  }
}

export default handler;

import type {NextApiRequest, NextApiResponse} from 'next';
import {Pinecone} from '@pinecone-database/pinecone';
import {queryPinecone} from '../../ai-util';

interface LLMResponse {
  result: string;
  sources: Array<{
    pageContent: string;
    score: number;
  }>;
}

async function handler(req: NextApiRequest, res: NextApiResponse<LLMResponse>) {
  try {
    const {documentName, question} = JSON.parse(req.body);

    if (!documentName || !question) {
      return res.status(400).json({
        result: 'Document name and question are required',
        sources: []
      } as LLMResponse);
    }

    const client = new Pinecone({
      apiKey: process.env.PINECONE_API_KEY || '',
      environment: process.env.PINECONE_ENVIRONMENT || 'us-west1-gcp',
    });
    const index = client.Index(process.env.PINECONE_INDEX_NAME || '');

    const queryResponse = await queryPinecone(index, question, documentName);

    if (queryResponse.documents && queryResponse.documents.length > 0) {
      res.json({
        result: queryResponse.answer,
        sources: queryResponse.documents.map((doc: any) => ({
          pageContent: doc.pageContent,
          score: 0.9, // Default score since we don't have it from the new response
        })),
      });
    } else {
      res.json({
        result: "Sorry, I don't know the answer to that question.",
        sources: [],
      });
    }
  } catch (error) {
    console.error('Chat API error:', error);
    res.status(500).json({
      result: 'An error occurred while processing your request.',
      sources: [],
    });
  }
}
export default handler;

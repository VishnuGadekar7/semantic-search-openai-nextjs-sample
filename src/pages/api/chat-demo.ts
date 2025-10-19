import type { NextApiRequest, NextApiResponse } from 'next';
import { mockChatResponses } from '../../lib/mockData';

// Demo mode chat API - no OpenAI required
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  try {
    res.setHeader('Content-Type', 'application/json');

    if (req.method !== 'POST') {
      return res.status(405).json({ success: false, error: 'Method not allowed' });
    }

    const { messages, activeDocument } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ success: false, error: 'Messages array is required' });
    }

    // Get the last user message
    const lastMessage = messages[messages.length - 1];
    if (!lastMessage || lastMessage.role !== 'user') {
      return res.status(400).json({ success: false, error: 'Last message must be from user' });
    }

    const question = lastMessage.content;
    const documentText = activeDocument || '';

    // Simulate AI thinking delay for realistic demo
    await new Promise(resolve => setTimeout(resolve, 1200));

    const response = mockChatResponses(question, documentText);

    console.log(`✅ Demo: Chat response generated for question: "${question.substring(0, 50)}..."`);

    return res.status(200).json({ 
      success: true,
      message: response.answer,
      highlightedText: response.highlightedText
    });

  } catch (error) {
    console.error('Demo chat error:', error);
    return res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error'
    });
  }
}

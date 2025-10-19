import type { NextApiRequest, NextApiResponse } from 'next';
import { Pinecone } from '@pinecone-database/pinecone';
import { insertDocument } from '../../ai-util';
import { Document } from 'langchain/document';

const sampleTickets = [
  {
    name: 'ticket-001-network-outage',
    text: 'User reports network outage in building A. Ping to gateway fails. Rebooted switch, replaced faulty SFP, connectivity restored. Root cause: bad SFP module. Resolution: replaced module. Time to resolve: 45 minutes.',
    metadata: { ticketCategory: 'Networking', priority: 'High', resolutionTime: 45, tags: ['outage', 'network'] },
  },
  {
    name: 'ticket-002-email-delivery',
    text: 'Emails bouncing back with SPF error. Fixed DNS SPF record and advised sender to retry. Time to resolve: 30 minutes.',
    metadata: { ticketCategory: 'Email', priority: 'Medium', resolutionTime: 30, tags: ['email', 'dns'] },
  },
  {
    name: 'kb-vpn-setup',
    text: 'KB: How to setup corporate VPN. Step 1: install client. Step 2: configure server address. Step 3: authenticate with SSO.',
    metadata: { ticketCategory: 'KnowledgeBase', priority: 'Low', resolutionTime: 0, tags: ['vpn', 'kb'] },
  },
];

async function handler(req: NextApiRequest, res: NextApiResponse<any>) {
  const client = new Pinecone();
  const index = client.Index(process.env.PINECONE_INDEX_NAME || '');

  try {
    for (const t of sampleTickets) {
      const doc = new Document({ pageContent: t.text, metadata: { ...t.metadata, documentName: t.name } });
      await insertDocument(index, doc);
    }
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: String(e) });
  }
}

export default handler;

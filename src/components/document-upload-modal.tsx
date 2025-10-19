import { useState, useCallback } from 'react';
import { Modal, ModalHeader, ModalBody } from 'baseui/modal';
import { FileUploader } from 'baseui/file-uploader';
import { Input } from 'baseui/input';
import { Button, SIZE } from 'baseui/button';
import { LabelSmall } from 'baseui/typography';
import { styled, useStyletron } from 'baseui';
import { Notification, KIND } from 'baseui/notification';
import { DEMO_MODE } from '../lib/mockData';

const acceptedFiles = ['.txt', '.json', '.csv'];

const FlexColumn = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  '@media screen and (min-width: 768px)': {
    gap: '12px',
  }
});

const readText = async (document: File): Promise<string> => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = function (event) {
      // @ts-ignore
      resolve(event.target.result as string);
    };
    reader.readAsText(document);
  });
};

export const DocumentUploadModal = ({
  isOpen,
  setIsOpen,
  setActiveDocument,
}: {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  setActiveDocument: (document: { text: string; name: string }) => void;
}) => {
  const [, theme] = useStyletron();
  const [document, setDocument] = useState<File | null>(null);
  const [documentName, setDocumentName] = useState('');
  const [ticketCategory, setTicketCategory] = useState('');
  const [priority, setPriority] = useState('');
  const [resolutionTime, setResolutionTime] = useState('');
  const [tags, setTags] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    if (!document) {
      setError('Please select a document to upload');
      setIsLoading(false);
      return;
    }

    try {
      let text = await readText(document);

      // If JSON, try to extract a helpful field (support ticket or content)
      if (document.name.endsWith('.json')) {
        try {
          const parsed = JSON.parse(text);
          // Try common fields
          text = parsed.content || parsed.body || JSON.stringify(parsed, null, 2);
          setDocumentName((prev) => prev || parsed.title || parsed.name || prev);
        } catch (e) {
          // fallback to raw text
        }
      }

      if (!documentName) {
        throw new Error('Please provide a document name');
      }

      const requestData = {
        text: text || '',
        name: documentName || document.name,
        metadata: {
          ticketCategory: ticketCategory || '',
          priority: priority || '',
          resolutionTime: resolutionTime || '',
          tags: tags ? tags.split(',').map((t) => t.trim()).filter(Boolean) : [],
        },
      };

      console.log('Uploading document:', requestData);

      const apiEndpoint = DEMO_MODE ? '/api/upload-document-demo' : '/api/upload-document';
      const response = await fetch(apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(requestData),
      });

      let responseText;
      try {
        responseText = await response.text();

        // Log the raw response for debugging
        console.log('Raw server response:', responseText);

        let json;
        try {
          json = JSON.parse(responseText);
        } catch (e) {
          if (responseText.includes('<!DOCTYPE html>')) {
            console.error('Server returned HTML instead of JSON. Full response:', responseText);
            throw new Error('Server error: Check the server logs for details');
          }
          throw new Error(`Invalid JSON response: ${responseText.substring(0, 100)}...`);
        }

        if (!response.ok) {
          throw new Error(json.error || `Server error: ${response.status}`);
        }

        setActiveDocument({ text, name: documentName || document.name });
        setIsOpen(false);
        setDocument(null);
        return;
      } catch (e) {
        console.error('Error reading response:', e);
        throw new Error('Failed to process server response');
      }

      setActiveDocument({ text, name: documentName || document.name });
      setIsOpen(false);
      setDocument(null);
    } catch (error) {
      console.error('Upload error:', error);
      setError(error instanceof Error ? error.message : 'Failed to upload document');
    } finally {
      setIsLoading(false);
    }
  }, [document, documentName, setActiveDocument, setIsOpen, priority, resolutionTime, tags, ticketCategory]);

  return (
    <Modal closeable isOpen={isOpen} animate autoFocus onClose={() => setIsOpen(false)}>
      <ModalHeader>Upload Document</ModalHeader>
      <ModalBody>
        <FlexColumn>
          {error && (
            <Notification kind={KIND.negative} closeable onClose={() => setError(null)}>
              {error}
            </Notification>
          )}
          {document ? (
            <>
              <LabelSmall>Document name</LabelSmall>
              <Input
                size={SIZE.compact}
                placeholder="Document name"
                value={documentName}
                onChange={(e) => setDocumentName(e.target.value)}
              />

              <LabelSmall>Ticket category</LabelSmall>
              <Input
                size={SIZE.compact}
                placeholder="eg. Networking, Software, Hardware"
                value={ticketCategory}
                onChange={(e) => setTicketCategory(e.target.value)}
              />

              <LabelSmall>Priority</LabelSmall>
              <Input
                size={SIZE.compact}
                placeholder="eg. Low, Medium, High"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              />

              <LabelSmall>Resolution time (minutes)</LabelSmall>
              <Input
                size={SIZE.compact}
                placeholder="eg. 30"
                value={resolutionTime}
                onChange={(e) => setResolutionTime(e.target.value)}
              />

              <LabelSmall>Tags (comma separated)</LabelSmall>
              <Input
                size={SIZE.compact}
                placeholder="eg. vpn, outage"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
              />
              <Button
                size={SIZE.compact}
                isLoading={isLoading}
                onClick={handleSubmit}
              >
                Upload
              </Button>
            </>
          ) : (
            <>
              <FileUploader
                accept={acceptedFiles.join(',')}
                onDrop={(files) => {
                  if (files && files[0]) {
                    setDocumentName(files[0].name);
                    setDocument(files[0]);
                  }
                }}
              />
              <LabelSmall color={theme.colors.contentSecondary}>
                {acceptedFiles.join(', ')} files accepted
              </LabelSmall>
            </>
          )}
        </FlexColumn>
      </ModalBody>
    </Modal>
  );
};
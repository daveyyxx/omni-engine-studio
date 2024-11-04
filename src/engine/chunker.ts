import { DocumentChunk, ChunkerConfig } from '../types/rag';

export function chunkDocumentText(
  docId: string,
  docTitle: string,
  category: string,
  rawText: string,
  config: ChunkerConfig
): DocumentChunk[] {
  if (!rawText.trim()) return [];

  const chunks: DocumentChunk[] = [];
  const { strategy, chunkSize, chunkOverlap } = config;

  if (strategy === 'Naive') {
    // Naive sliding window chunking
    let cursor = 0;
    let index = 1;
    const step = Math.max(100, chunkSize - chunkOverlap);

    while (cursor < rawText.length) {
      const end = Math.min(rawText.length, cursor + chunkSize);
      const content = rawText.slice(cursor, end).trim();
      if (content.length > 0) {
        chunks.push({
          id: `chunk-${docId}-naive-${index}`,
          docId,
          docTitle,
          content,
          startIndex: cursor,
          endIndex: end,
          tokenCount: Math.ceil(content.length / 4.5),
          metadata: {
            category,
            author: 'Auto Ingest Pipeline',
            updatedAt: new Date().toISOString().split('T')[0]
          }
        });
        index++;
      }
      cursor += step;
    }
  } else {
    // Sentence-aware smart chunking with boundary protection
    const sentences = rawText.match(/[^.!?]+[.!?]+(\s+|$)/g) || [rawText];
    let currentChunk = '';
    let startIdx = 0;
    let index = 1;

    sentences.forEach((sentence) => {
      if ((currentChunk.length + sentence.length) > chunkSize && currentChunk.length > 0) {
        chunks.push({
          id: `chunk-${docId}-sentence-${index}`,
          docId,
          docTitle,
          content: currentChunk.trim(),
          startIndex: startIdx,
          endIndex: startIdx + currentChunk.length,
          tokenCount: Math.ceil(currentChunk.length / 4.5),
          metadata: {
            category,
            author: 'Sentence Chunker (v2.5k)',
            updatedAt: new Date().toISOString().split('T')[0]
          }
        });
        index++;

        // Calculate overlap string from end of current chunk
        const overlapStart = Math.max(0, currentChunk.length - chunkOverlap);
        currentChunk = currentChunk.slice(overlapStart) + sentence;
        startIdx += overlapStart;
      } else {
        currentChunk += sentence;
      }
    });

    if (currentChunk.trim().length > 0) {
      chunks.push({
        id: `chunk-${docId}-sentence-${index}`,
        docId,
        docTitle,
        content: currentChunk.trim(),
        startIndex: startIdx,
        endIndex: startIdx + currentChunk.length,
        tokenCount: Math.ceil(currentChunk.length / 4.5),
        metadata: {
          category,
          author: 'Sentence Chunker (v2.5k)',
          updatedAt: new Date().toISOString().split('T')[0]
        }
      });
    }
  }

  return chunks;
}

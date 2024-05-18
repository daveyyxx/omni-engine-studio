export interface DocumentChunk {
  id: string;
  docId: string;
  docTitle: string;
  content: string;
  startIndex: number;
  endIndex: number;
  tokenCount: number;
  metadata: {
    category: string;
    strictTag?: string;
    author: string;
    updatedAt: string;
  };
  vectorScore?: number;
  bm25Score?: number;
  rrfScore?: number;
  rerankScore?: number;
  vectorEmbeddings?: number[];
}

export interface DocumentSource {
  id: string;
  title: string;
  category: string;
  fileType: 'PDF' | 'DOCX' | 'CSV' | 'JSON';
  rawText: string;
  chunkCount: number;
  uploadDate: string;
  indexingTimeMs: number;
}

export interface SearchConfig {
  alpha: number; // 0 = 100% BM25, 1 = 100% Dense Vector
  filterMode: 'Strict' | 'Loose' | 'None';
  selectedCategory: string;
  enableReranker: boolean;
  queryTransform: boolean;
  topK: number;
}

export interface ChunkerConfig {
  strategy: 'Sentence' | 'Naive';
  chunkSize: number; // e.g. 2500
  chunkOverlap: number; // e.g. 500
  enableOCR: boolean;
}

export interface FCSResult {
  overallScore: number; // 0 - 100% Factual Consistency Score
  groundedSentences: number;
  totalSentences: number;
  hallucinationRisk: 'Low' | 'Medium' | 'High';
  claims: {
    statement: string;
    isGrounded: boolean;
    confidence: number;
    sourceChunkId?: string;
    matchedSnippet?: string;
  }[];
}

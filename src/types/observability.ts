export interface TelemetryMetric {
  timestamp: string;
  p50IndexingMs: number;
  p95IndexingMs: number;
  hitRatePrecision: number;
  hitRateRecall: number;
  tokensConsumed: number;
  tokensSavedContext: number;
  embeddingDriftScore: number;
  activeWorkers: number;
  costPerDocUsd: number;
}

export interface IngestionLog {
  id: string;
  documentName: string;
  fileSizeKb: number;
  chunkStrategy: string;
  ocrApplied: boolean;
  status: 'PENDING' | 'PARSING' | 'EMBEDDING' | 'SUCCESS' | 'ERROR';
  indexingTimeMs: number;
  timestamp: string;
}

import { DocumentChunk } from '../types/rag';

// Simple deterministic text vector generator for simulation
export function generateQueryVector(query: string): number[] {
  let hash1 = 0, hash2 = 0, hash3 = 0, hash4 = 0;
  for (let i = 0; i < query.length; i++) {
    const code = query.charCodeAt(i);
    hash1 = (hash1 * 31 + code) % 1000 / 1000;
    hash2 = (hash2 * 37 + code) % 1000 / 1000;
    hash3 = (hash3 * 41 + code) % 1000 / 1000;
    hash4 = (hash4 * 43 + code) % 1000 / 1000;
  }
  return [hash1, hash2, hash3, hash4];
}

export function cosineSimilarity(vecA: number[], vecB: number[]): number {
  if (!vecA || !vecB || vecA.length !== vecB.length) return 0;
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  if (normA === 0 || normB === 0) return 0;
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

export function calculateVectorSearch(
  query: string,
  chunks: DocumentChunk[]
): Map<string, number> {
  const scores = new Map<string, number>();
  const queryVec = generateQueryVector(query);

  chunks.forEach(chunk => {
    // If chunk embeddings are stored, calculate cosine similarity
    const chunkVec = chunk.vectorEmbeddings || generateQueryVector(chunk.content);
    let sim = cosineSimilarity(queryVec, chunkVec);
    
    // Boost score if keyword semantics strongly overlap
    const queryLower = query.toLowerCase();
    const contentLower = chunk.content.toLowerCase();
    const commonWords = queryLower.split(/\W+/).filter(w => w.length > 3 && contentLower.includes(w));
    if (commonWords.length > 0) {
      sim = Math.min(1.0, sim + commonWords.length * 0.15);
    }
    
    scores.set(chunk.id, sim);
  });

  return scores;
}

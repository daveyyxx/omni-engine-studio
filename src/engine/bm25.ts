import { DocumentChunk } from '../types/rag';

export function calculateBM25(
  query: string,
  chunks: DocumentChunk[],
  k1: number = 1.2,
  b: number = 0.75
): Map<string, number> {
  const scores = new Map<string, number>();
  const queryTerms = query.toLowerCase().split(/\W+/).filter(t => t.length > 2);

  if (queryTerms.length === 0 || chunks.length === 0) {
    chunks.forEach(c => scores.set(c.id, 0));
    return scores;
  }

  // Calculate avg document length in tokens
  const totalTokens = chunks.reduce((acc, c) => acc + c.tokenCount, 0);
  const avgDocLength = totalTokens / chunks.length || 1;

  // Calculate Document Frequency (DF) for each query term
  const df = new Map<string, number>();
  queryTerms.forEach(term => {
    let count = 0;
    chunks.forEach(chunk => {
      if (chunk.content.toLowerCase().includes(term)) {
        count++;
      }
    });
    df.set(term, count);
  });

  const N = chunks.length;

  chunks.forEach(chunk => {
    let score = 0;
    const chunkTextLower = chunk.content.toLowerCase();
    const docLength = chunk.tokenCount || 1;

    queryTerms.forEach(term => {
      const n = df.get(term) || 0;
      if (n === 0) return;

      // Inverse Document Frequency (IDF)
      const idf = Math.log((N - n + 0.5) / (n + 0.5) + 1);

      // Term Frequency (TF) in chunk
      const termRegex = new RegExp(`\\b${term}\\b`, 'gi');
      const matches = chunkTextLower.match(termRegex);
      const tf = matches ? matches.length : 0;

      // BM25 formula score calculation
      const numerator = tf * (k1 + 1);
      const denominator = tf + k1 * (1 - b + b * (docLength / avgDocLength));
      score += idf * (numerator / denominator);
    });

    scores.set(chunk.id, score);
  });

  // Normalize scores to [0, 1] range
  let maxScore = 0;
  scores.forEach(val => { if (val > maxScore) maxScore = val; });

  if (maxScore > 0) {
    scores.forEach((val, key) => scores.set(key, val / maxScore));
  }

  return scores;
}

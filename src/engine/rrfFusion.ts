import { DocumentChunk, SearchConfig } from '../types/rag';
import { calculateBM25 } from './bm25';
import { calculateVectorSearch } from './vectorIndex';

export function executeHybridSearch(
  query: string,
  allChunks: DocumentChunk[],
  config: SearchConfig
): DocumentChunk[] {
  if (!query.trim() || allChunks.length === 0) return [];

  // Step 1: Apply Metadata Filtering (Strict vs Loose vs None)
  let filteredChunks = [...allChunks];
  if (config.filterMode === 'Strict' && config.selectedCategory !== 'ALL') {
    filteredChunks = allChunks.filter(c => c.metadata.category === config.selectedCategory);
  }

  // Step 2: Compute Dense Vector Scores & BM25 Keyword Scores
  const vectorScores = calculateVectorSearch(query, filteredChunks);
  const bm25Scores = calculateBM25(query, filteredChunks);

  // Sort by vector rank and BM25 rank to calculate RRF
  const vectorRanked = [...filteredChunks].sort((a, b) => (vectorScores.get(b.id) || 0) - (vectorScores.get(a.id) || 0));
  const bm25Ranked = [...filteredChunks].sort((a, b) => (bm25Scores.get(b.id) || 0) - (bm25Scores.get(a.id) || 0));

  const k_rrf = 60; // Standard RRF constant

  const scoredChunks = filteredChunks.map(chunk => {
    const vScore = vectorScores.get(chunk.id) || 0;
    const bScore = bm25Scores.get(chunk.id) || 0;

    const vRank = vectorRanked.findIndex(c => c.id === chunk.id) + 1;
    const bRank = bm25Ranked.findIndex(c => c.id === chunk.id) + 1;

    // Reciprocal Rank Fusion (RRF) formula: 1 / (60 + r_v) + 1 / (60 + r_b)
    const rrfValue = (1 / (k_rrf + vRank)) + (1 / (k_rrf + bRank));

    // Weighted linear combination based on alpha slider (0 = 100% BM25, 1 = 100% Vector)
    const combinedScore = (config.alpha * vScore) + ((1 - config.alpha) * bScore);

    let rerankBonus = 0;
    if (config.enableReranker) {
      // XGBoost reranker simulation evaluating recency & exact match weightings
      const isRecent = chunk.metadata.updatedAt.startsWith('2026');
      const hasStrictTag = chunk.metadata.strictTag ? 0.05 : 0;
      rerankBonus = (isRecent ? 0.12 : 0.02) + hasStrictTag;
    }

    const finalRerankScore = combinedScore + rerankBonus;

    return {
      ...chunk,
      vectorScore: Math.round(vScore * 100) / 100,
      bm25Score: Math.round(bScore * 100) / 100,
      rrfScore: Math.round(rrfValue * 10000) / 10000,
      rerankScore: Math.round(finalRerankScore * 100) / 100
    };
  });

  // Step 3: Sort by final rerank score or RRF score
  scoredChunks.sort((a, b) => (b.rerankScore || 0) - (a.rerankScore || 0));

  return scoredChunks.slice(0, config.topK);
}

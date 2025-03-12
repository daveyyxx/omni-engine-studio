import { DocumentChunk, FCSResult } from '../types/rag';

export function evaluateFactualConsistency(
  response: string,
  retrievedChunks: DocumentChunk[]
): FCSResult {
  if (!response.trim() || retrievedChunks.length === 0) {
    return {
      overallScore: 0,
      groundedSentences: 0,
      totalSentences: 0,
      hallucinationRisk: 'High',
      claims: []
    };
  }

  const combinedContext = retrievedChunks.map(c => c.content.toLowerCase()).join(' ');
  const sentences = response.match(/[^.!?]+[.!?]+(\s+|$)/g) || [response];

  let groundedCount = 0;
  const claims = sentences.map((sentence) => {
    const cleanSentence = sentence.trim();
    const sentenceLower = cleanSentence.toLowerCase();
    const keywords = sentenceLower.split(/\W+/).filter(w => w.length > 3);

    // Count how many keywords appear in retrieved context
    let matchedCount = 0;
    let bestMatchedChunk: DocumentChunk | undefined;

    retrievedChunks.forEach(chunk => {
      const chunkLower = chunk.content.toLowerCase();
      let chunkMatch = 0;
      keywords.forEach(kw => {
        if (chunkLower.includes(kw)) chunkMatch++;
      });
      if (chunkMatch > matchedCount) {
        matchedCount = chunkMatch;
        bestMatchedChunk = chunk;
      }
    });

    const matchRatio = keywords.length > 0 ? matchedCount / keywords.length : 0;
    const isGrounded = matchRatio >= 0.45;

    if (isGrounded) groundedCount++;

    return {
      statement: cleanSentence,
      isGrounded,
      confidence: Math.min(0.99, Math.max(0.20, Math.round((matchRatio + 0.25) * 100) / 100)),
      sourceChunkId: bestMatchedChunk?.id,
      matchedSnippet: bestMatchedChunk ? bestMatchedChunk.content.slice(0, 120) + '...' : undefined
    };
  });

  const overallScore = Math.round((groundedCount / Math.max(1, sentences.length)) * 100);
  let hallucinationRisk: 'Low' | 'Medium' | 'High' = 'Low';

  if (overallScore < 60) hallucinationRisk = 'High';
  else if (overallScore < 85) hallucinationRisk = 'Medium';

  return {
    overallScore,
    groundedSentences: groundedCount,
    totalSentences: sentences.length,
    hallucinationRisk,
    claims
  };
}

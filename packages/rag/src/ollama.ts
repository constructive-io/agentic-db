/**
 * Ollama embeddings via agentic-kit
 */
import { OllamaClient } from '@agentic-kit/chat';
import { config } from './config';

const client = new OllamaClient(config.ollamaUrl);

/**
 * Generate embeddings using Ollama nomic-embed-text
 */
export async function embed(text: string): Promise<number[]> {
  const { embedding } = await client.generateEmbedding(text, config.embeddingModel);
  return embedding;
}
